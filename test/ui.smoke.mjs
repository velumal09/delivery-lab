// Browser smoke test for the whole site.
// Run with: npm run test:ui
// Needs Google Chrome installed (playwright-core drives the system Chrome, nothing is downloaded).
// Set CHROME_CHANNEL=chromium to use a Playwright-managed Chromium instead.
//
// What it does:
//   - every Pipeline console entry: wrong cause, right cause, wrong fix, re-run, right fix, re-run,
//     checking that each piece of feedback lands under its own group and the stages end green
//   - every delivery-metrics entry and every explained entry is opened once
//   - search, filters, empty results, Start here, deep links on reload, Escape, focus trap, scroll lock
//   - quiz start, give up, next, win, and that no state leaks between runs
//   - timers stop when the drawer closes, double clicks start only one re-run
//   - sandbox: every fault shows a card with its fix gates, and turning one on recovers the dashboard
//   - quiz: 12 rounds with no repeats, keyboard play, hint and wrong-pick costs, totals, time-up, leaving mid-round
//   - Learn: rendered text of all entries (no undefined, raw markup, empty sections or duplicate sentences)
//   - first load size and long main-thread tasks
//   - text contrast of chips, buttons and log text, and horizontal overflow at four widths
//   - no console errors anywhere
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = fileURLToPath(new URL("../docs/", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/, "") || "index.html";
  try { const body = await readFile(join(root, path)); res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end("not found"); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}/`;

let passed = 0, failed = 0;
const fails = [];
const check = (cond, msg) => { if (cond) passed++; else { failed++; fails.push(msg); } };

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.addInitScript(() => { window.__dlFast = true; });
await page.goto(base);
await page.waitForSelector("#grid .cardx");

const cat = await page.evaluate(async () => {
  const { SCENARIOS } = await import("./scenarios.js?v=9");
  return SCENARIOS.map((s) => ({ id: s.id, kind: s.pipe ? "pipe" : s.sim ? "sim" : "exp", diag: s.pipe && s.pipe.diag.map((o) => o[0]), fix: s.pipe && s.pipe.fix.map((o) => o[0]) }));
});
const open = async (id) => { await page.evaluate((h) => { location.hash = h; }, "#" + id); await page.waitForFunction((h) => document.body.classList.contains("open") && location.hash === h, "#" + id); };
const close = async () => { await page.keyboard.press("Escape"); await page.waitForFunction(() => !document.body.classList.contains("open")); };
const waitIdle = () => page.waitForFunction(() => { const s = document.querySelector("#dCon .status"); return s && s.textContent !== "RUNNING"; });
// geometry helper: element a is fully above element b
const above = (a, b) => page.evaluate(([a, b]) => document.querySelector(a).getBoundingClientRect().bottom <= document.querySelector(b).getBoundingClientRect().top + 1, [a, b]);

// ------------------------------------------------ icons, type colours and the hero title
{
  const r = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#grid .cardx")];
    return {
      cards: cards.length,
      withIcon: cards.filter((c) => { const svg = c.querySelector(".row svg.ico"); return svg && svg.getAttribute("aria-hidden") === "true" && svg.querySelector("path,circle,rect"); }).length,
      tinted: cards.filter((c) => { const svg = c.querySelector("svg.ico"); const col = svg && getComputedStyle(svg).color; return col && col !== getComputedStyle(c.querySelector("h3")).color; }).length,
      pipeColor: getComputedStyle(document.querySelector("#grid .cardx.k-pipe .badge.pipe")).color,
      glow: !!document.querySelector(".hero h1 .glow") && document.querySelector(".hero h1").textContent.startsWith("Learn DevOps by fixing"),
    };
  });
  check(r.cards === cat.length && r.withIcon === r.cards, `every card has an icon (${r.withIcon} of ${r.cards})`);
  check(r.tinted === r.cards, `every card icon is tinted with its type colour (${r.tinted} of ${r.cards})`);
  check(r.pipeColor === "rgb(163, 230, 53)", `Pipeline console badge is lime (${r.pipeColor})`);
  check(r.glow, "hero title keeps its text with Learn DevOps highlighted");
}

// ------------------------------------------------ every pipeline console entry
for (const s of cat.filter((x) => x.kind === "pipe")) {
  await open(s.id);
  const d = "#dCtl .dchips .chip", f = "#dCtl .fchips .chip";
  const st0 = await page.evaluate(() => ({
    fixDisabled: [...document.querySelectorAll("#dCtl .fchips .chip")].every((x) => x.disabled),
    lockMsg: !!document.querySelector("#dCtl .lockmsg"),
    rerunDisabled: document.querySelector("#dCtl .rerun").disabled,
    why: document.querySelector("#dCtl .rerunwhy").textContent,
    leftover: document.querySelectorAll("#dCtl .chip.on,#dCtl .chip.wrong,#dCtl .chip.right").length + document.querySelector("#dCtl .dfb").textContent.length + document.querySelector("#dCtl .ffb").textContent.length,
  }));
  check(st0.fixDisabled && st0.lockMsg, `${s.id}: fix group should start locked with a message`);
  check(st0.rerunDisabled && /fix/i.test(st0.why), `${s.id}: re-run should start disabled with a reason`);
  check(st0.leftover === 0, `${s.id}: state leaked from a previous entry`);
  const wrongCause = s.diag.find((t, i) => i > 0), rightCause = s.diag[0], wrongFix = s.fix[1], rightFix = s.fix[0];
  await page.locator(d, { hasText: wrongCause }).first().click();
  check(await page.evaluate(() => document.querySelector("#dCtl .dfb").classList.contains("bad")), `${s.id}: wrong cause feedback`);
  check(await above("#dCtl .dchips", "#dCtl .dfb") && await above("#dCtl .dfb", "#dCtl .fchips"), `${s.id}: cause feedback should sit under the cause chips`);
  check(await page.evaluate(() => [...document.querySelectorAll("#dCtl .fchips .chip")].every((x) => !x.disabled)), `${s.id}: fixes should unlock after any cause`);
  await page.locator(d, { hasText: rightCause }).first().click();
  check(await page.evaluate(() => document.querySelector("#dCtl .dfb").classList.contains("ok")), `${s.id}: right cause feedback`);
  await page.locator(f, { hasText: wrongFix }).first().click();
  check(await page.evaluate(() => !document.querySelector("#dCtl .rerun").disabled), `${s.id}: re-run enabled after picking a fix`);
  check(await above("#dCtl .fchips", "#dCtl .ffb"), `${s.id}: fix feedback should sit under the fix chips`);
  await page.locator("#dCtl .rerun").dblclick();
  await waitIdle();
  const afterWrong = await page.evaluate(() => ({
    status: document.querySelector("#dCon .status").textContent,
    fb: document.querySelector("#dCtl .ffb").className,
    starts: [...document.querySelectorAll("#dCon .log div")].filter((x) => /Re-run started/.test(x.textContent)).length,
    green: [...document.querySelectorAll("#dCon .stage")].every((x) => x.classList.contains("passed")),
  }));
  check(afterWrong.status === "FAILED AGAIN" && /bad/.test(afterWrong.fb) && !afterWrong.green, `${s.id}: wrong fix should stay red (${afterWrong.status})`);
  check(afterWrong.starts === 1, `${s.id}: double click started ${afterWrong.starts} re-runs`);
  await page.locator(f, { hasText: rightFix }).first().click();
  await page.locator("#dCtl .rerun").click();
  await waitIdle();
  const done = await page.evaluate(() => ({
    status: document.querySelector("#dCon .status").textContent,
    green: [...document.querySelectorAll("#dCon .stage")].every((x) => x.classList.contains("passed")),
    fb: document.querySelector("#dCtl .ffb").className,
    win: !!document.querySelector("#dWin .win"),
  }));
  check(done.status === "GREEN" && done.green && /ok/.test(done.fb) && done.win, `${s.id}: right fix should turn every stage green`);
  await close();
}

// ------------------------------------------------ delivery-metrics and explained entries
for (const s of cat.filter((x) => x.kind === "sim")) {
  await open(s.id);
  await page.click("#bBreak");
  await page.waitForTimeout(150);
  check(await page.evaluate(() => /INCIDENT|MITIGATING|RESOLVED/.test(document.querySelector("#dCon .status").textContent)), `${s.id}: sim console should show an incident`);
  await close();
}
for (const s of cat.filter((x) => x.kind === "exp")) {
  await open(s.id);
  const n = await page.evaluate(() => ({ secs: document.querySelectorAll("#drawer details.sec").length, issue: !!document.querySelector('#drawer a[href*="issues/new"]') }));
  check(n.secs >= 8 && n.issue, `${s.id}: explained entry should have its write-up and an issue link`);
  check(await page.evaluate(() => !!document.querySelector("#drawer .dcat svg.ico[aria-hidden=true]")), `${s.id}: drawer header shows the category icon`);
  await close();
}

// ------------------------------------------------ drawer behaviour
await open("npm-eresolve");
check(await page.evaluate(() => getComputedStyle(document.body).overflow === "hidden"), "scroll lock behind the drawer");
for (let i = 0; i < 60; i++) await page.keyboard.press("Tab");
check(await page.evaluate(() => document.getElementById("drawer").contains(document.activeElement)), "focus stays inside the drawer");
const clk1 = await page.evaluate(() => { window.__clk = document.querySelector("#dCon .clk"); return window.__clk.textContent; });
await close();
await page.waitForTimeout(1300);
check(await page.evaluate((t) => window.__clk.textContent === t, clk1), "drawer timer stops when the drawer closes");
check(await page.evaluate(() => location.hash === ""), "closing clears the deep link");

// deep link on a fresh load
await page.goto(base + "#tf-cycle");
await page.waitForFunction(() => document.body.classList.contains("open"));
check(await page.evaluate(() => document.querySelector("#drawer h2").textContent.includes("cycle")), "deep link opens on reload");
await close();
await page.goto(base + "#no-such-entry");
await page.waitForTimeout(200);
check(await page.evaluate(() => !document.body.classList.contains("open")), "unknown deep link is ignored");

// ------------------------------------------------ search, filters, Start here
check(await page.evaluate(() => document.querySelectorAll("#startList li").length === 6), "Start here lists six entries");
await page.fill("#q", "zzzz-nothing");
check(await page.evaluate(() => /No scenarios match/.test(document.getElementById("grid").textContent) && document.getElementById("start").hidden), "empty search shows a message and hides Start here");
await page.fill("#q", "ERESOLVE");
check(await page.evaluate(() => document.querySelectorAll("#grid .cardx").length >= 1), "search by error text finds entries");
await page.fill("#q", "");
await page.click("#types .pill:nth-child(2)");
check(await page.evaluate(() => [...document.querySelectorAll("#grid .badge")].every((b) => /pipe|fam/.test(b.className))), "Pipeline console filter shows only pipeline entries");
await page.click("#types .pill:nth-child(1)");
await page.locator("#cats .pill", { hasText: "Docker and images" }).click();
check(await page.evaluate(() => document.querySelectorAll("#grid .cardx").length > 5 && document.getElementById("start").hidden), "topic filter narrows the grid");
await page.locator("#cats .pill", { hasText: "All topics" }).click();
await page.locator("#startList a").first().click();
await page.waitForFunction(() => document.body.classList.contains("open"));
check(true, "Start here link opens an entry");
await close();

// ------------------------------------------------ quiz
await page.click("#tabQuiz");
await page.click("#qStart");
await page.waitForSelector("#qCon .clk");
const t1 = await page.textContent("#qCon .clk");
await page.waitForTimeout(1200);
check((await page.textContent("#qCon .clk")) !== t1, "quiz clock counts down");
await page.click("#qGive");
check(await page.evaluate(() => !!document.querySelector("#qWin .pager") && [...document.querySelectorAll("#qCtl .chip")].every((x) => x.disabled)), "give up reveals the answer and locks the choices");
await page.click("#qNext");
check(await page.evaluate(() => !document.querySelector("#qWin").textContent && !document.querySelector("#qCtl .chip.wrong,#qCtl .chip.right,#qCtl .chip.on")), "next starts clean with no leftover state");
const qid = await page.evaluate(() => document.querySelector("#qPager p").textContent);
const qs = await page.evaluate(async (sym) => { const { SCENARIOS } = await import("./scenarios.js?v=9"); const s = SCENARIOS.find((x) => x.symptom === sym); return { d: s.pipe.diag[0][0], f: s.pipe.fix[0][0] }; }, qid);
await page.locator("#qCtl .dchips .chip", { hasText: qs.d }).first().click();
await page.locator("#qCtl .fchips .chip", { hasText: qs.f }).first().click();
await page.click("#qCtl .rerun");
await page.waitForSelector("#qWin .win");
check(await page.evaluate(() => /final score/.test(document.getElementById("qScore").textContent)), "quiz win shows the final score");
await page.click("#tabLearn");

// ------------------------------------------------ sandbox
await page.click("#tabPlay");
await page.locator("#faults button").first().click();
await page.waitForTimeout(800);
check(await page.evaluate(() => /INCIDENT|MITIGATING/.test(document.querySelector("#pConsole .status").textContent)), "sandbox fault starts an incident");
await page.click("#tabLearn");

// ------------------------------------------------ sandbox: every fault can be fixed from its own card
await page.click("#tabPlay");
const faultIds = await page.evaluate(() => [...document.querySelectorAll("#faults button")].map((b) => b.dataset.k));
check(faultIds.length > 50, `sandbox lists ${faultIds.length} faults`);
for (const k of faultIds) {
  await page.click("#resetPlay");
  await page.click(`#faults button[data-k="${k}"]`);
  const card = await page.evaluate((k) => { const c = document.querySelector(`#activeFaults .fcard[data-k="${k}"]`); return c && { gates: c.querySelectorAll(".fgate").length, text: c.textContent }; }, k);
  check(card && card.gates >= 1 && /Hurts:/.test(card.text) && /Fixes this:/.test(card.text), `${k}: fault card with at least one fix gate`);
  check(await page.evaluate(() => document.querySelectorAll("#toggles .chip.fixes").length >= 1), `${k}: matching gates are outlined in the gate list`);
  await page.click(`#activeFaults .fcard[data-k="${k}"] .fgate`);
  const ok = await page.waitForFunction((k) => /Fixed by/.test(document.querySelector(`#activeFaults .fcard[data-k="${k}"] .fstate`).textContent) && /RESOLVED|HEALTHY/.test(document.querySelector("#pConsole .status").textContent), k, { timeout: 8000 }).then(() => true, () => false);
  check(ok, `${k}: turning on its fix gate recovers the dashboard`);
}
// reset clears everything, and switching a gate off after a fix reopens the incident
await page.click("#resetPlay");
await page.click('#faults button[data-k="registryDown"]');
await page.click('#activeFaults .fcard[data-k="registryDown"] .fgate');
await page.waitForFunction(() => /RESOLVED/.test(document.querySelector("#pConsole .status").textContent));
await page.click('#activeFaults .fcard[data-k="registryDown"] .fgate');
check(await page.waitForFunction(() => /INCIDENT/.test(document.querySelector("#pConsole .status").textContent), null, { timeout: 5000 }).then(() => true, () => false), "switching the gate off again reopens the incident");
await page.click('#activeFaults .fcard[data-k="registryDown"] .fremove');
check(await page.evaluate(() => !document.querySelector("#activeFaults .fcard")), "Remove takes the fault card away");
await page.fill("#spikeR", "4"); await page.dispatchEvent("#spikeR", "input");
await page.click('#faults button[data-k="flakyTests"]');
await page.click("#resetPlay");
check(await page.evaluate(() => !document.querySelector("#activeFaults .fcard") && !document.querySelector("#toggles .chip.on") && document.getElementById("spikeR").value === "1" && document.getElementById("spikeV").textContent === "1"), "Reset clears faults, gates and sliders");
await page.click("#tabLearn");

