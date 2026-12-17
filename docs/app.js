import { createState, step, applyFault, run, CONTROLS, FAULT_TABLE } from "./sim.js?v=2";
import { SCENARIOS, CATEGORIES } from "./scenarios.js?v=2";
import { CTL, GROUPS, FAULTS, ICON } from "./labels.js?v=2";
import { STAGES, runPipeline, options, buildLog, hash, TOOL_NAME } from "./pipeline.js?v=2";

const $ = (id) => document.getElementById(id);
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };

const PAGER = ["📟 4:52 PM on a Friday. The deploy button was right there.", "📟 The pipeline is red and the release train leaves in ten minutes.", "📟 A developer asks in chat: 'did someone change the pipeline?'", "📟 The VP wants to know why the hotfix is still not out.", "📟 Prod is unhappy and the last deploy was 'just a config change'.", "📟 Security just sent a message with the word 'urgent' in it."];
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
    C.timer = setInterval(C.tick, 700);
  };
  C.begin = (label) => { if (C.incident) return; C.incident = true; C.t0 = C.s.t; C.mark("Incident", "#f87171"); C.log("PAGE: " + (label || "Something broke."), "bad"); };
  C.fault = (name) => { if (C.resolved) { C.resolved = false; C.incident = false; C.resolvedAt = null; C.markers = []; } applyFault(C.s, name); C.begin(FAULTS[name]); if (C.incident) C.log("Fault injected: " + (FAULTS[name] || name), "bad"); };
  C.advance = () => {
    const r = step(C.s, C.getCtl());
    // A scenario judges health by its own metric and threshold. The sandbox uses the model's generic flag.
    const h = C.goodFn ? C.goodFn(r) : r.ok;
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
  for (const m of C.markers) {
    const i = m.t - 1 - first; if (i < 0 || i > n - 1) continue; const x = xOf(i, n, w);
    g.strokeStyle = m.color; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h - 16); g.stroke(); g.setLineDash([]);
    g.fillStyle = m.color; g.fillText(m.label, Math.min(x + 3, w - 60), 12);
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
  lines(g, rows, n, w, h, [["#9b7bff", (r) => r.blast / 100], ["#f472b6", (r) => r.trust / 100]]);
  markers(g, C, w, h, first, n);
}
function drawFlow(g, w, h, C) {
  frame(g, w, h); const { rows, first, n } = view(C);
  g.fillStyle = "#6f7c96"; g.fillText("4 h / 20", 2, 14); g.fillText("0", 14, h - 14);
  lines(g, rows, n, w, h, [["#fbbf24", (r) => r.leadTime / 240], ["#5eb4ff", (r) => r.queue / 20]]);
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
const sec = (icon, h, t, open = true) => `<details class="sec" ${open ? "open" : ""}><summary>${icon} ${h}</summary><div class="body"><p>${t}</p></div></details>`;
function levelsTop(sc) {
  const terms = (sc.terms || []).map(([t, d]) => `<li><b>${esc(String(t))}</b> ${esc(String(d))}</li>`).join("");
  const basics = sc.basics ? `<details class="sec lvl" open><summary>🌱 In plain words <span class="lv">Beginner</span></summary><div class="body"><p>${esc(String(sc.basics))}</p>${terms ? `<ul class="terms">${terms}</ul>` : ""}</div></details>` : "";
  const steps = sc.steps && sc.steps.length ? `<details class="sec lvl" open><summary>🪜 Step by step: how it unfolds <span class="lv">All levels</span></summary><div class="body"><ol class="steps">${sc.steps.map((x) => `<li>${esc(String(x))}</li>`).join("")}</ol></div></details>` : "";
  return basics + steps;
}
const levelsBottom = (sc) => (sc.advanced ? `<details class="sec lvl" open><summary>🧠 Going deeper <span class="lv">Advanced</span></summary><div class="body"><p>${esc(String(sc.advanced))}</p></div></details>` : "");
function sectionsHtml(sc) {
  return levelsTop(sc) + sec("👀", "What you see", sc.symptom) + sec("🔬", "Why it happens (the mechanics)", sc.why) + sec("🔎", "How to confirm it", sc.detect) +
    sec("🧯", "Fix now", sc.fixNow) + sec("🏗️", "Fix for good", sc.fixLong) + sec("⚖️", "Trade-offs", sc.tradeoff) +
    levelsBottom(sc) + `<details class="sec" open><summary>🎤 Say it in an interview</summary><div class="body"><p class="say">${sc.talk}</p></div></details>` +
    (sc.sources ? `<p class="src">Sources: ${sc.sources.map((u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace("https://", "")}</a>`).join(", ")}</p>` : "");
}
const factsHtml = (sc) => `<div class="facts"><div class="fact t"><h4>⚡ Trigger</h4><p>${sc.trigger}</p></div><div class="fact r"><h4>🌱 Underlying root cause</h4><p>${sc.rootCause}</p></div><div class="fact l"><h4>🎓 Lesson learned</h4><p>${sc.lesson}</p></div></div>`;
const badges = (sc) => (sc.pipe ? '<span class="badge pipe">Pipeline console</span>' : sc.sim ? '<span class="badge run">Delivery metrics</span>' : '<span class="badge exp">Explained</span>') + (sc.category === "Famous public incidents" ? ' <span class="badge fam">Public incident</span>' : "");

// ---------------------------------------------------------------- Learn
let chosenCat = "All", chosenType = "All", search = "";
const learnCon = createConsole();
function renderLearn() {
  const run_ = SCENARIOS.filter((x) => x.sim).length;
  $("kpis").innerHTML = [[SCENARIOS.length, "scenarios"], [SCENARIOS.filter((x) => x.pipe).length, "pipeline consoles"], [run_, "delivery metrics sims"], [CATEGORIES.length, "topics"]].map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join("");
  $("types").innerHTML = ""; for (const t of ["All", "Pipeline console", "Delivery metrics", "Explained"]) { const b = document.createElement("button"); b.className = "pill" + (t === chosenType ? " on" : ""); b.textContent = t; b.onclick = () => { chosenType = t; renderLearn(); }; $("types").appendChild(b); }
  $("cats").innerHTML = ""; for (const c of ["All topics", ...CATEGORIES]) { const v = c === "All topics" ? "All" : c; const b = document.createElement("button"); b.className = "pill" + (v === chosenCat ? " on" : ""); b.textContent = (ICON[v] ? ICON[v] + " " : "") + c; b.onclick = () => { chosenCat = v; renderLearn(); }; $("cats").appendChild(b); }
  const list = SCENARIOS.filter((x) => (chosenCat === "All" || x.category === chosenCat) && (chosenType === "All" || chosenType === (x.pipe ? "Pipeline console" : x.sim ? "Delivery metrics" : "Explained")) && (!search || (x.title + x.symptom + x.category + x.id).toLowerCase().includes(search)));
  $("grid").innerHTML = ""; if (!list.length) $("grid").innerHTML = '<p class="info">No scenarios match.</p>';
  for (const sc of list) { const d = document.createElement("div"); d.className = "cardx"; d.innerHTML = `<div class="row"><span class="ico">${ICON[sc.category]}</span>${badges(sc)}</div><h3>${sc.title}</h3><p>${sc.symptom}</p>`; d.onclick = () => openDetail(sc); $("grid").appendChild(d); }
}
$("q").oninput = (e) => { search = e.target.value.trim().toLowerCase(); renderLearn(); };
let drawerRun = null;
function closeDetail() { learnCon.stop(); if (drawerRun) drawerRun.stop(); document.body.classList.remove("open"); }
$("veil").onclick = closeDetail;
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
function openDetail(sc) {
  learnCon.stop(); if (drawerRun) drawerRun.stop();
  if (sc.pipe) {
    $("drawer").innerHTML = `<button class="close" id="dClose">Close ✕</button><div class="row">${badges(sc)} <span class="info">${ICON[sc.category]} ${sc.category}</span></div><h2 style="margin:8px 0">${sc.title}</h2><div class="how">Read the failing run, pick the root cause, pick the fix and re-run. The full write-up appears when the pipeline is green, or <a href="#" id="dSkip">show it now</a>.</div><div id="dRun"></div>`;
    $("dClose").onclick = closeDetail; drawerRun = createRun($("dRun"), sc);
    $("dSkip").onclick = (e) => { e.preventDefault(); drawerRun.giveUp(); };
    document.body.classList.add("open"); $("drawer").scrollTop = 0; return;
  } const fixCtl = sc.sim ? sc.sim.fix : {}; let fixOn = false;
  $("drawer").innerHTML = `<button class="close" id="dClose">Close ✕</button><div class="row">${badges(sc)} <span class="info">${ICON[sc.category]} ${sc.category}</span></div><h2 style="margin:8px 0">${sc.title}</h2>${factsHtml(sc)}
    ${sc.sim ? `<div class="how"><b>Try it live.</b> The console below runs the incident. Pick one:<ul><li><b>Replay the failure</b> runs it with no fix so you see it break and the clock and error budget burn.</li><li><b>Replay with the fix already on</b> shows what the fix prevents.</li><li><b>Flip the fix</b> switches it on or off while running, so you see the graphs recover or collapse.</li></ul>
      <button class="btn bad" id="bBreak">▶ Replay the failure</button> <button class="btn good" id="bFixed">▶ Replay with the fix on</button> <button class="btn" id="bFix">⇄ Flip the fix</button> <button class="btn" id="bStop">■ Stop</button>
      <div class="info">Failure: ${sc.sim.breakLabel}. Fix: ${sc.sim.fixLabel}. Want to find the fix yourself? Try the Fix-it quiz.</div></div><div id="dCon"></div>` : '<div class="how">This scenario is a deep-dive write-up. No simulation, but the concepts are the same ones the runnable scenarios use.</div>'}
    ${sectionsHtml(sc)}`;
  $("dClose").onclick = closeDetail;
  if (sc.sim) {
    const baseOn = {}; for (const [k, v] of Object.entries(sc.sim.ctl || {})) if (v === true) baseOn[k] = true;
    const go = (withFix) => { fixOn = withFix; $("bFix").classList.toggle("on", fixOn); learnCon.baseOn = baseOn; $("dCon").appendChild(learnCon.el);
      learnCon.start({ title: sc.title + (withFix ? " (fix on from the start)" : " (no fix)"), cfg: sc.sim.cfg, faults: sc.sim.faults, incident: true, breakLabel: sc.sim.breakLabel, good: sc.sim.good, metric: sc.sim.metric, getCtl: () => ({ ...(sc.sim.ctl || {}), ...(fixOn ? fixCtl : {}) }) });
      if (withFix) { learnCon.mark("Fix on", "#5eb4ff"); learnCon.log("Fix enabled from the start: " + sc.sim.fixLabel, "you"); } };
    $("bBreak").onclick = () => go(false); $("bFixed").onclick = () => go(true);
    $("bFix").onclick = () => { if (!learnCon.s) return; fixOn = !fixOn; $("bFix").classList.toggle("on", fixOn); learnCon.mark(fixOn ? "Fix on" : "Fix off", "#5eb4ff"); learnCon.log((fixOn ? "You enabled: " : "You disabled: ") + sc.sim.fixLabel, "you"); };
    $("bStop").onclick = () => learnCon.stop();
  }
  document.body.classList.add("open"); $("drawer").scrollTop = 0;
}

// ---------------------------------------------------------------- Pipeline console
// A failing CI run you read, diagnose and fix. Used by the Pipeline tab, the quiz and Learn.
const ST_ICON = { passed: "✓", failed: "✕", cancelled: "⊘", skipped: "↷", waiting: "⏸", queued: "•", running: "◌" };
const fmtSec = (s) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`);
function createRun(host, sc, opts = {}) {
  const p = sc.pipe, log = buildLog(sc), diag = options(sc, "diag"), fix = options(sc, "fix");
  const R = { hints: 0, wrongDiag: 0, wrongFix: 0, diagOk: false, done: false, t0: Date.now(), timer: null, onEnd: opts.onEnd };
  const runNo = 4000 + (hash(sc.id) % 5000), wf = { gha: "ci.yml", jenkins: "Jenkinsfile", gitlab: ".gitlab-ci.yml" }[p.tool];
  host.innerHTML = `<div class="run">
    <div class="runhead"><span class="tool ${p.tool}">${TOOL_NAME[p.tool]}</span><b>${esc(wf)}</b><span class="info">Run #${runNo} · main · ${esc(sc.title)}</span>
      <span class="rstat failed">${(p.status || "failed").toUpperCase()}</span><span class="rclock">0:00</span></div>
    <div class="stages"></div>
    <div class="logbox"><div class="loghead">▾ ${esc(STAGES.find((s) => s[0] === p.stage)[1])} <span class="info">${esc(p.cmd)}</span></div><div class="loglines"></div></div>
    <div class="hintrow"><button class="btn hbtn">💡 Hint (-10)</button> <span class="info hinttext"></span></div>
    <div class="step s1"><h4>1. What is the root cause?</h4><div class="opts dopts"></div></div>
    <div class="step s2 locked"><h4>2. Pick the fix</h4><div class="opts fopts"></div><button class="btn pri rerun" disabled>↻ Re-run pipeline</button></div>
    <div class="score runscore"></div><div class="reveal"></div></div>`;
  const q = (c) => host.querySelector(c);
  const drawStages = (states) => { q(".stages").innerHTML = states.map((s) => `<div class="stage ${s.status}"><i>${ST_ICON[s.status]}</i><span>${s.name}</span><small>${s.status === "skipped" || s.status === "queued" || s.status === "waiting" ? s.status : fmtSec(s.sec)}</small></div>`).join('<span class="arrow">›</span>'); };
  drawStages(runPipeline(sc, false));
  q(".loglines").innerHTML = log.map((l) => `<div class="ll ${l.kind}" data-n="${l.n}"><span class="ln">${l.n}</span><span class="ts">${l.ts}</span><span class="tx">${esc(l.text)}</span></div>`).join("");
  const elapsed = () => Math.round((Date.now() - R.t0) / 1000);
  const tick = () => { const e = elapsed(), left = opts.limit ? opts.limit - e : null; q(".rclock").textContent = left !== null ? `⏳ ${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, "0")}` : `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`; if (left !== null && left <= 0 && !R.done) finish(false, "Time is up."); };
  R.timer = setInterval(tick, 500); tick();
  R.stop = () => clearInterval(R.timer);
  const score = () => Math.max(0, 100 - R.hints * 10 - R.wrongDiag * 10 - R.wrongFix * 15 - (opts.limit ? Math.max(0, Math.round((elapsed() - 60) / 6)) : 0));
  const renderScore = (final) => { q(".runscore").innerHTML = [[final ?? score(), final !== undefined ? "final score" : "score if you fix it now"], [R.hints, "hints"], [R.wrongDiag, "wrong diagnoses"], [R.wrongFix, "wrong fixes"]].map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join(""); };
  renderScore();
  const errs = [...host.querySelectorAll(".ll.err,.ll.warn")];
  q(".hbtn").onclick = () => {
    if (R.done || R.hints >= 3) return; R.hints++;
    if (R.hints === 1) { errs[0].classList.add("hl"); errs[0].scrollIntoView({ block: "nearest" }); q(".hinttext").textContent = `Look at line ${errs[0].dataset.n}.`; }
    if (R.hints === 2) { errs.forEach((e) => e.classList.add("hl")); q(".hinttext").textContent = `The key lines are ${errs.map((e) => e.dataset.n).slice(0, 6).join(", ")}. Read them together.`; }
    if (R.hints === 3) { q(".hinttext").textContent = "Root cause: " + diag.find((o) => o.ok).text; q(".hbtn").disabled = true; }
    renderScore();
  };
  const optList = (el, list, onPick) => {
    el.innerHTML = list.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.text)}<span class="why"></span></button>`).join("");
    el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => onPick(list[+b.dataset.i], b)));
  };
  optList(q(".dopts"), diag, (o, b) => {
    if (R.done || R.diagOk) return;
    b.querySelector(".why").textContent = o.why; b.classList.add(o.ok ? "right" : "wrong");
    if (!o.ok) { R.wrongDiag++; renderScore(); return; }
    R.diagOk = true; q(".s2").classList.remove("locked");
  });
  let chosen = null;
  optList(q(".fopts"), fix, (o, b) => {
    if (R.done || !R.diagOk) return; chosen = o;
    q(".fopts").querySelectorAll(".opt").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); q(".rerun").disabled = false;
  });
  q(".rerun").onclick = () => {
    if (!chosen || R.done) return; q(".rerun").disabled = true;
    const target = runPipeline(sc, chosen.ok), shown = target.map((s) => ({ ...s, status: "queued" }));
    let i = 0; drawStages(shown); q(".rstat").className = "rstat running"; q(".rstat").textContent = "RUNNING";
    const stepper = setInterval(() => {
      if (i > 0) shown[i - 1] = target[i - 1];
      if (i < shown.length && (i === 0 || target[i - 1].status === "passed")) { shown[i] = { ...target[i], status: "running" }; drawStages(shown); i++; return; }
      clearInterval(stepper); for (let k = 0; k < shown.length; k++) shown[k] = target[k]; drawStages(shown);
      const btn = [...q(".fopts").querySelectorAll(".opt")].find((x) => x.classList.contains("sel"));
      btn.querySelector(".why").textContent = chosen.why;
      if (chosen.ok) { btn.classList.add("right"); finish(true); }
      else { btn.classList.add("wrong"); R.wrongFix++; renderScore(); q(".rstat").className = "rstat failed"; q(".rstat").textContent = "FAILED AGAIN"; q(".rerun").disabled = false; }
    }, opts.fast ? 0 : 220);
  };
  function finish(green, why) {
    R.done = true; R.stop(); const t = elapsed(), final = green ? score() : 0;
    q(".rstat").className = "rstat " + (green ? "passed" : "failed"); q(".rstat").textContent = green ? "PASSED" : "FAILED";
    renderScore(final);
    q(".reveal").innerHTML = (green ? `<div class="win"><h2>🟢 Green in ${fmtSec(t)}</h2><p>Score <b>${final}</b>. ${R.hints} hints, ${R.wrongDiag} wrong diagnoses, ${R.wrongFix} wrong fixes.</p></div>` : `<div class="pager"><h2>⏰ ${why || "Still red."}</h2><p>The root cause: <b>${esc(diag.find((o) => o.ok).text)}</b>. The fix: <b>${esc(fix.find((o) => o.ok).text)}</b>.</p></div>`) + factsHtml(sc) + sectionsHtml(sc);
    if (R.onEnd) R.onEnd(green, final, t);
  }
  R.giveUp = () => { if (!R.done) finish(false, "You gave up. Here is the answer."); };
  return R;
}

let pipeCat = "All", pipeSearch = "", pipeRun = null;
const PIPES = SCENARIOS.filter((s) => s.pipe);
function renderPipePicker() {
  $("pcats").innerHTML = ""; for (const c of ["All", ...CATEGORIES.filter((c) => PIPES.some((s) => s.category === c))]) { const b = document.createElement("button"); b.className = "pill" + (c === pipeCat ? " on" : ""); b.textContent = (ICON[c] ? ICON[c] + " " : "") + (c === "All" ? "All topics" : c); b.onclick = () => { pipeCat = c; renderPipePicker(); }; $("pcats").appendChild(b); }
  const list = PIPES.filter((s) => (pipeCat === "All" || s.category === pipeCat) && (!pipeSearch || (s.title + s.id + s.pipe.cmd).toLowerCase().includes(pipeSearch)));
  $("plist").innerHTML = list.map((s) => `<button class="prow" data-id="${s.id}"><span class="dot ${s.pipe.status || "failed"}"></span>${esc(s.title)}<small>${TOOL_NAME[s.pipe.tool]} · ${STAGES.find((x) => x[0] === s.pipe.stage)[1]}</small></button>`).join("") || '<p class="info">No pipelines match.</p>';
  $("plist").querySelectorAll(".prow").forEach((b) => (b.onclick = () => loadPipe(SCENARIOS.find((s) => s.id === b.dataset.id))));
}
function loadPipe(sc) { if (pipeRun) pipeRun.stop(); pipeRun = createRun($("pRun"), sc); $("pRun").scrollIntoView({ behavior: "smooth", block: "start" }); }
$("pq").oninput = (e) => { pipeSearch = e.target.value.trim().toLowerCase(); renderPipePicker(); };
$("pRandom").onclick = () => loadPipe(PIPES[Math.floor(Math.random() * PIPES.length)]);

// ---------------------------------------------------------------- Quiz: a red pipeline, 3 minutes
let quizRun = null, quizSc = null;
const renderStats = () => { $("qStats").textContent = ST.played ? ` Fixed ${ST.solved || 0} of ${ST.played}. Best streak ${ST.best || 0}. Points ${ST.points || 0}.` : ""; };
function newQuiz() {
  if (quizRun) quizRun.stop();
  const pool = PIPES.filter((s) => s !== quizSc); quizSc = pool[Math.floor(Math.random() * pool.length)];
  $("qBody").hidden = false; $("qPager").innerHTML = `<b>${PAGER[Math.floor(Math.random() * PAGER.length)]}</b><p style="margin:.5em 0 0">${esc(quizSc.symptom)}</p>`;
  quizRun = createRun($("qRun"), quizSc, { limit: 180, onEnd: (green, pts) => { ST.played = (ST.played || 0) + 1; if (green) { ST.solved = (ST.solved || 0) + 1; ST.streak = (ST.streak || 0) + 1; ST.best = Math.max(ST.best || 0, ST.streak); ST.points = (ST.points || 0) + pts; } else ST.streak = 0; saveST(); renderStats(); } });
  $("qBody").scrollIntoView({ behavior: "smooth" });
}
$("qStart").onclick = newQuiz; $("qNext").onclick = newQuiz; $("qGive").onclick = () => quizRun && quizRun.giveUp();

// ---------------------------------------------------------------- Sandbox
const playCon = createConsole(); playCon.autoResolve = true;
const extra = {}; let ptoggled = {};
function syncExtra() { extra.spike = +$("spikeR").value; extra.team = +$("teamR").value; extra.traffic = +$("trafR").value; $("spikeV").textContent = extra.spike; $("teamV").textContent = extra.team; $("trafV").textContent = extra.traffic; if (playCon.s && (extra.spike > 2 || extra.team > 2)) playCon.begin("Change volume is up"); }
function enterPlay() {
  ptoggled = {}; $("pConsole").appendChild(playCon.el); playCon.baseOn = {};
  buildChips($("toggles"), "ctlInfo2", ptoggled, (k, on) => { playCon.mark((on ? "On: " : "Off: ") + CTL[k][0].split(" ")[0], "#5eb4ff"); playCon.log((on ? "You enabled: " : "You disabled: ") + CTL[k][0], "you"); });
  playCon.start({ title: "Sandbox delivery dashboard", faults: [], getCtl: () => ({ ...ptoggled, ...extra }) });
}
function buildPlay() {
  $("faults").innerHTML = ""; for (const [k, v] of Object.entries(FAULTS)) { const b = document.createElement("button"); b.className = "btn bad"; b.textContent = v; b.onclick = () => { if (playCon.s) playCon.fault(k); }; $("faults").appendChild(b); }
  for (const id of ["spikeR", "teamR", "trafR"]) $(id).oninput = syncExtra; syncExtra(); $("resetPlay").onclick = enterPlay;
}

// ---------------------------------------------------------------- tabs
const TABS = [["pipe", "tabPipe"], ["learn", "tabLearn"], ["quiz", "tabQuiz"], ["play", "tabPlay"]];
function tab(which) {
  learnCon.stop(); playCon.stop(); closeDetail(); if (quizRun) quizRun.stop();
  for (const [id, t] of TABS) { $(id).hidden = id !== which; $(t).classList.toggle("on", id === which); }
  if (which === "play") enterPlay();
  if (which === "quiz") { $("qBody").hidden = true; renderStats(); }
  window.scrollTo({ top: 0 });
}
for (const [id, t] of TABS) $(t).onclick = () => tab(id);
buildPlay(); renderLearn(); renderStats(); renderPipePicker(); loadPipeInitial();
function loadPipeInitial() { if (pipeRun) pipeRun.stop(); pipeRun = createRun($("pRun"), PIPES[0]); }
