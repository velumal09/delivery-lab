// Deterministic tick-based model of a software delivery system.
// Changes (commits) arrive, wait for a CI runner, go through a pipeline (build, test, artifact,
// staging, canary, prod) and reach a production fleet that serves customer traffic.
// One tick is one minute. There is no randomness, so a scenario always gives the same result.

export const DEFAULTS = {
  changeRate: 8,      // commits per hour from the whole team
  runners: 4,         // CI runners available
  maxRunners: 16,     // ceiling when runner autoscaling is on
  pipelineMin: 15,    // minutes for one change to go from commit to prod
  rps: 200,           // customer requests per second in prod
  canaryShare: 0.05,  // share of the fleet a canary sees
  rollbackAfter: 4,   // minutes for automated rollback to detect and revert
};

// Faults are data. Each one names the gates that remove it and what it does while it is active.
//   fail        share of prod requests that fail when the whole fleet runs the bad change
//   progressive the bad change ships through the normal pipeline, so a canary limits the blast radius
//   blind       the canary watches the wrong metric and lets the bad change roll on
//   noRollback  rolling back the app does not help (data or schema already changed)
//   flaggable   the bad behaviour sits behind a feature flag, so a kill switch turns it off
//   block       share of pipeline throughput lost (1 means nothing ships)
//   durMul      multiplier on pipeline duration
//   runnerMul   multiplier on CI runner count
//   leadAdd     minutes added to lead time (waiting for people)
//   cfr         change failure rate points added
//   trust       points removed from build trust (share of builds you can prove are clean)
export const FAULT_TABLE = {
  badRelease:        { fix: [], fail: 0.6, progressive: true, flaggable: true },
  flakyTests:        { fix: ["quarantine"], block: 0.55, cfr: 15 },
  slowTests:         { fix: ["testShard"], durMul: 5 },
  poisonCache:       { fix: ["cacheKeys"], fail: 0.3, progressive: true },
  depDrift:          { fix: ["pinDeps"], fail: 0.25, progressive: true },
  yankedPkg:         { fix: ["pinDeps", "depMirror"], block: 1 },
  typosquat:         { fix: ["depAllowlist"], trust: 70 },
  compromisedAction: { fix: ["pinActions"], trust: 85 },
  secretLeak:        { fix: ["secretScan"], trust: 60 },
  broadToken:        { fix: ["leastPriv"], trust: 50 },
  tagMutation:       { fix: ["digestPin"], fail: 0.2, trust: 40 },
  unsignedImage:     { fix: ["signVerify"], trust: 75 },
  registryDown:      { fix: ["registryMirror"], block: 1 },
  registryRateLimit: { fix: ["registryMirror"], block: 0.8 },
  runnerLoss:        { fix: ["runnerAutoscale"], runnerMul: 0.25 },
  runnerCompromise:  { fix: ["ephemeralRunners"], trust: 80 },
  badConfig:         { fix: ["configValidate", "stagedConfig"], fail: 0.9 },
  canaryBlind:       { fix: ["canaryMetric"], fail: 0.5, progressive: true, blind: true },
  badProbe:          { fix: ["probeFix"], fail: 0.45, progressive: true },
  migrationLock:     { fix: ["expandContract"], fail: 0.7 },
  backfillLoad:      { fix: ["throttledBackfill"], fail: 0.35 },
  irreversibleMig:   { fix: ["expandContract"], fail: 0.5, progressive: true, noRollback: true },
  sharedDbBlueGreen: { fix: ["expandContract"], fail: 0.55 },
  infraDrift:        { fix: ["driftDetect"], fail: 0.3 },
  stateLock:         { fix: ["lockTimeout"], block: 1 },
  planReplace:       { fix: ["planReview"], fail: 0.8 },
  wrongWorkspace:    { fix: ["policyAsCode"], fail: 1 },
  moduleDefaults:    { fix: ["pinModules"], fail: 0.3 },
  manualOverwrite:   { fix: ["driftDetect"], fail: 0.4 },
  indexShift:        { fix: ["stableKeys"], fail: 0.5 },
  gitopsBadManifest: { fix: ["stagedSync", "configValidate"], fail: 0.8 },
  helmDrift:         { fix: ["envParity"], fail: 0.3, progressive: true },
  webhookOutage:     { fix: ["webhookFailOpen"], block: 1 },
  crdOrder:          { fix: ["crdOrdering"], block: 0.6, fail: 0.2 },
  apiRemoved:        { fix: ["apiDeprecationScan"], block: 0.8, fail: 0.3 },
  standbyDrift:      { fix: ["standbySync"], fail: 0.6 },
  expiredCred:       { fix: ["oidcFederation"], block: 1 },
  pipelineCertExpiry:{ fix: ["certAutoRenew"], block: 1 },
  secretRotation:    { fix: ["dualSecrets"], fail: 0.5 },
  envDrift:          { fix: ["envParity"], fail: 0.4, progressive: true },
  sharedStaging:     { fix: ["ephemeralEnvs"], durMul: 2.5, block: 0.35 },
  cabBottleneck:     { fix: ["autoGuardrails"], leadAdd: 4320, block: 0.6 },
  longBranches:      { fix: ["trunkBased"], leadAdd: 2880, cfr: 20 },
  ownersBottleneck:  { fix: ["ownersRotation"], leadAdd: 1440 },
  monorepoBuildAll:  { fix: ["affectedOnly"], durMul: 6 },
  largeBinary:       { fix: ["gitLfs"], durMul: 2.5 },
  nondeterministic:  { fix: ["hermeticBuild"], block: 0.35, cfr: 10 },
  forcePush:         { fix: ["branchProtect"], block: 1 },
  partialDeploy:     { fix: ["deployVerify"], fail: 0.6, flaggable: true },
  flagNoKill:        { fix: ["killSwitch"], fail: 0.5, flaggable: true },
  contentPush:       { fix: ["stagedConfig"], fail: 1 },
  hotfixBypass:      { fix: ["fastLane"], fail: 0.5 },
  aiCode:            { fix: ["aiReviewGates"], fail: 0.3, progressive: true },
  agentPerms:        { fix: ["leastPriv"], trust: 70, fail: 0.4 },
  promptInjection:   { fix: ["agentSandbox"], trust: 80 },
  noDeployMarkers:   { fix: ["deployMarkers"], fail: 0.4, progressive: true, flaggable: false },
  bigBatch:          { fix: ["smallBatches"], fail: 0.5, cfr: 25 },
  imageBloat:        { fix: ["slimImages"], durMul: 3 },
  rebuildPerEnv:     { fix: ["promoteArtifact"], fail: 0.3, progressive: true },
  baseImageCve:      { fix: ["imageScan"], trust: 45 },
  ciSecretsInLogs:   { fix: ["logMasking"], trust: 55 },
  regexDeploy:       { fix: ["stagedConfig"], fail: 0.95 },
};