// ------------------------------------------------ quiz: many rounds, no repeats, totals, time-up, hints, keyboard
await page.evaluate(() => { localStorage.clear(); });
await page.reload(); await page.waitForSelector("#grid .cardx");
await page.click("#tabQuiz");
check(await page.evaluate(() => /Scoring\./.test(document.querySelector("#quiz .rules").textContent)), "scoring rules are shown");
const seen = new Set(); let expectPoints = 0;
for (let round = 0; round < 12; round++) {
  await page.click(round ? "#qNext" : "#qStart");
  await page.waitForSelector("#qCon .clk");
  const sym = await page.textContent("#qPager p");
  check(!seen.has(sym), `quiz repeated a scenario in round ${round + 1}`); seen.add(sym);
  check(await page.evaluate(() => !document.querySelector("#qWin").textContent && !document.querySelector("#qCtl .chip.wrong,#qCtl .chip.right,#qCtl .chip.on") && !document.querySelector("#qCtl .dfb").textContent), `round ${round + 1} starts clean`);
  const ans = await page.evaluate(async (sym) => { const { SCENARIOS } = await import("./scenarios.js?v=9"); const s = SCENARIOS.find((x) => x.symptom === sym); return { d: s.pipe.diag[0][0], f: s.pipe.fix[0][0], wd: s.pipe.diag[1][0] }; }, sym);
  if (round === 0) {
    const s0 = +(await page.textContent("#qScore .tile b"));
    await page.click("#qCtl .h1");
    check(+(await page.textContent("#qScore .tile b")) === s0 - 10, "hint 1 costs 10 points");
    await page.locator("#qCtl .dchips .chip", { hasText: ans.wd }).first().click();
    check(+(await page.textContent("#qScore .tile b")) === s0 - 15, "a wrong pick costs 5 points");
  }
  // keyboard: focus the right cause and press Enter, then the right fix, then Re-run
  await page.locator("#qCtl .dchips .chip", { hasText: ans.d }).first().focus(); await page.keyboard.press("Enter");
  await page.locator("#qCtl .fchips .chip", { hasText: ans.f }).first().focus(); await page.keyboard.press("Enter");
  await page.locator("#qCtl .rerun").focus(); await page.keyboard.press("Enter");
  await page.waitForSelector("#qWin .win");
  const pts = +(await page.evaluate(() => [...document.querySelectorAll("#qScore .tile")].find((t) => /final score/.test(t.textContent)).querySelector("b").textContent));
  expectPoints += pts;
  check(pts >= 10 && pts <= 100, `round ${round + 1} score ${pts} is in range`);
  check(await page.evaluate(() => document.getElementById("qGive").disabled), "Give up is disabled after the round ends");
}
const totals = await page.textContent("#qStats");
check(totals.includes(`Fixed 12 of 12`) && totals.includes(`Streak 12`) && totals.includes(`Points ${expectPoints}`), `quiz totals add up (${totals.trim()})`);
// time-up path
await page.evaluate(() => { window.__dlQuizLimit = 2; });
await page.click("#qNext");
await page.waitForSelector("#qWin .pager", { timeout: 6000 });
check(/Time is up/.test(await page.textContent("#qWin .pager")) && /Streak 0/.test(await page.textContent("#qStats")), "time-up ends the round, shows the answer and resets the streak");
await page.evaluate(() => { window.__dlQuizLimit = 0; });
// leaving the tab mid-round stops the clock
await page.click("#qNext"); await page.waitForSelector("#qCon .clk");
await page.evaluate(() => { window.__qclk = document.querySelector("#qCon .clk"); });
await page.click("#tabLearn"); const qt = await page.evaluate(() => window.__qclk.textContent);
await page.waitForTimeout(1300);
check(await page.evaluate((t) => window.__qclk.textContent === t, qt), "quiz clock stops when you leave the tab");

