import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, CATEGORIES, CORE, REMOVED } from "../docs/scenarios.js";
import { runPipeline, options, buildLog, STAGE_IDS } from "../docs/pipeline.js";
import { runScenario, CONTROLS, FAULT_TABLE } from "../docs/sim.js";
import { CTL, FAULTS, ICON, GROUPS } from "../docs/labels.js";

const FIELDS = ["symptom", "why", "detect", "fixNow", "fixLong", "tradeoff", "talk", "trigger", "rootCause", "lesson"];
const LEVEL_TEXT = ["basics", "advanced"];
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };
const FAMOUS = "Famous public incidents";
// Employer and customer names must never appear. Public, generic examples only.
const BANNED = /onelogin|one identity|quest software/i;

test("catalog is well formed", () => {
  const ids = new Set();
  for (const s of SCENARIOS) {
    assert.ok(/^[a-z0-9-]+$/.test(s.id), `${s.id}: id must be kebab-case`);
    assert.ok(!ids.has(s.id), `duplicate id ${s.id}`);
    ids.add(s.id);
    assert.ok(CATEGORIES.includes(s.category), `${s.id}: unknown category ${s.category}`);
    assert.ok(s.title && s.title.length > 10, `${s.id}: title`);
    for (const f of FIELDS) assert.ok(s[f] && s[f].length > (["fixNow", "trigger", "lesson"].includes(f) ? 20 : 40), `${s.id}: ${f} is missing or too short`);
  }
  assert.ok(SCENARIOS.length >= 150, `only ${SCENARIOS.length} scenarios`);
  assert.ok(SCENARIOS.filter((s) => s.pipe).length >= 80, "need at least 80 pipeline console scenarios");
  assert.ok(SCENARIOS.filter((s) => s.sim).length >= 40, "need at least 40 delivery metrics scenarios");
  const core = SCENARIOS.filter((s) => CORE.includes(s.category)).length;
  assert.ok(core / SCENARIOS.length >= 0.6, `hands-on core is only ${core} of ${SCENARIOS.length}`);
  for (const id of REMOVED) assert.ok(!ids.has(id), `${id} should have been removed`);
  for (const c of CATEGORIES) assert.ok(SCENARIOS.some((s) => s.category === c), `empty category ${c}`);
});

test("prose has no semicolons and no employer names", () => {
  for (const s of SCENARIOS) {
    const texts = [s.title, ...FIELDS.map((f) => s[f]), ...LEVEL_TEXT.map((f) => s[f]), ...(s.steps || []), ...(s.terms || []).flat()];
    if (s.sim) texts.push(s.sim.breakLabel, s.sim.fixLabel);
    if (s.pipe) for (const o of [...s.pipe.diag, ...s.pipe.fix]) texts.push(...o);
    for (const t of texts) {
      assert.ok(!String(t).includes(";"), `${s.id}: semicolon in "${String(t).slice(0, 60)}"`);
      assert.ok(!BANNED.test(String(t)), `${s.id}: employer name in prose`);
    }
  }
});

test("every scenario has beginner, step by step and advanced teaching notes", () => {
  for (const s of SCENARIOS) {
    assert.ok(s.basics && s.basics.length > 150, `${s.id}: basics too short`);
    assert.ok(s.advanced && s.advanced.length > 200, `${s.id}: advanced too short`);
    assert.ok(Array.isArray(s.steps) && s.steps.length >= 5 && s.steps.every((x) => x.length > 20), `${s.id}: needs 5 or more real steps`);
    assert.ok(Array.isArray(s.terms) && s.terms.length >= 2 && s.terms.every((p) => p.length === 2 && p[0] && p[1].length > 15), `${s.id}: needs a glossary`);
  }
});

