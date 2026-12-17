import { createState, step, applyFault, run, CONTROLS, FAULT_TABLE } from "./sim.js?v=1";
import { SCENARIOS, CATEGORIES } from "./scenarios.js?v=1";
import { CTL, GROUPS, FAULTS, ICON } from "./labels.js?v=1";

const $ = (id) => document.getElementById(id);
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };

const ALT = {};
const PAGER = ["📟 4:52 PM on a Friday. The deploy button was right there.", "📟 The pipeline is red and the release train leaves in ten minutes.", "📟 A developer asks in chat: 'did someone change the pipeline?'", "📟 The VP wants to know why the hotfix is still not out.", "📟 Prod is unhappy and the last deploy was 'just a config change'.", "📟 Security just sent a message with the word 'urgent' in it."];
const WIN = ["🎉 Pipeline green, prod green. Ship it.", "🧯 Fire out. Blameless review tomorrow.", "🏆 Change failure rate goes down. Legend.", "😎 The error budget lives to fight another deploy.", "🚀 Fixed. The release train leaves on time."];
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
const badges = (sc) => (sc.sim ? '<span class="badge run">Runnable</span>' : '<span class="badge exp">Explained</span>') + (sc.category === "Famous public incidents" ? ' <span class="badge fam">Public incident</span>' : "");

