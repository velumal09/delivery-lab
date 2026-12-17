import test from "node:test";
import assert from "node:assert/strict";
import { createState, step, run, applyFault, clearFault, CONTROLS, FAULT_TABLE, GATE_COST } from "../docs/sim.js";

test("healthy pipeline ships every change and prod is fine", () => {
  const s = createState();
  const r = run(s, {}, 60);
  assert.equal(r.success, 100);
  assert.equal(r.trust, 100);
  assert.equal(r.leadTime, 15);
  assert.equal(r.deploysPerDay, 192);
  assert.ok(r.ok);
});

test("same inputs give the same result", () => {
  const a = createState(), b = createState();
  applyFault(a, "badRelease"); applyFault(b, "badRelease");
  run(a, { spike: 3, canary: true }, 40);
  run(b, { spike: 3, canary: true }, 40);
  assert.deepEqual(a.history, b.history);
});

test("a canary limits the blast radius to the canary share", () => {
  const s = createState();
  applyFault(s, "badRelease");
  const r = run(s, { canary: true }, 10);
  assert.equal(r.blast, 5);
  assert.ok(r.success > 95 && r.success < 99);
});

test("automated rollback clears a bad canary after it is detected", () => {
  const s = createState();
  applyFault(s, "badRelease");
  const rows = [];
  for (let i = 0; i < 10; i++) rows.push(step(s, { canary: true, autoRollback: true }));
  assert.ok(rows[0].blast > 0);
  assert.equal(rows.at(-1).blast, 0);
  assert.equal(rows.at(-1).success, 100);
});

test("a canary on the wrong metric lets the bad change roll on", () => {
  const s = createState();
  applyFault(s, "canaryBlind");
  const r = run(s, { canary: true, autoRollback: true }, 15);
  assert.equal(r.blast, 100);
});

test("rollback cannot undo an irreversible migration", () => {
  const s = createState();
  applyFault(s, "irreversibleMig");
  const r = run(s, { canary: true, autoRollback: true }, 20);
  assert.ok(r.blast > 0);
});

test("a canary does not protect against a config push", () => {
  const s = createState();
  applyFault(s, "badConfig");
  const r = run(s, { canary: true, autoRollback: true }, 10);
  assert.ok(r.success < 20);
});

test("a kill switch turns off flaggable behaviour", () => {
  const s = createState();
  applyFault(s, "flagNoKill");
  assert.equal(run(s, { killSwitch: true }, 3).success, 100);
});

test("a blocked pipeline ships nothing and lead time is stuck", () => {
  const s = createState();
  applyFault(s, "registryDown");
  const r = run(s, {}, 60);
  assert.equal(r.leadTime, 9999);
  assert.ok(r.queue > 7);
  assert.equal(r.ok, false);
});

test("clearing a fault drains the queue", () => {
  const s = createState();
  applyFault(s, "registryDown");
  run(s, {}, 30);
  clearFault(s, "registryDown");
  const r = run(s, {}, 120);
  assert.ok(r.queue < 1);
  assert.ok(r.ok);
});

test("more commits than runners can handle build a queue unless runners autoscale", () => {
  const a = createState(), b = createState();
  const x = run(a, { spike: 4 }, 60), y = run(b, { spike: 4, runnerAutoscale: true }, 60);
  assert.ok(x.leadTime > 60);
  assert.ok(y.leadTime < 30);
  assert.ok(y.runners > 4);
});

test("gates cost lead time", () => {
  const s = createState();
  const r = run(s, { canary: true, stagedConfig: true }, 5);
  assert.equal(r.leadTime, 15 + GATE_COST.canary + GATE_COST.stagedConfig);
});

test("every fault is removed by each of its fixes", () => {
  for (const [name, f] of Object.entries(FAULT_TABLE)) {
    for (const k of f.fix) {
      assert.ok(k in CONTROLS, `${name}: ${k}`);
      const s = createState();
      applyFault(s, name);
      const r = run(s, { [k]: true }, 120);
      assert.equal(r.success, 100, `${name} with ${k}`);
      assert.equal(r.trust, 100, `${name} with ${k}`);
    }
  }
});

test("error budget burn grows while prod fails", () => {
  const s = createState();
  applyFault(s, "badRelease");
  const a = run(s, {}, 10).burn, b = run(s, {}, 10).burn;
  assert.ok(b > a && a > 0);
});

test("unknown faults are rejected", () => {
  assert.throws(() => applyFault(createState(), "nope"));
});

test("every sandbox fault has at least one gate that fully removes it", async () => {
  const { fixesFor } = await import("../docs/sim.js");
  for (const name of Object.keys(FAULT_TABLE)) {
    const gates = fixesFor(name);
    assert.ok(gates.length >= 1, `${name} has no fix gate`);
    for (const g of gates) {
      assert.ok(g in CONTROLS, `${name}: ${g} is not a control`);
      const s = createState();
      run(s, {}, 3); applyFault(s, name); run(s, {}, 5);
      let healthy = false;
      for (let t = 0; t < 30 && !healthy; t++) healthy = step(s, { [g]: true }).ok;
      assert.ok(healthy, `${name} is not healthy within 30 ticks with ${g} on`);
    }
  }
});
