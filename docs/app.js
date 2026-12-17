import { createState, step, applyFault, clearFault, run, CONTROLS, FAULT_TABLE, GATE_COST, fixesFor, faultInfo } from "./sim.js?v=9";
import { SCENARIOS, CATEGORIES } from "./scenarios.js?v=9";
import { CTL, GROUPS, FAULTS, ICON, catIcon } from "./labels.js?v=10";
import { STAGES, runPipeline, options, buildLog, hash, TOOL_NAME } from "./pipeline.js?v=9";

const $ = (id) => document.getElementById(id);
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };

const PAGER = ["4:52 PM on a Friday. The deploy button was right there.", "The pipeline is red and the release train leaves in ten minutes.", "A developer asks in chat: 'did someone change the pipeline?'", "The VP wants to know why the hotfix is still not out.", "Prod is unhappy and the last deploy was 'just a config change'.", "Security just sent a message with the word 'urgent' in it."];
const ST = (() => { try { return JSON.parse(localStorage.getItem("dl-stats") || "{}"); } catch { return {}; } })();
const saveST = () => { try { localStorage.setItem("dl-stats", JSON.stringify(ST)); } catch { /* ignore */ } };
const clock = (m) => `T+${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const dur = (m) => (m >= 9999 ? "stuck" : m >= 1440 ? (m / 1440).toFixed(1) + " d" : m >= 120 ? (m / 60).toFixed(1) + " h" : m + " min");
const col = (v, good, warn) => (v >= good ? "var(--ok)" : v >= warn ? "var(--warn)" : "var(--bad)");

// ---------------------------------------------------------------- the live console
function createConsole() {
  const el = $("consoleTpl").content.firstElementChild.cloneNode(true);
  const q = (c) => el.querySelector(c);
  const C = { el, s: null, timer: null, getCtl: () => ({}), incident: false, resolved: false, t0: 0, markers: [], okStreak: 0, prev: null, onTick: null, wasHealthy: true };
  C.minutes = () => (C.incident ? (C.resolvedAt ?? C.s.t) - C.t0 : 0);
  C.log = (msg, kind = "") => { const d = document.createElement("div"); d.innerHTML = `<span class="t">${clock(C.minutes())}</span><span class="${kind}">${esc(msg)}</span>`; const l = q(".log"); l.appendChild(d); l.scrollTop = l.scrollHeight; };
  C.mark = (label, color) => C.markers.push({ t: C.s.t, label, color });
  C.stop = () => { clearInterval(C.timer); C.timer = null; };
  C.start = ({ title, cfg, faults, getCtl, breakLabel, incident, good, metric }) => {
    C.stop(); C.getCtl = getCtl; C.healthy = undefined;
    C.goodFn = good ? (r) => cmp[good[0]](r[metric || "success"], good[1]) : null; C.s = createState(cfg || {}); C.incident = false; C.resolved = false; C.resolvedAt = null; C.markers = []; C.okStreak = 0; C.prev = null; C.wasHealthy = true;
    q(".ctitle").textContent = title || "Live delivery dashboard"; q(".log").innerHTML = "";
    run(C.s, { ...getCtl(), spike: 1, team: 1, traffic: 1 }, 3);
    C.log("Healthy. Changes are flowing to prod.", "ok");
    for (const f of faults || []) applyFault(C.s, f);
    if ((faults && faults.length) || incident) C.begin(breakLabel);
    C.render(C.s.history[C.s.history.length - 1]);
    C.timer = setInterval(C.tick, window.__dlFast ? 25 : 700);
  };
  C.begin = (label) => { if (C.incident) return; C.incident = true; C.t0 = C.s.t; C.mark("Incident", "#f87171"); C.log("PAGE: " + (label || "Something broke."), "bad"); };
  C.fault = (name) => { if (C.resolved) { C.resolved = false; C.incident = false; C.resolvedAt = null; C.markers = []; } applyFault(C.s, name); C.begin(FAULTS[name]); if (C.incident) C.log("Fault injected: " + (FAULTS[name] || name), "bad"); };
  C.advance = () => {
    const r = step(C.s, C.getCtl());
    // A scenario judges health by its own metric and threshold. The sandbox uses the model's generic flag.
    const h = C.goodFn ? C.goodFn(r) : r.ok;
    // A resolved incident that goes bad again (a gate switched off, a new fault) is a new incident, not still "resolved".
    if (C.resolved && !h && C.autoResolve !== false) { C.resolved = false; C.incident = false; C.resolvedAt = null; C.okStreak = 0; C.begin("Metrics got worse again"); }
    if (C.prev) {
      if (C.prev.blocked < 0.5 && r.blocked >= 0.5) C.log("Pipeline is blocked. Nothing is shipping.", "bad");
      if (C.prev.blocked >= 0.5 && r.blocked < 0.5) C.log("Pipeline is moving again.", "ok");
      if (C.prev.blast !== r.blast && r.blast > 0) C.log(`Bad change on ${r.blast.toFixed(0)}% of the fleet`, "warn");
      if (C.prev.blast > 0 && r.blast === 0) C.log("Bad change is off the fleet.", "ok");
      if (C.prev.trust >= 95 && r.trust < 95) C.log(`Build trust dropped to ${r.trust}%`, "bad");
      if (C.prev.runners !== r.runners) C.log(`CI runners ${C.prev.runners} to ${r.runners}`, "warn");
      if (C.wasHealthy && !h && C.incident) C.log(`Alert: prod ${r.success.toFixed(1)}%, lead time ${dur(r.leadTime)}`, "bad");
      if (!C.wasHealthy && h && C.incident) C.log("Delivery and prod metrics are back to normal.", "ok");
    }
    C.wasHealthy = h; C.healthy = h; C.prev = r; C.okStreak = h ? C.okStreak + 1 : 0;
    return r;
  };
  C.tick = () => { const r = C.advance(); C.render(r); if (C.onTick) C.onTick(r); };
  C.settle = () => { let r; for (let i = 0; i < 60; i++) { r = C.advance(); if (C.okStreak >= 3) break; } C.render(r); };
  C.resolve = () => { if (C.resolved) return; C.resolved = true; C.resolvedAt = C.s.t; C.mark("Resolved", "#34d399"); C.log(`RESOLVED after ${C.s.t - C.t0} min.`, "ok"); C.render(C.prev); };
  C.render = (r) => {
    if (!r) return;
    q(".av").textContent = r.success.toFixed(1) + "%";
    const bar = q(".avbar"); bar.style.width = Math.max(2, r.success) + "%"; bar.style.background = col(r.success, 99, 90);
    q(".burn").textContent = r.burn.toFixed(r.burn < 10 ? 1 : 0) + "%"; const bb = q(".bbar"); bb.style.width = Math.min(100, r.burn) + "%"; bb.style.background = r.burn > 80 ? "var(--bad)" : r.burn > 30 ? "var(--warn)" : "var(--ok)";
    q(".df").textContent = r.deploysPerDay; q(".lt").textContent = dur(r.leadTime);
    q(".cfr").textContent = r.cfr + "%"; q(".mttr").textContent = r.mttr + " min"; q(".qu").textContent = r.queue.toFixed(1);
    q(".pd").textContent = r.pipelineMin + " min"; q(".rn").textContent = r.runners; q(".tr").textContent = r.trust + "%"; q(".br").textContent = r.blast.toFixed(0) + "%";
    q(".clk").textContent = clock(C.minutes());
    const mitigating = Object.entries(C.getCtl()).some(([k, v]) => v === true && CTL[k] && !(C.baseOn || {})[k]);
    const st = q(".status");
    const h = C.healthy ?? r.ok;
    const label = !C.incident ? "healthy" : C.resolved ? "resolved" : mitigating && !h ? "mitigating" : h && C.okStreak >= 3 ? "resolved" : "incident";
    st.className = "status " + label; st.textContent = label.toUpperCase();
    if (C.incident && !C.resolved && label === "resolved" && C.autoResolve !== false) C.resolve();
    C.draw();
  };
  C.draw = () => {
    for (const [cls, fn] of [[".c1", drawProd], [".c2", drawFlow]]) {
      const cv = q(cls), dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 500, hgt = 150;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = hgt * dpr; }
      const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hgt); fn(g, w, hgt, C);
    }
  };
  return C;
}
function frame(g, w, h) {
  g.font = "10px system-ui"; g.fillStyle = "#6f7c96"; g.strokeStyle = "#1c2640"; g.lineWidth = 1;
  for (const f of [0, 0.5, 1]) { const y = h - 16 - f * (h - 26); g.beginPath(); g.moveTo(30, y); g.lineTo(w, y); g.stroke(); }
}
function view(C) { const hist = C.s.history, n = Math.min(90, hist.length), rows = hist.slice(-n), first = hist.length - n; return { rows, first, n }; }
function xOf(i, n, w) { return 30 + (i / Math.max(1, n - 1)) * (w - 36); }
function markers(g, C, w, h, first, n) {
  // Labels of markers that land close together are stacked instead of printed on top of each other.
  const placed = [];
  for (const m of C.markers) {
    const i = m.t - 1 - first; if (i < 0 || i > n - 1) continue; const x = xOf(i, n, w);
    g.strokeStyle = m.color; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h - 16); g.stroke(); g.setLineDash([]);
    let row = 0; while (placed.some((p) => p.row === row && Math.abs(p.x - x) < 70)) row++;
    placed.push({ x, row });
    g.fillStyle = m.color; g.fillText(m.label, Math.min(x + 3, w - 70), 12 + row * 11);
  }
}
function lines(g, rows, n, w, h, series) {
  const y = (f) => h - 16 - Math.min(1, Math.max(0, f)) * (h - 26);
  for (const [color, f] of series) { g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); rows.forEach((r, i) => { const x = xOf(i, n, w); i ? g.lineTo(x, y(f(r))) : g.moveTo(x, y(f(r))); }); g.stroke(); }
}
function drawProd(g, w, h, C) {
  frame(g, w, h); const { rows, first, n } = view(C);
  g.fillStyle = "#6f7c96"; g.fillText("100%", 2, 14); g.fillText("0", 14, h - 14);
  const y = (v) => h - 16 - (v / 100) * (h - 26);
  rows.forEach((r, i) => {
    if (!i) return; const a = rows[i - 1], x0 = xOf(i - 1, n, w), x1 = xOf(i, n, w), c = r.success >= 99 ? "#34d399" : r.success >= 90 ? "#fbbf24" : "#f87171";
    g.fillStyle = c + "22"; g.beginPath(); g.moveTo(x0, h - 16); g.lineTo(x0, y(a.success)); g.lineTo(x1, y(r.success)); g.lineTo(x1, h - 16); g.fill();
    g.strokeStyle = c; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, y(a.success)); g.lineTo(x1, y(r.success)); g.stroke();
  });
  lines(g, rows, n, w, h, [["#0e7f8f", (r) => r.blast / 100], ["#f472b6", (r) => r.trust / 100]]);
  markers(g, C, w, h, first, n);
}
function drawFlow(g, w, h, C) {
  frame(g, w, h); const { rows, first, n } = view(C);
  g.fillStyle = "#6f7c96"; g.fillText("4 h / 20", 2, 14); g.fillText("0", 14, h - 14);
  lines(g, rows, n, w, h, [["#fbbf24", (r) => r.leadTime / 240], ["#22c3d6", (r) => r.queue / 20]]);
  markers(g, C, w, h, first, n);
}

// ---------------------------------------------------------------- shared pieces
const boolControls = Object.keys(CONTROLS).filter((k) => typeof CONTROLS[k] === "boolean" && CTL[k]);
function buildChips(host, infoId, state, onToggle, locked = {}) {
  host.innerHTML = "";
  for (const g of GROUPS) {
    const keys = boolControls.filter((k) => CTL[k][3] === g); if (!keys.length) continue;
    const h = document.createElement("div"); h.className = "grp"; h.textContent = g; host.appendChild(h);
    const row = document.createElement("div"); row.className = "chips"; host.appendChild(row);
    for (const k of keys) {
      const b = document.createElement("button"); b.className = "chip" + (state[k] || locked[k] ? " on" : "") + (locked[k] ? " locked" : "");
      b.textContent = CTL[k][0] + (locked[k] ? " (already on)" : ""); b.title = CTL[k][1];
      const info = () => { $(infoId).textContent = CTL[k][0] + ": " + CTL[k][1]; };
      b.onmouseenter = info; b.onfocus = info;
      b.onclick = () => { info(); if (locked[k]) return; state[k] = !state[k]; b.classList.toggle("on", state[k]); onToggle(k, state[k]); };
      row.appendChild(b);
    }
  }
}
const sec = (icon, h, t, open = true) => `<details class="sec" ${open ? "open" : ""}><summary>${h}</summary><div class="body"><p>${esc(String(t))}</p></div></details>`;
function levelsTop(sc) {
  const terms = (sc.terms || []).map(([t, d]) => `<li><b>${esc(String(t))}:</b> ${esc(String(d))}</li>`).join("");
  const basics = sc.basics ? `<details class="sec lvl" open><summary>In plain words <span class="lv">Beginner</span></summary><div class="body"><p>${esc(String(sc.basics))}</p>${terms ? `<ul class="terms">${terms}</ul>` : ""}</div></details>` : "";
  const steps = sc.steps && sc.steps.length ? `<details class="sec lvl" open><summary>Step by step <span class="lv">All levels</span></summary><div class="body"><ol class="steps">${sc.steps.map((x) => `<li>${esc(String(x))}</li>`).join("")}</ol></div></details>` : "";
  return basics + steps;
}
const levelsBottom = (sc) => (sc.advanced ? `<details class="sec lvl" open><summary>Going deeper <span class="lv">Advanced</span></summary><div class="body"><p>${esc(String(sc.advanced))}</p></div></details>` : "");
function sectionsHtml(sc) {
  return levelsTop(sc) + sec("", "What you see", sc.symptom) + sec("", "Why it happens (the mechanics)", sc.why) + sec("", "How to confirm it", sc.detect) +
    sec("", "Fix now", sc.fixNow) + sec("", "Fix for good", sc.fixLong) + sec("", "Trade-offs", sc.tradeoff) +
    levelsBottom(sc) + `<details class="sec" open><summary>Say it in an interview</summary><div class="body"><p class="say">${esc(sc.talk)}</p></div></details>` +
    (sc.sources ? `<p class="src">Sources: ${sc.sources.map((u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace("https://", "")}</a>`).join(", ")}</p>` : "") +
    `<p class="src">Found a mistake? <a href="https://github.com/velumal09/delivery-lab/issues/new?title=${encodeURIComponent("Mistake in " + sc.id)}" target="_blank" rel="noopener">Open an issue</a>.</p>`;
}
const factsHtml = (sc) => `<div class="facts"><div class="fact t"><h4>Trigger</h4><p>${esc(sc.trigger)}</p></div><div class="fact r"><h4>Root cause</h4><p>${esc(sc.rootCause)}</p></div><div class="fact l"><h4>Lesson</h4><p>${esc(sc.lesson)}</p></div></div>`;
const kindOf = (sc) => (sc.pipe ? "k-pipe" : sc.sim ? "k-run" : sc.category === "Famous public incidents" ? "k-fam" : "k-exp");
const badges = (sc) => (sc.pipe ? '<span class="badge pipe">Pipeline console</span>' : sc.sim ? '<span class="badge run">Delivery metrics</span>' : '<span class="badge exp">Explained</span>') + (sc.category === "Famous public incidents" ? ' <span class="badge fam">Public incident</span>' : "");