// ---------------------------------------------------------------- Learn
let chosenCat = "All", chosenType = "All", search = "";
const learnCon = createConsole();
function renderLearn() {
  const run_ = SCENARIOS.filter((x) => x.sim).length;
  $("kpis").innerHTML = [[SCENARIOS.length, "scenarios"], [run_, "runnable"], [SCENARIOS.length - run_, "explained"], [CATEGORIES.length, "topics"]].map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join("");
  $("types").innerHTML = ""; for (const t of ["All", "Runnable", "Explained"]) { const b = document.createElement("button"); b.className = "pill" + (t === chosenType ? " on" : ""); b.textContent = t; b.onclick = () => { chosenType = t; renderLearn(); }; $("types").appendChild(b); }
  $("cats").innerHTML = ""; for (const c of ["All topics", ...CATEGORIES]) { const v = c === "All topics" ? "All" : c; const b = document.createElement("button"); b.className = "pill" + (v === chosenCat ? " on" : ""); b.textContent = (ICON[v] ? ICON[v] + " " : "") + c; b.onclick = () => { chosenCat = v; renderLearn(); }; $("cats").appendChild(b); }
  const list = SCENARIOS.filter((x) => (chosenCat === "All" || x.category === chosenCat) && (chosenType === "All" || (chosenType === "Runnable") === !!x.sim) && (!search || (x.title + x.symptom + x.category + x.id).toLowerCase().includes(search)));
  $("grid").innerHTML = ""; if (!list.length) $("grid").innerHTML = '<p class="info">No scenarios match.</p>';
  for (const sc of list) { const d = document.createElement("div"); d.className = "cardx"; d.innerHTML = `<div class="row"><span class="ico">${ICON[sc.category]}</span>${badges(sc)}</div><h3>${sc.title}</h3><p>${sc.symptom}</p>`; d.onclick = () => openDetail(sc); $("grid").appendChild(d); }
}
$("q").oninput = (e) => { search = e.target.value.trim().toLowerCase(); renderLearn(); };
function closeDetail() { learnCon.stop(); document.body.classList.remove("open"); }
$("veil").onclick = closeDetail;
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
function openDetail(sc) {
  learnCon.stop(); const fixCtl = sc.sim ? sc.sim.fix : {}; let fixOn = false;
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

// ---------------------------------------------------------------- Quiz
const quizCon = createConsole(); quizCon.autoResolve = false;
let quiz = null, toggled = {};
const renderStats = () => { $("qStats").textContent = ST.played ? ` Solved ${ST.solved || 0} of ${ST.played}. Best streak ${ST.best || 0}. Points ${ST.points || 0}.` : ""; };
const accepted = () => { const sc = quiz.sc, ks = new Set([...Object.keys(sc.sim.fix), ...(ALT[sc.id] || [])]); for (const f of sc.sim.faults || []) for (const k of FAULT_TABLE[f].fix) ks.add(k); return [...ks]; };
function scoreNow() { const mins = quizCon.minutes(); const tp = Math.max(0, Math.min(25, Math.round((mins - 100) * 0.5))); return Math.max(10, 100 - quiz.hintCost - quiz.wrong.size * 5 - tp); }
function renderScore() { const mins = quiz.solved ? quiz.mttr : quizCon.minutes(); $("qScore").innerHTML = [[quiz.solved ? quiz.final : scoreNow(), quiz.solved ? "final score" : "score if you win now"], [quiz.hints, "hints used"], [quiz.wrong.size, "wrong switches"], [mins + " min", quiz.solved ? "time to restore" : "incident time (points drop after 100 min)"]].map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join(""); }
function newIncident() {
  const pool = SCENARIOS.filter((x) => x.sim && x.id !== (quiz && quiz.sc.id)); const sc = pool[Math.floor(Math.random() * pool.length)];
  quiz = { sc, hints: 0, hintCost: 0, wrong: new Set(), solved: false, gaveUp: false };
  toggled = {}; $("qBody").hidden = false; $("qWin").innerHTML = ""; $("qHint").hidden = true; $("qToast").textContent = ""; $("qConsole").appendChild(quizCon.el);
  $("qPager").innerHTML = `<b>${PAGER[Math.floor(Math.random() * PAGER.length)]}</b><p style="margin:.5em 0 0">${sc.symptom}</p>`;
  const locked = {}; for (const [k, v] of Object.entries(sc.sim.ctl || {})) if (v === true) locked[k] = true; quizCon.baseOn = locked;
  buildChips($("qChips"), "ctlInfo", toggled, (k, on) => {
    quizCon.mark((on ? "On: " : "Off: ") + CTL[k][0].split(" ")[0], "#5eb4ff"); quizCon.log((on ? "You enabled: " : "You disabled: ") + CTL[k][0], "you");
    if (on && !accepted().includes(k) && !quiz.solved) { $("qToast").textContent = CTL[k][2] + " (Tap it again to switch it off. Wrong switches cost points and some slow delivery down.)"; quiz.wrong.add(k); }
    else if (on && !quiz.solved) $("qToast").textContent = "Good instinct. Watch the dashboard for a few seconds."; else $("qToast").textContent = "";
    renderScore();
  }, locked);
  for (const id of ["qH1", "qH2", "qH3"]) $(id).disabled = false;
  quizCon.onTick = quizCheck;
  quizCon.start({ title: "Live delivery dashboard", cfg: sc.sim.cfg, faults: sc.sim.faults, incident: true, breakLabel: sc.sim.breakLabel, good: sc.sim.good, metric: sc.sim.metric, getCtl: () => ({ ...(sc.sim.ctl || {}), ...toggled }) });
  renderScore(); $("qBody").scrollIntoView({ behavior: "smooth" });
}
function quizCheck() {
  if (!quiz || quiz.solved || quiz.gaveUp) return; renderScore();
  const s = quizCon.s, sc = quiz.sc, good = sc.sim.good, key = sc.sim.metric || "success", last = s.history.slice(-3);
  const val = last.reduce((a, x) => a + x[key], 0) / 3;
  if (cmp[good[0]](val, good[1]) && accepted().some((k) => toggled[k]) && quizCon.okStreak >= 3) win();
}
function win() {
  quiz.solved = true; quiz.mttr = quizCon.minutes(); quiz.final = scoreNow(); quizCon.log("Fix confirmed. Letting the system settle.", "ok"); quizCon.settle(); quizCon.resolve(); quizCon.stop();
  ST.played = (ST.played || 0) + 1; ST.solved = (ST.solved || 0) + 1; ST.streak = (ST.streak || 0) + 1; ST.best = Math.max(ST.best || 0, ST.streak); ST.points = (ST.points || 0) + quiz.final; saveST(); renderStats(); renderScore();
  reveal(`<div class="win"><h2>${WIN[Math.floor(Math.random() * WIN.length)]}</h2><p><b>${quiz.sc.title}</b>. Restored in <b>${quiz.mttr} min</b>, ${quiz.hints} hints, ${quiz.wrong.size} wrong switches. You scored <b>${quiz.final}</b>. Streak ${ST.streak}.</p></div>`);
}
function reveal(head) { $("qWin").innerHTML = head + `<div class="console"><div class="info">The fix: ${quiz.sc.sim.fixLabel}</div>${factsHtml(quiz.sc)}${sectionsHtml(quiz.sc)}</div>`; $("qWin").scrollIntoView({ behavior: "smooth" }); }
function hint(n) {
  if (!quiz || quiz.solved) return; const sc = quiz.sc, first = (t) => t.split(". ")[0] + ".";
  const text = n === 1 ? `Clue: this is a <b>${sc.category.toLowerCase()}</b> problem. Where to look: ${first(sc.detect)}` : n === 2 ? `What is going on: ${first(sc.why)}` : `The fix is: <b>${sc.sim.fixLabel}</b>. Flip the matching switch.`;
  quiz.hints++; quiz.hintCost += [0, 10, 15, 25][n]; renderScore(); $("qHint").hidden = false; $("qHint").innerHTML = text; $(`qH${n}`).disabled = true;
}
function giveUp() {
  if (!quiz || quiz.solved || quiz.gaveUp) return; quiz.gaveUp = true; ST.played = (ST.played || 0) + 1; ST.streak = 0; saveST(); renderStats();
  reveal(`<div class="pager"><h2>🏳️ You gave up. It happens to the best of us.</h2><p>The fix was: <b>${quiz.sc.sim.fixLabel}</b>. Flip it on above to watch the recovery, then read why below.</p></div>`);
}
$("qStart").onclick = newIncident; $("qNext").onclick = newIncident; $("qH1").onclick = () => hint(1); $("qH2").onclick = () => hint(2); $("qH3").onclick = () => hint(3); $("qGive").onclick = giveUp;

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
function tab(which) {
  learnCon.stop(); quizCon.stop(); playCon.stop(); closeDetail();
  for (const [id, t] of [["learn", "tabLearn"], ["quiz", "tabQuiz"], ["play", "tabPlay"]]) { $(id).hidden = id !== which; $(t).classList.toggle("on", id === which); }
  if (which === "play") enterPlay();
  if (which === "quiz") { quiz = null; $("qBody").hidden = true; renderStats(); }
  window.scrollTo({ top: 0 });
}
$("tabLearn").onclick = () => tab("learn"); $("tabQuiz").onclick = () => tab("quiz"); $("tabPlay").onclick = () => tab("play");
buildPlay(); renderLearn(); renderStats();