// ------------------------------------------------ Learn: rendered text of every entry
const bad = [];
for (const s of cat) {
  await open(s.id);
  const r = await page.evaluate(() => {
    const d = document.getElementById("drawer");
    // Prose only: log panels and the event timeline quote real tool output such as <init> or "undefined".
    const copy = d.cloneNode(true); copy.querySelectorAll(".loglines,.log").forEach((x) => x.remove());
    document.body.appendChild(copy); copy.style.cssText = "position:absolute;left:-99999px;width:900px"; const t = copy.innerText; copy.remove();
    return {
      words: (t.match(/\b(undefined|null|NaN)\b|\[object Object\]|&lt;|&gt;|&amp;|<\/?[a-z]+>/g) || []),
      emptySecs: [...d.querySelectorAll("details.sec .body")].filter((b) => !b.textContent.trim()).length,
      glossary: [...d.querySelectorAll("ul.terms li")].every((li) => /^[^:]+: \S/.test(li.textContent)),
      links: [...d.querySelectorAll('a[href^="http"]')].every((a) => a.target === "_blank" && /noopener/.test(a.rel)),
      dupes: (() => { const seen = {}, out = []; for (const x of t.split(/(?<=\.)\s+/)) { if (x.length > 60) { if (seen[x]) out.push(x.slice(0, 60)); seen[x] = 1; } } return out; })(),
    };
  });
  const allowed = s.id === "missing-build-env-var" ? r.words.filter((w) => w !== "undefined") : r.words;
  if (allowed.length) bad.push(`${s.id}: ${allowed.join(",")}`);
  check(r.emptySecs === 0, `${s.id}: empty write-up section`);
  check(r.glossary, `${s.id}: glossary item without "term: definition"`);
  check(r.links, `${s.id}: external link not opening in a new tab`);
  check(r.dupes.length === 0, `${s.id}: duplicate sentence "${r.dupes[0]}"`);
  await close();
}
check(bad.length === 0, "rendered text problems: " + bad.slice(0, 5).join(" | "));