// ---------------------------------------------------------------- Learn
let chosenCat = "All", chosenType = "All", search = "";
const learnCon = createConsole();
// Hand-picked first stops. Each one is a common failure with a short, readable log.
const START = [
  ["lockfile-out-of-sync", "the most common red build there is"],
  ["flaky-sleep-test", "why rerunning until green is a trap"],
  ["build-oom-137", "what <code>exit code 137</code> means"],
  ["imagepullbackoff-tag", "the first Kubernetes error most people meet"],
  ["crashloop-missing-env", "reading <code>kubectl logs --previous</code>"],
  ["terraform-state-lock", "a Terraform lock that will not go away"],
];
function renderStart() {
  const show = chosenCat === "All" && chosenType === "All" && !search;
  $("start").hidden = !show; if (!show) return;
  $("startList").innerHTML = START.map(([id, why]) => { const sc = SCENARIOS.find((x) => x.id === id); return sc ? `<li><a href="#" data-id="${id}">${esc(sc.title)}</a> <span class="info">${why}</span></li>` : ""; }).join("");
  $("startList").querySelectorAll("a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); openDetail(SCENARIOS.find((x) => x.id === a.dataset.id)); }));
}
function renderLearn() {
  const run_ = SCENARIOS.filter((x) => x.sim).length;
  const pipes = SCENARIOS.filter((x) => x.pipe).length;
  $("kpis").innerHTML = [[SCENARIOS.length, "scenarios"], [pipes, "failing pipelines to fix"], [run_, "delivery sims"], [SCENARIOS.length - run_ - pipes, "write-ups"]].map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join("");
  renderStart();
  $("types").innerHTML = ""; for (const t of ["All", "Pipeline console", "Delivery metrics", "Explained"]) { const b = document.createElement("button"); b.className = "pill" + (t === chosenType ? " on" : ""); b.dataset.t = t; b.textContent = t; b.onclick = () => { chosenType = t; renderLearn(); }; $("types").appendChild(b); }
  $("cats").innerHTML = ""; for (const c of ["All topics", ...CATEGORIES]) { const v = c === "All topics" ? "All" : c; const b = document.createElement("button"); b.className = "pill" + (v === chosenCat ? " on" : ""); b.textContent = c; b.onclick = () => { chosenCat = v; renderLearn(); }; $("cats").appendChild(b); }
  const list = SCENARIOS.filter((x) => (chosenCat === "All" || x.category === chosenCat) && (chosenType === "All" || chosenType === (x.pipe ? "Pipeline console" : x.sim ? "Delivery metrics" : "Explained")) && (!search || (x.title + x.symptom + x.category + x.id).toLowerCase().includes(search)));
  $("grid").innerHTML = ""; if (!list.length) $("grid").innerHTML = '<p class="info">No scenarios match.</p>';
  for (const sc of list) { const d = document.createElement("div"); d.className = "cardx " + kindOf(sc); d.innerHTML = `<div class="row"><span class="cat">${catIcon(sc.category)}${sc.category}</span>${badges(sc)}</div><h3>${esc(sc.title)}</h3><p>${esc(sc.symptom)}</p>`; d.tabIndex = 0; d.setAttribute("role", "button"); d.onclick = () => openDetail(sc); d.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(sc); } }; $("grid").appendChild(d); }
}
$("q").oninput = (e) => { search = e.target.value.trim().toLowerCase(); renderLearn(); };
let drawerRun = null;
let lastFocus = null;
function closeDetail() {
  learnCon.stop(); if (drawerRun) drawerRun.stop();
  if (!document.body.classList.contains("open")) return;
  document.body.classList.remove("open");
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  if (lastFocus) lastFocus.focus();
}
// Every entry has a shareable link: #entry-id opens it, on first load and on hash change.
function openFromHash() { const id = decodeURIComponent(location.hash.slice(1)); const sc = id && SCENARIOS.find((x) => x.id === id); if (sc) { tab("learn"); openDetail(sc); } }
window.addEventListener("hashchange", openFromHash);
$("veil").onclick = closeDetail;
document.addEventListener("keydown", (e) => {
  if (!document.body.classList.contains("open")) return;
  if (e.key === "Escape") { closeDetail(); return; }
  if (e.key !== "Tab") return;
  // Keep Tab inside the open drawer.
  const f = [...$("drawer").querySelectorAll('a[href],button:not([disabled]),input,summary,[tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (!$("drawer").contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
function openDetail(sc) {
  learnCon.stop(); if (drawerRun) drawerRun.stop();
  if (!document.body.classList.contains("open")) lastFocus = document.activeElement;
  if (location.hash !== "#" + sc.id) history.replaceState(null, "", "#" + sc.id);
  setTimeout(() => { const c = $("dClose"); if (c) c.focus(); }, 0);
  if (sc.pipe) {
    $("drawer").innerHTML = `<button class="close" id="dClose">Close</button><div class="row">${badges(sc)} <span class="info dcat ${kindOf(sc)}">${catIcon(sc.category)}${esc(sc.category)}</span></div><h2 style="margin:8px 0">${esc(sc.title)}</h2>${factsHtml(sc)}
      <div class="how"><b>Try it live.</b> The console below shows the failing run. Work through it:<ul><li><b>Read the log</b> of the failing stage. Errors are red, warnings amber.</li><li><b>Pick the root cause</b>, then <b>pick the fix</b> in the panel under the console.</li><li><b>Re-run the pipeline</b>. A wrong fix stays red. The right fix turns every stage green.</li></ul>
      <button class="btn" id="bReset">Reset the run</button> <button class="btn bad" id="bShow">Show the answer</button>
      <div class="info">Fails at ${stageName(sc.pipe.stage)} in ${TOOL_NAME[sc.pipe.tool]}. Want it timed? Try the Fix-it quiz.</div></div><div id="dCon"></div><div class="console" id="dCtl"></div><div class="score" id="dScore"></div><div id="dWin"></div>${sectionsHtml(sc)}`;
    $("dClose").onclick = closeDetail;
    const start = () => { if (drawerRun) drawerRun.stop(); drawerRun = createRun({ con: $("dCon"), ctl: $("dCtl"), score: $("dScore"), win: $("dWin") }, sc); };
    start(); $("bReset").onclick = start; $("bShow").onclick = () => drawerRun.giveUp();
    document.body.classList.add("open"); $("drawer").scrollTop = 0; return;
  } const fixCtl = sc.sim ? sc.sim.fix : {}; let fixOn = false;
  $("drawer").innerHTML = `<button class="close" id="dClose">Close</button><div class="row">${badges(sc)} <span class="info dcat ${kindOf(sc)}">${catIcon(sc.category)}${esc(sc.category)}</span></div><h2 style="margin:8px 0">${esc(sc.title)}</h2>${factsHtml(sc)}
    ${sc.sim ? `<div class="how"><b>Try it live.</b> The console below runs the incident. Pick one:<ul><li><b>Replay the failure</b> runs it with no fix so you see it break and the clock and error budget burn.</li><li><b>Replay with the fix already on</b> shows what the fix prevents.</li><li><b>Flip the fix</b> switches it on or off while running, so you see the graphs recover or collapse.</li></ul>
      <button class="btn bad" id="bBreak">Replay the failure</button> <button class="btn good" id="bFixed">Replay with the fix on</button> <button class="btn" id="bFix">Flip the fix</button> <button class="btn" id="bStop">Stop</button>
      <div class="info">Failure: ${sc.sim.breakLabel}. Fix: ${sc.sim.fixLabel}. Want to find the fix yourself? Try the Fix-it quiz.</div></div><div id="dCon"></div>` : '<div class="how">This scenario is a deep-dive write-up. No simulation, but the concepts are the same ones the runnable scenarios use.</div>'}
    ${sectionsHtml(sc)}`;
  $("dClose").onclick = closeDetail;
  if (sc.sim) {
    const baseOn = {}; for (const [k, v] of Object.entries(sc.sim.ctl || {})) if (v === true) baseOn[k] = true;
    const go = (withFix) => { fixOn = withFix; $("bFix").classList.toggle("on", fixOn); learnCon.baseOn = baseOn; $("dCon").appendChild(learnCon.el);
      learnCon.start({ title: sc.title + (withFix ? " (fix on from the start)" : " (no fix)"), cfg: sc.sim.cfg, faults: sc.sim.faults, incident: true, breakLabel: sc.sim.breakLabel, good: sc.sim.good, metric: sc.sim.metric, getCtl: () => ({ ...(sc.sim.ctl || {}), ...(fixOn ? fixCtl : {}) }) });
      if (withFix) { learnCon.mark("Fix on", "#22c3d6"); learnCon.log("Fix enabled from the start: " + sc.sim.fixLabel, "you"); } };
    $("bBreak").onclick = () => go(false); $("bFixed").onclick = () => go(true);
    $("bFix").onclick = () => { if (!learnCon.s) return; fixOn = !fixOn; $("bFix").classList.toggle("on", fixOn); learnCon.mark(fixOn ? "Fix on" : "Fix off", "#22c3d6"); learnCon.log((fixOn ? "You enabled: " : "You disabled: ") + sc.sim.fixLabel, "you"); };
    $("bStop").onclick = () => learnCon.stop();
  }
  document.body.classList.add("open"); $("drawer").scrollTop = 0;
}

// ---------------------------------------------------------------- Pipeline console
// A failing CI run inside the same console frame the delivery metrics use:
// header row (title, status pill, clock), HUD tiles, stage graph and log where the charts sit,
// and the event timeline at the bottom. Choices and hints sit in a separate panel like fix switches.
const ST_ICON = { passed: "✓", failed: "✕", cancelled: "⊘", skipped: "↷", waiting: "…", queued: "•", running: "◌" };
const fmtSec = (s) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);
const stageName = (id) => STAGES.find((s) => s[0] === id)[1];

// hosts: { con, ctl, score, win }  opts: { limit, onEnd, title, reveal, extraButtons, fast }
let runSeq = 0;
function createRun(hosts, sc, opts = {}) {
  const p = sc.pipe, log = buildLog(sc), diag = options(sc, "diag"), fix = options(sc, "fix");
  const R = { hints: 0, hintCost: 0, wrong: 0, diagOk: false, fixOpen: false, running: false, chosen: null, done: false, t0: Date.now(), timer: null, stepper: null };
  const uid = "r" + (++runSeq);
  const el = $("pipeTpl").content.firstElementChild.cloneNode(true), q = (c) => el.querySelector(c);
  hosts.con.innerHTML = ""; hosts.con.appendChild(el);
  const runNo = 4000 + (hash(sc.id) % 5000), wf = { gha: "ci.yml", jenkins: "Jenkinsfile", gitlab: ".gitlab-ci.yml" }[p.tool];
  q(".ctitle").textContent = opts.title || sc.title;
  q(".runid").textContent = `${wf} · run #${runNo} · main`;
  q(".tool").textContent = TOOL_NAME[p.tool];
  q(".exitc").textContent = (p.status || "failed") === "failed" ? String(p.exit ?? 1) : p.status;
  q(".exitc").nextElementSibling.textContent = (p.status || "failed") === "failed" ? "exit code" : "result";
  q(".logtitle").textContent = `${stageName(p.stage)} · ${p.cmd}`.slice(0, 90);
  q(".loglines").innerHTML = log.map((l) => `<div class="ll ${l.kind}" data-n="${l.n}"><span class="ln">${l.n}</span><span class="ts">${l.ts}</span><span class="tx">${esc(l.text)}</span></div>`).join("");
  const elapsed = () => Math.round((Date.now() - R.t0) / 1000);
  const clk = () => { const e = elapsed(); return `T+${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`; };
  const say = (msg, kind = "") => { const d = document.createElement("div"); d.innerHTML = `<span class="t">${clk()}</span><span class="${kind}">${esc(msg)}</span>`; const l = q(".log"); l.appendChild(d); l.scrollTop = l.scrollHeight; };
  const status = (label, cls) => { const s = q(".status"); s.className = "status " + cls; s.textContent = label; };
  const draw = (states) => {
    q(".stages").innerHTML = states.map((s) => `<div class="stage ${s.status}"><i>${ST_ICON[s.status]}</i><span>${s.name}</span><small>${["skipped", "queued", "waiting"].includes(s.status) ? s.status : fmtSec(s.sec)}</small></div>`).join("");
    const n = states.filter((s) => s.status === "passed").length, bar = q(".pbar");
    q(".npass").textContent = `${n} / ${states.length}`; bar.style.width = (n / states.length) * 100 + "%"; bar.style.background = n === states.length ? "var(--ok)" : "var(--bad)";
    const bad = states.find((s) => s.status !== "passed" && s.status !== "queued" && s.status !== "running");
    q(".fst").textContent = bad ? bad.name : n === states.length ? "none" : "running";
  };
  draw(runPipeline(sc, false));
  status((p.status || "failed").toUpperCase(), "incident");
  say(`Run #${runNo} on ${TOOL_NAME[p.tool]}.`, "");
  say(`${stageName(p.stage)} ${p.status || "failed"}${(p.status || "failed") === "failed" ? ` with exit code ${p.exit ?? 1}` : ""}.`, "bad");
  const tick = () => {
    const e = elapsed();
    if (opts.limit) { const left = Math.max(0, opts.limit - e); q(".clk").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; q(".clklbl").textContent = "time left"; if (left <= 0 && !R.done) finish(false, "Time is up."); }
    else q(".clk").textContent = clk();
    if (hosts.score) renderScore();
  };
  R.stop = () => { clearInterval(R.timer); if (R.stepper) { clearInterval(R.stepper); R.stepper = null; R.running = false; } };
  const scoreNow = () => { const tp = opts.limit ? Math.max(0, Math.min(25, Math.round((elapsed() - 60) / 6))) : 0; return Math.max(10, 100 - R.hintCost - R.wrong * 5 - tp); };
  function renderScore(final) {
    hosts.score.innerHTML = [[final ?? scoreNow(), final !== undefined ? "final score" : "score if you fix it now"], [R.hints, "hints used"], [R.wrong, "wrong picks"], [fmtSec(elapsed()), R.done ? "time to green" : opts.limit ? "time so far (points drop after 1 min)" : "time so far"]].map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join("");
  }

  R.timer = setInterval(tick, 500); tick();

  // Choices panel. Two groups, each with its own feedback line directly under its chips.
  // Fix is locked until a root cause is picked (right or wrong), then stays open.
  // Re-run lives in the same panel and is enabled only while a fix is selected and nothing is running.
  hosts.ctl.innerHTML = `<div class="choices">
    <b>Diagnose and fix</b> <span class="info">Pick the root cause, then the fix, then re-run.</span>
    <div class="grp" id="${uid}-dh">1. Root cause</div>
    <div class="chips dchips" role="group" aria-labelledby="${uid}-dh"></div>
    <p class="fb dfb" aria-live="polite"></p>
    <div class="grp" id="${uid}-fh">2. Fix <span class="lockmsg">Pick a root cause first</span></div>
    <div class="chips fchips" role="group" aria-labelledby="${uid}-fh"></div>
    <p class="fb ffb" aria-live="polite"></p>
    <div class="actions">
      <button class="btn good rerun" disabled>Re-run pipeline</button><span class="why rerunwhy">Pick a fix to enable re-run.</span>
    </div>
    <div class="actions hints">
      <button class="btn h1">Hint 1: where to look (-10)</button> <button class="btn h2">Hint 2: what is happening (-15)</button> <button class="btn h3">Hint 3: name the fix (-25)</button>
      ${opts.extraButtons || ""}
    </div>
    <div class="hint" hidden></div></div>`;
  const c = (s) => hosts.ctl.querySelector(s);
  const rerunBtn = c(".rerun");
  const fb = (sel, text, kind) => { const e = c(sel); e.textContent = text; e.className = "fb " + sel.slice(1) + (kind ? " " + kind : ""); };
  const setWhy = (t) => { c(".rerunwhy").textContent = t; };
  const mk = (host, list, onPick) => list.map((o) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chip opt"; b.textContent = o.text;
    b.onclick = () => { if (!b.disabled) onPick(o, b); }; host.appendChild(b); return b;
  });
  const dBtns = mk(c(".dchips"), diag, (o, b) => {
    if (R.done || R.diagOk || b.classList.contains("wrong")) return;
    say("Root cause picked: " + o.text, "you");
    if (o.ok) { b.classList.add("right"); R.diagOk = true; dBtns.forEach((x) => (x.disabled = true)); fb(".dfb", "Right. " + o.why, "ok"); }
    else { b.classList.add("wrong"); b.disabled = true; R.wrong++; fb(".dfb", "Not this one. " + o.why + " Try another cause.", "bad"); }
    if (hosts.score) renderScore();
    unlockFix();
  });
  const fBtns = mk(c(".fchips"), fix, (o, b) => {
    if (R.done || R.running || !R.fixOpen || b.classList.contains("wrong")) return;
    fBtns.forEach((x) => x.classList.remove("on")); b.classList.add("on");
    R.chosen = o; R.chosenBtn = b; rerunBtn.disabled = false; setWhy("");
    fb(".ffb", "Selected. Press Re-run pipeline to test it.", "note");
  });
  function unlockFix() {
    if (R.fixOpen) return; R.fixOpen = true;
    fBtns.forEach((x) => (x.disabled = false)); const m = c(".lockmsg"); if (m) m.remove();
  }
  fBtns.forEach((x) => (x.disabled = true));
  rerunBtn.onclick = () => rerun();
  const errs = [...el.querySelectorAll(".ll.err,.ll.warn")];
  const hint = (n) => {
    if (R.done || c(`.h${n}`).disabled) return; R.hints++; R.hintCost += [0, 10, 15, 25][n]; c(`.h${n}`).disabled = true;
    const h = c(".hint"); h.hidden = false; const first = (t) => t.split(". ")[0] + ".";
    if (n === 1) { errs[0].classList.add("hl"); errs[0].scrollIntoView({ block: "nearest" }); h.innerHTML = `Clue: this is a <b>${esc(sc.category.toLowerCase())}</b> problem. Where to look: line ${errs[0].dataset.n} of the log. ${esc(first(sc.detect))}`; }
    if (n === 2) { errs.forEach((e) => e.classList.add("hl")); h.innerHTML = `What is going on: ${esc(first(sc.why))} Key lines: ${errs.map((e) => e.dataset.n).slice(0, 6).join(", ")}.`; }
    if (n === 3) h.innerHTML = `The fix is: <b>${esc(fix.find((o) => o.ok).text)}</b>.`;
    say(`Hint ${n} used.`, "warn"); if (hosts.score) renderScore();
  };
  for (const n of [1, 2, 3]) c(`.h${n}`).onclick = () => hint(n);

  function rerun() {
    if (!R.chosen || R.done || R.running) return;
    R.running = true; rerunBtn.disabled = true; setWhy("Running..."); fBtns.forEach((x) => (x.disabled = true));
    const ok = R.chosen.ok, target = runPipeline(sc, ok), shown = target.map((s) => ({ ...s, status: "queued" }));
    say("Re-run started with fix: " + R.chosen.text, "you"); status("RUNNING", "mitigating");
    let i = 0; draw(shown);
    R.stepper = setInterval(() => {
      if (i > 0) shown[i - 1] = target[i - 1];
      if (i < shown.length && (i === 0 || target[i - 1].status === "passed")) { shown[i] = { ...target[i], status: "running" }; draw(shown); i++; return; }
      clearInterval(R.stepper); R.stepper = null; R.running = false;
      for (let k = 0; k < shown.length; k++) shown[k] = target[k]; draw(shown);
      const b = R.chosenBtn; b.classList.remove("on");
      if (ok) { b.classList.add("right"); say("All stages passed.", "ok"); fb(".ffb", "Fixed. " + R.chosen.why, "ok"); finish(true); }
      else {
        b.classList.add("wrong"); R.wrong++; if (hosts.score) renderScore(); status("FAILED AGAIN", "incident"); say(`${stageName(p.stage)} failed again.`, "bad");
        fb(".ffb", "Still red. " + R.chosen.why + " Pick another fix.", "bad");
        fBtns.forEach((x) => (x.disabled = x.classList.contains("wrong"))); R.chosen = null; setWhy("Pick another fix to enable re-run.");
      }
    }, opts.fast || window.__dlFast ? 0 : 200);
  }
  function finish(green, why) {
    R.done = true; R.stop(); const t = elapsed(), final = green ? scoreNow() : 0;
    [...dBtns, ...fBtns].forEach((x) => (x.disabled = true)); rerunBtn.disabled = true; setWhy(green ? "Done. The pipeline is green." : "Run ended.");
    for (const n of [1, 2, 3]) c(`.h${n}`).disabled = true;
    if (!green) { dBtns[diag.findIndex((o) => o.ok)].classList.add("right"); fBtns[fix.findIndex((o) => o.ok)].classList.add("right"); }
    status(green ? "GREEN" : "FAILED", green ? "resolved" : "incident"); q(".clk").textContent = clk(); q(".clklbl").textContent = "time to green";
    if (!green) say(why || "Stopped.", "bad");
    if (hosts.score) renderScore(final);
    if (hosts.win) hosts.win.innerHTML = (green ? `<div class="win"><h2>${WIN[Math.floor(Math.random() * WIN.length)]}</h2><p><b>${esc(sc.title)}</b>. Green in <b>${fmtSec(t)}</b>, ${R.hints} hints, ${R.wrong} wrong picks. You scored <b>${final}</b>.</p></div>` : `<div class="pager"><h2>${esc(why || "Still red.")}</h2><p>The root cause: <b>${esc(diag.find((o) => o.ok).text)}</b>. The fix: <b>${esc(fix.find((o) => o.ok).text)}</b>.</p></div>`) + (opts.reveal ? `<div class="console">${factsHtml(sc)}${sectionsHtml(sc)}</div>` : "");
    if (opts.onEnd) opts.onEnd(green, final, t);
  }
  R.giveUp = () => { if (!R.done) { if (R.stepper) { clearInterval(R.stepper); R.stepper = null; R.running = false; } finish(false, "You gave up. Here is the answer."); } };
  return R;
}
const WIN = ["Green. All stages passed.", "Fixed. The pipeline is green again.", "Green on the re-run.", "That was it. Every stage passed."];
const PIPES = SCENARIOS.filter((s) => s.pipe);

// ---------------------------------------------------------------- Quiz: a red pipeline, 3 minutes
let quizRun = null, quizSc = null;
const renderStats = () => { $("qStats").textContent = ST.played ? `Fixed ${ST.solved || 0} of ${ST.played}. Streak ${ST.streak || 0}, best ${ST.best || 0}. Points ${ST.points || 0}.` : ""; };
// Shuffled bag: every pipeline comes up once before any repeats. Kept in localStorage across reloads.
function nextFromBag() {
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem("dl-quiz-bag") || "[]").filter((id) => PIPES.some((s) => s.id === id)); } catch { bag = []; }
  if (!bag.length) { bag = PIPES.map((s) => s.id); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (quizSc && bag[0] === quizSc.id) bag.push(bag.shift()); }
  const id = bag.shift(); try { localStorage.setItem("dl-quiz-bag", JSON.stringify(bag)); } catch { /* private mode */ }
  return PIPES.find((s) => s.id === id);
}
function newQuiz() {
  if (quizRun) quizRun.stop();
  quizSc = nextFromBag(); ST.seen = (ST.seen || 0) + 1;
  $("qBody").hidden = false;
  $("qPager").innerHTML = `<b>${esc(PAGER[Math.floor(Math.random() * PAGER.length)])}</b><p style="margin:.5em 0 0">${esc(quizSc.symptom)}</p>`;
  $("qRun").innerHTML = '<div id="qCon"></div><div class="score" id="qScore"></div><div class="console" id="qCtl"></div><div id="qWin"></div>';
  quizRun = createRun({ con: $("qCon"), ctl: $("qCtl"), score: $("qScore"), win: $("qWin") }, quizSc, {
    title: "Live pipeline run", limit: window.__dlQuizLimit || 180, reveal: true,
    extraButtons: '<button class="btn bad" id="qGive">Give up</button> <button class="btn" id="qNext">Next red pipeline</button>',
    onEnd: (green, pts) => {
      ST.played = (ST.played || 0) + 1;
      if (green) { ST.solved = (ST.solved || 0) + 1; ST.streak = (ST.streak || 0) + 1; ST.best = Math.max(ST.best || 0, ST.streak); ST.points = (ST.points || 0) + pts; } else ST.streak = 0;
      saveST(); renderStats(); $("qGive").disabled = true; $("qNext").focus();
    },
  });
  $("qGive").onclick = () => quizRun.giveUp(); $("qNext").onclick = newQuiz;
  $("qBody").scrollIntoView({ behavior: "smooth" });
}
$("qStart").onclick = newQuiz;