// Gates and knobs. All gates are off by default. A scenario sets some of these as its fix.
// spike is the change rate multiplier, team the team size multiplier, traffic the prod traffic multiplier.
export const CONTROLS = { spike: 1, team: 1, traffic: 1, canary: false, autoRollback: false, killSwitch: false };
for (const f of Object.values(FAULT_TABLE)) for (const k of f.fix) CONTROLS[k] = false;

// Minutes each gate adds to lead time. Safety is not free, and the dashboard should show that.
export const GATE_COST = { canary: 30, stagedConfig: 20, stagedSync: 20, planReview: 10, aiReviewGates: 10, signVerify: 2, imageScan: 3, secretScan: 1 };

export function createState(cfg = {}) {
  const c = { ...DEFAULTS, ...cfg };
  return { cfg: c, t: 0, queue: 0, runners: c.runners, faults: {}, age: {}, done: [], failed: 0, badTicks: 0, lastMttr: 0, history: [] };
}

export function applyFault(s, name) {
  if (!FAULT_TABLE[name]) throw new Error("unknown fault " + name);
  s.faults[name] = true;
  s.age[name] = 0;
}
export const clearFault = (s, name) => { delete s.faults[name]; delete s.age[name]; };

const round = (x) => Math.round(x * 100) / 100;
const active = (s, ctl) => Object.keys(s.faults).filter((k) => !FAULT_TABLE[k].fix.some((g) => ctl[g]));

