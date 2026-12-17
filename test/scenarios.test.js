import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";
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
  assert.ok(SCENARIOS.length >= 100, `only ${SCENARIOS.length} scenarios`);
  assert.ok(SCENARIOS.filter((s) => s.sim).length >= 40, "need at least 40 runnable scenarios");
  for (const c of CATEGORIES) assert.ok(SCENARIOS.some((s) => s.category === c), `empty category ${c}`);
  for (const c of CATEGORIES) assert.ok(ICON[c], `no icon for ${c}`);
});

test("prose has no semicolons and no employer names", () => {
  for (const s of SCENARIOS) {
    const texts = [s.title, ...FIELDS.map((f) => s[f]), ...LEVEL_TEXT.map((f) => s[f]), ...(s.steps || []), ...(s.terms || []).flat()];
    if (s.sim) texts.push(s.sim.breakLabel, s.sim.fixLabel);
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
  assert.ok(famous.length >= 12, `only ${famous.length} public incidents`);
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