// ---------------------------------------------------------------- Sandbox
// Pick a fault, read its card, switch on a gate listed under "Fixes this" and watch the numbers recover.
const playCon = createConsole(); playCon.autoResolve = true;
const extra = {}; let ptoggled = {}, active = [];
const gateCost = (k) => (GATE_COST[k] ? `adds ${GATE_COST[k]} min to lead time` : "no lead time cost in this model, the cost is setup and upkeep");
const gateName = (k) => CTL[k][0];
function syncExtra() { extra.spike = +$("spikeR").value; extra.team = +$("teamR").value; extra.traffic = +$("trafR").value; $("spikeV").textContent = extra.spike; $("teamV").textContent = extra.team; $("trafV").textContent = extra.traffic; if (playCon.s && (extra.spike > 2 || extra.team > 2)) playCon.begin("Change volume is up"); }
const fixedBy = (k) => fixesFor(k).filter((g) => ptoggled[g]);
function setGate(k, on) {
  ptoggled[k] = on;
  const chip = [...$("toggles").querySelectorAll(".chip")].find((b) => b.dataset.k === k); if (chip) chip.classList.toggle("on", on);
  playCon.mark((on ? "On: " : "Off: ") + gateName(k).split(" ")[0], "#22c3d6"); playCon.log((on ? "You enabled: " : "You disabled: ") + gateName(k), "you");
  renderFaults();
}
function renderFaults() {
  const host = $("activeFaults");
  if (!active.length) { host.innerHTML = '<p class="info">No faults yet. Pick one above. Its card shows up here with the gates that fix it.</p>'; markGates(); return; }
  host.innerHTML = active.map((k) => {
    const info = faultInfo(k), by = fixedBy(k), fixes = fixesFor(k);
    return `<div class="fcard ${by.length ? "fixed" : ""}" data-k="${k}">
      <div class="fhead"><b>${esc(FAULTS[k])}</b><span class="fstate">${by.length ? "Fixed by " + esc(by.map(gateName).join(", ")) : "Active"}</span><button class="btn fremove" data-k="${k}">Remove</button></div>
      <p>It ${esc(info.does.join(", and it "))}. Hurts: ${esc(info.hurts.join(", "))}.</p>
      <div class="fixes"><span class="flabel">Fixes this:</span>${fixes.map((g) => `<button class="chip fgate ${ptoggled[g] ? "on" : ""}" data-g="${g}" title="${esc(CTL[g][1])}">${esc(gateName(g))}<small>${esc(gateCost(g))}</small></button>`).join("")}</div>
      ${info.limits.length ? `<p class="info">A canary only limits it to 5 percent of traffic. It does not remove it.</p>` : ""}
    </div>`;
  }).join("");
  host.querySelectorAll(".fgate").forEach((b) => (b.onclick = () => setGate(b.dataset.g, !ptoggled[b.dataset.g])));
  host.querySelectorAll(".fremove").forEach((b) => (b.onclick = () => removeFault(b.dataset.k)));
  markGates();
}
// In the full gate list, outline the gates that would fix an active fault.
function markGates() {
  const wanted = new Set(active.flatMap((k) => (fixedBy(k).length ? [] : fixesFor(k))));
  $("toggles").querySelectorAll(".chip").forEach((b) => b.classList.toggle("fixes", wanted.has(b.dataset.k)));
}
function addFault(k) {
  if (!playCon.s) return;
  if (!active.includes(k)) active.push(k);
  playCon.fault(k); renderFaults();
  $("faults").querySelectorAll("button").forEach((b) => b.classList.toggle("on", active.includes(b.dataset.k)));
}
function removeFault(k) {
  active = active.filter((x) => x !== k); clearFault(playCon.s, k); playCon.log("Fault removed: " + FAULTS[k], "ok"); renderFaults();
  $("faults").querySelectorAll("button").forEach((b) => b.classList.toggle("on", active.includes(b.dataset.k)));
}
function enterPlay() {
  ptoggled = {}; active = [];
  for (const id of ["spikeR", "teamR", "trafR"]) $(id).value = 1; syncExtra();
  $("pConsole").appendChild(playCon.el); playCon.baseOn = {};
  buildChips($("toggles"), "ctlInfo2", ptoggled, (k, on) => setGate(k, on));
  $("toggles").querySelectorAll(".chip").forEach((b) => { const k = Object.keys(CTL).find((x) => CTL[x][0] === b.textContent); b.dataset.k = k; b.title = CTL[k][1] + " Cost: " + gateCost(k) + "."; b.onmouseenter = b.onfocus = () => { $("ctlInfo2").textContent = `${CTL[k][0]}: ${CTL[k][1]} Cost: ${gateCost(k)}.`; }; });
  $("faults").querySelectorAll("button").forEach((b) => b.classList.remove("on"));
  playCon.onTick = () => { if (active.length) refreshStates(); };
  playCon.start({ title: "Sandbox delivery dashboard", faults: [], getCtl: () => ({ ...ptoggled, ...extra }) });
  renderFaults();
}
function refreshStates() { $("activeFaults").querySelectorAll(".fcard").forEach((c) => { const by = fixedBy(c.dataset.k); c.classList.toggle("fixed", by.length > 0); c.querySelector(".fstate").textContent = by.length ? "Fixed by " + by.map(gateName).join(", ") : "Active"; }); }
function buildPlay() {
  const groups = {};
  for (const k of Object.keys(FAULTS)) (groups[faultInfo(k).group] ||= []).push(k);
  $("faults").innerHTML = Object.entries(groups).map(([g, ks]) => `<div class="grp">${g}</div><div class="chips">${ks.map((k) => `<button class="chip fault" data-k="${k}">${esc(FAULTS[k])}</button>`).join("")}</div>`).join("");
  $("faults").querySelectorAll("button").forEach((b) => (b.onclick = () => addFault(b.dataset.k)));
  for (const id of ["spikeR", "teamR", "trafR"]) $(id).oninput = syncExtra; syncExtra(); $("resetPlay").onclick = enterPlay;
}

// ---------------------------------------------------------------- tabs
const TABS = [["learn", "tabLearn"], ["quiz", "tabQuiz"], ["play", "tabPlay"]];
function tab(which) {
  learnCon.stop(); playCon.stop(); closeDetail(); if (quizRun) quizRun.stop();
  for (const [id, t] of TABS) { $(id).hidden = id !== which; $(t).classList.toggle("on", id === which); }
  if (which === "play") enterPlay();
  if (which === "quiz") { quizRun = null; $("qBody").hidden = true; renderStats(); }
  window.scrollTo({ top: 0 });
}
for (const [id, t] of TABS) $(t).onclick = () => tab(id);
buildPlay(); renderLearn(); renderStats(); openFromHash();