// Share of the fleet running the bad change for one prod fault.
function exposure(f, age, ctl, cfg) {
  if (f.flaggable && ctl.killSwitch && age >= 1) return 0;
  if (f.progressive && ctl.autoRollback && !f.noRollback && !f.blind && age >= cfg.rollbackAfter) return 0;
  if (f.progressive && ctl.canary) return f.blind ? Math.min(1, cfg.canaryShare + age * 0.1) : cfg.canaryShare;
  return 1;
}

export function step(s, ctl = {}) {
  const c = s.cfg;
  s.t++;
  const on = active(s, ctl);
  const F = on.map((k) => FAULT_TABLE[k]);
  const prod = (k) => FAULT_TABLE[k].fail > 0;

  // CI capacity
  const durMul = F.reduce((a, f) => a * (f.durMul || 1), 1);
  const runnerMul = F.reduce((a, f) => a * (f.runnerMul || 1), 1);
  const block = Math.min(1, F.reduce((a, f) => a + (f.block || 0), 0));
  const arrivals = (c.changeRate * (ctl.spike || 1) * (ctl.team || 1)) / 60;
  if (ctl.runnerAutoscale) s.runners = Math.min(c.maxRunners, Math.max(c.runners, Math.ceil((arrivals + s.queue / 10) * c.pipelineMin * durMul)));
  else s.runners = c.runners;
  const runners = s.runners * runnerMul;
  const dur = c.pipelineMin * durMul;
  const cap = (runners / dur) * (1 - block);
  s.queue += arrivals;
  const shipped = Math.min(s.queue, cap);
  s.queue -= shipped;
  s.done.push(shipped);
  if (s.done.length > 60) s.done.shift();

  // Production
  let failShare = 0, blast = 0;
  for (const k of on.filter(prod)) {
    const f = FAULT_TABLE[k], e = exposure(f, s.age[k], ctl, c);
    failShare += f.fail * e;
    if (e > 0) blast = Math.max(blast, e);
  }
  for (const k of Object.keys(s.age)) s.age[k]++;
  const success = Math.max(0, 100 * (1 - Math.min(1, failShare)));
  const rps = c.rps * (ctl.traffic || 1);
  s.failed += (1 - success / 100) * rps * 60;
  const budget = rps * 60 * 43200 * 0.001;

  const gate = Object.entries(GATE_COST).reduce((a, [k, m]) => a + (ctl[k] ? m : 0), 0);
  const leadAdd = F.reduce((a, f) => a + (f.leadAdd || 0), 0);
  const wait = cap > 0 ? s.queue / cap : 9999;
  const leadTime = Math.min(9999, dur + gate + leadAdd + wait);
  const trust = Math.max(0, 100 - F.reduce((a, f) => a + (f.trust || 0), 0));
  const cfr = Math.min(100, 4 + F.reduce((a, f) => a + (f.cfr || 0), 0) + 40 * Math.min(1, failShare));
  // Healthy means prod is fine, builds are trusted, nothing is slowing the flow and the queue is short.
  const flowHit = F.some((f) => f.durMul || f.runnerMul || f.leadAdd || f.cfr || f.block);
  const ok = success >= 99 && trust >= 95 && !flowHit && wait < 30;
  if (!ok) s.badTicks++;
  else if (s.badTicks) { s.lastMttr = s.badTicks; s.badTicks = 0; }

  const row = {
    t: s.t, success: round(success), blast: round(blast * 100), trust,
    deploysPerDay: Math.round((s.done.reduce((a, x) => a + x, 0) / s.done.length) * 1440),
    leadTime: Math.round(leadTime), queue: round(s.queue), pipelineMin: Math.round(dur),
    runners: Math.round(runners * 10) / 10, cfr: Math.round(cfr), mttr: s.badTicks || s.lastMttr,
    burn: round((s.failed / budget) * 100), blocked: round(block), ok,
  };
  s.history.push(row);
  return row;
}