test("public incidents cite a source", () => {
  const famous = SCENARIOS.filter((x) => x.category === FAMOUS);
  assert.ok(famous.length >= 5, `only ${famous.length} public incidents`);
  for (const sc of famous) assert.ok(sc.sources && sc.sources.length && sc.sources.every((u) => /^https:\/\/[^\s]+\.[a-z]{2,}\//.test(u)), `${sc.id}: needs https sources`);
  for (const sc of SCENARIOS) if (sc.sources) for (const u of sc.sources) assert.ok(u.startsWith("https://"), `${sc.id}: ${u}`);
});

test("every fix and fault is known to the model and has a UI label", () => {
  for (const sc of SCENARIOS.filter((x) => x.sim)) {
    for (const k of [...Object.keys(sc.sim.fix), ...Object.keys(sc.sim.ctl || {})]) assert.ok(k in CONTROLS, `${sc.id}: unknown control ${k}`);
    for (const f of sc.sim.faults || []) assert.ok(FAULT_TABLE[f], `${sc.id}: unknown fault ${f}`);
    assert.ok(sc.sim.breakLabel && sc.sim.fixLabel, `${sc.id}: missing labels`);
    assert.ok(["<", ">"].includes(sc.sim.bad[0]) && ["<", ">"].includes(sc.sim.good[0]), `${sc.id}: thresholds`);
  }
  for (const k of Object.keys(CONTROLS)) if (typeof CONTROLS[k] === "boolean") { assert.ok(CTL[k], `no label for control ${k}`); assert.ok(GROUPS.includes(CTL[k][3]), `bad group for ${k}`); }
  for (const k of Object.keys(FAULT_TABLE)) assert.ok(FAULTS[k], `no label for fault ${k}`);
});

for (const sc of SCENARIOS.filter((s) => s.sim)) {
  test(`scenario ${sc.id}: the break hurts and the fix works`, () => {
    const [bo, bv] = sc.sim.bad, [go, gv] = sc.sim.good;
    const broken = runScenario(sc, false), fixed = runScenario(sc, true);
    assert.ok(cmp[bo](broken, bv), `${sc.id} broken ${sc.sim.metric || "success"} ${broken} should be ${bo} ${bv}`);
    assert.ok(cmp[go](fixed, gv), `${sc.id} fixed ${sc.sim.metric || "success"} ${fixed} should be ${go} ${gv}`);
  });
}

test("a broken run never looks fixed, and a fixed run settles inside the run", async () => {
  const { createState, step, run, applyFault } = await import("../docs/sim.js");
  for (const sc of SCENARIOS.filter((s) => s.sim)) {
    const key = sc.sim.metric || "success", [go, gv] = sc.sim.good;
    for (const withFix of [false, true]) {
      const s = createState(sc.sim.cfg || {});
      const ctl = withFix ? { ...(sc.sim.ctl || {}), ...sc.sim.fix } : { ...(sc.sim.ctl || {}) };
      run(s, { ...ctl, spike: 1, team: 1, traffic: 1 }, 3);
      for (const f of sc.sim.faults || []) applyFault(s, f);
      const rows = [];
      for (let i = 0; i < (sc.sim.ticks ?? 30); i++) rows.push(step(s, ctl));
      const good = rows.map((r) => cmp[go](r[key], gv));
      if (!withFix) assert.ok(!good.some(Boolean), `${sc.id}: a broken tick meets the good threshold`);
      else assert.ok(good.slice(-3).every(Boolean), `${sc.id}: fixed run has not settled`);
    }
  }
});

for (const sc of SCENARIOS.filter((s) => s.pipe)) {
  test(`pipeline ${sc.id}: log, answer key and re-run behave`, () => {
    const p = sc.pipe;
    assert.ok(["gha", "jenkins", "gitlab"].includes(p.tool), `${sc.id}: tool`);
    assert.ok(STAGE_IDS.includes(p.stage), `${sc.id}: unknown stage ${p.stage}`);
    assert.ok(p.cmd && p.cmd.length > 3, `${sc.id}: cmd`);
    const log = buildLog(sc);
    assert.ok(p.log.length >= 3 && log.length >= p.log.length, `${sc.id}: log too short`);
    assert.ok(log.some((l) => l.kind === "err" || l.kind === "warn"), `${sc.id}: log needs at least one error or warning line for hints`);
    assert.ok(log.every((l, i) => l.n === i + 1 && /^\d\d:\d\d:\d\d\.\d{3}$/.test(l.ts)), `${sc.id}: line numbers and timestamps`);
    for (const kind of ["diag", "fix"]) {
      const opts = options(sc, kind);
      assert.ok(opts.length >= 3, `${sc.id}: ${kind} needs 3 or more options`);
      assert.equal(opts.filter((o) => o.ok).length, 1, `${sc.id}: ${kind} needs exactly one correct option`);
      assert.equal(new Set(opts.map((o) => o.text)).size, opts.length, `${sc.id}: ${kind} options must differ`);
      for (const o of opts) assert.ok(o.text.length > 10 && o.why && o.why.length > 15, `${sc.id}: ${kind} option needs text and an explanation`);
    }
    const broken = runPipeline(sc, false), fixed = runPipeline(sc, true), at = STAGE_IDS.indexOf(p.stage);
    assert.notEqual(broken[at].status, "passed", `${sc.id}: failing stage should not pass before the fix`);
    assert.ok(broken.slice(0, at).every((st) => st.status === "passed"), `${sc.id}: earlier stages pass`);
    assert.ok(fixed.every((st) => st.status === "passed"), `${sc.id}: the correct fix turns every stage green`);
    assert.deepEqual(runPipeline(sc, false), broken, `${sc.id}: deterministic`);
  });
}

// Phrases that make text read as machine-written. Literal tool output in logs is exempt.
const TELLS = /(?<![\w-])(delve|leverage|robust|seamless|comprehensive|streamline|empower|unlock|elevate|crucial|pivotal|landscape|journey|game-changer|in today's|it's important to note|whether you're|dive into|the whole nine yards|not just|cutting-edge|supercharge)/i;
test("prose has no AI-tell phrases, em dashes or emoji", () => {
  for (const s of SCENARIOS) {
    const texts = [s.title, ...FIELDS.map((f) => s[f]), ...LEVEL_TEXT.map((f) => s[f]), ...(s.steps || []), ...(s.terms || []).flat()];
    if (s.sim) texts.push(s.sim.breakLabel, s.sim.fixLabel);
    if (s.pipe) for (const o of [...s.pipe.diag, ...s.pipe.fix]) texts.push(...o);
    for (const t of texts) {
      const m = String(t).match(TELLS);
      assert.ok(!m, `${s.id}: "${m && m[0]}" in "${String(t).slice(0, 70)}"`);
      assert.ok(!/[—–]/.test(t), `${s.id}: dash in "${String(t).slice(0, 70)}"`);
      assert.ok(!/\p{Extended_Pictographic}/u.test(t), `${s.id}: emoji in "${String(t).slice(0, 70)}"`);
    }
  }
  for (const [k, v] of Object.entries(CTL)) for (const t of v) assert.ok(!TELLS.test(t) && !/[—–]/.test(t), `label ${k}`);
});

test("site copy has no AI-tell phrases, em dashes or emoji", async () => {
  const { readFileSync } = await import("node:fs");
  for (const f of ["docs/index.html", "README.md", "CONTRIBUTING.md", "CHANGELOG.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf8").replace(/```[\s\S]*?```/g, "");
    const m = text.match(TELLS);
    assert.ok(!m, `${f}: "${m && m[0]}"`);
    assert.ok(!/[—–]/.test(text), `${f}: em or en dash`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(text.replace(/&#\d+;/g, "")), `${f}: emoji`);
  }
});