// ------------------------------------------------ performance of a cold first load
{
  const p2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  let bytes = 0;
  p2.on("response", async (r) => { try { bytes += (await r.body()).length; } catch { /* redirects */ } });
  await p2.addInitScript(() => { window.__long = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(e.duration); }).observe({ type: "longtask", buffered: true }); });
  await p2.goto(base, { waitUntil: "networkidle" });
  await p2.waitForTimeout(500);
  const longest = await p2.evaluate(() => Math.max(0, ...window.__long));
  console.log(`first load: ${(bytes / 1024).toFixed(0)} KB, longest main-thread task ${Math.round(longest)} ms`);
  check(bytes < 1.5 * 1024 * 1024, `first load is ${(bytes / 1024 / 1024).toFixed(2)} MB`);
  check(longest < 300, `longest main-thread task ${Math.round(longest)} ms`);
  await p2.close();
}

// ------------------------------------------------ contrast
await open("npm-eresolve");
await page.locator("#dCtl .dchips .chip", { hasText: cat.find((x) => x.id === "npm-eresolve").diag[1] }).first().click();
await page.locator("#dCtl .fchips .chip").first().click();
const contrast = await page.evaluate(() => {
  const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const bgOf = (el) => { let layers = []; for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length >= 3 && (c[3] ?? 1) > 0) { layers.push(c); if ((c[3] ?? 1) >= 1) break; } } let out = [10, 14, 22]; for (const c of layers.reverse()) { const a = c[3] ?? 1; out = out.map((v, i) => c[i] * a + v * (1 - a)); } return out; };
  const ratio = (el) => { const fg = rgb(getComputedStyle(el).color), a = lum(fg), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
  const pick = { "chip default": "#dCtl .fchips .chip:not(.on)", "chip selected": "#dCtl .fchips .chip.on", "chip wrong": "#dCtl .dchips .chip.wrong", "chip locked": "#dCtl .lockmsg", "feedback": "#dCtl .dfb", "rerun reason": "#dCtl .rerunwhy", "hint button": "#dCtl .h1", "log line number": "#dCon .ll .ln", "log text": "#dCon .ll .tx", "muted info": "#dCtl .info", "skipped stage": "#dCon .stage.skipped span", "tile label": "#dCon .tile span" };
  const out = {}; for (const [k, sel] of Object.entries(pick)) { const el = document.querySelector(sel); if (el) out[k] = +ratio(el).toFixed(2); } return out;
});
console.log("contrast (measured in the page):", JSON.stringify(contrast));
for (const [k, v] of Object.entries(contrast)) check(v >= 4.5, `contrast ${k} is ${v}`);
await close();

// ------------------------------------------------ overflow at four widths
for (const w of [390, 768, 1024, 1440]) {
  await page.setViewportSize({ width: w, height: 900 });
  for (const view of ["learn", "drawer", "quiz"]) {
    if (view === "drawer") await open("npm-eresolve");
    if (view === "quiz") { await page.click("#tabQuiz"); await page.click("#qStart"); await page.waitForSelector("#qCon .clk"); }
    const sw = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.getElementById("drawer").scrollWidth - document.getElementById("drawer").clientWidth]);
    check(sw[0] <= sw[1] && sw[2] <= 0, `${view} at ${w}px overflows (${sw.join(" ")})`);
    if (view === "drawer") await close();
    if (view === "quiz") await page.click("#tabLearn");
  }
}

check(errors.length === 0, "console errors: " + errors.slice(0, 5).join(" | "));
await browser.close();
server.close();
console.log(`UI smoke: ${passed} passed, ${failed} failed`);
for (const f of fails.slice(0, 40)) console.log("  FAIL " + f);
process.exit(failed ? 1 : 0);