export function run(s, ctl, ticks) {
  let r;
  for (let i = 0; i < ticks; i++) r = step(s, typeof ctl === "function" ? ctl(s) : ctl);
  return r;
}

// Run a scenario: warm up, inject the faults, run, and return the scored metric.
// With avg=true the score is the mean over the whole run, otherwise the mean of the last 3 ticks.
export function runScenario(sc, withFix) {
  const s = createState(sc.sim.cfg || {});
  const base = { ...(sc.sim.ctl || {}) };
  const ctl = withFix ? { ...base, ...sc.sim.fix } : base;
  run(s, { ...ctl, spike: 1, team: 1, traffic: 1 }, 3);
  for (const f of sc.sim.faults || []) applyFault(s, f);
  const rows = [];
  for (let i = 0; i < (sc.sim.ticks ?? 30); i++) rows.push(step(s, ctl));
  const key = sc.sim.metric || "success";
  const tail = sc.sim.avg ? rows : rows.slice(-3);
  return tail.reduce((a, r) => a + r[key], 0) / tail.length;
}

// Gates that fully remove a fault. Its own fix gates come first, then the generic release gates
// that also clear it: a kill switch for flaggable behaviour and automated rollback for a bad
// change that shipped through the pipeline and can be rolled back. A canary only limits the
// blast radius, so it is listed separately in faultInfo, not here.
export function fixesFor(name) {
  const f = FAULT_TABLE[name], out = [...f.fix];
  if (f.flaggable && !out.includes("killSwitch")) out.push("killSwitch");
  if (f.progressive && !f.noRollback && !f.blind && !out.includes("autoRollback")) out.push("autoRollback");
  return out;
}

// Plain description of a fault for the sandbox cards: what it does and which numbers it hurts.
export function faultInfo(name) {
  const f = FAULT_TABLE[name], does = [], hurts = new Set();
  if (f.fail) { does.push(`fails ${Math.round(f.fail * 100)} percent of prod requests once it reaches the whole fleet`); hurts.add("prod success"); hurts.add("error budget"); hurts.add("change failure rate"); }
  if (f.block >= 1) { does.push("stops the pipeline, nothing ships"); hurts.add("lead time"); hurts.add("deploys per day"); }
  else if (f.block) { does.push(`wastes ${Math.round(f.block * 100)} percent of pipeline capacity`); hurts.add("lead time"); hurts.add("deploys per day"); }
  if (f.durMul) { does.push(`makes every pipeline run ${f.durMul} times slower`); hurts.add("lead time"); }
  if (f.runnerMul) { does.push(`leaves ${Math.round(f.runnerMul * 100)} percent of CI runners`); hurts.add("lead time"); }
  if (f.leadAdd) { does.push(`adds about ${Math.round(f.leadAdd / 60)} hours of waiting to every change`); hurts.add("lead time"); }
  if (f.trust) { does.push(`cuts build trust by ${f.trust} points`); hurts.add("build trust"); }
  if (f.cfr) { does.push(`raises the change failure rate by ${f.cfr} points`); hurts.add("change failure rate"); }
  const limits = f.progressive && !f.blind ? ["canary"] : [];
  const group = f.fail ? "Breaks production" : f.trust ? "Breaks build trust" : "Slows or stops the pipeline";
  return { does, hurts: [...hurts], limits, group };
}
