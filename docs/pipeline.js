// Pipeline console engine. Pure and deterministic, so the tests and the UI see the same run.
// A pipeline scenario carries a `pipe` block:
//   tool     gha | jenkins | gitlab (how the run and log are dressed)
//   stage    id of the stage that fails (see STAGES)
//   status   how the stage ends when broken: failed (default), cancelled, skipped or waiting
//   exit     exit code printed at the end of the failing step
//   cmd      the command the failing step runs
//   log      raw log lines. Prefixes: "$ " command, "! " error, "? " warning, "+ " success, ". " dim
//   diag     diagnosis options. The first is correct. Others are [text, why it is wrong]
//   fix      fix options, same shape as diag

export const STAGES = [
  ["checkout", "Checkout"], ["install", "Install deps"], ["lint", "Lint"], ["build", "Build"],
  ["unit", "Unit tests"], ["integration", "Integration tests"], ["docker", "Docker build"], ["scan", "Scan"],
  ["push", "Push image"], ["staging", "Deploy staging"], ["smoke", "Smoke tests"], ["prod", "Deploy prod"],
];
export const STAGE_IDS = STAGES.map((s) => s[0]);

// Small deterministic hash so durations, timestamps and option order are stable per scenario.
export function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const rng = (seed) => () => { seed = (Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return seed / 4294967296; };

const BASE_SEC = { checkout: 6, install: 48, lint: 14, build: 95, unit: 72, integration: 160, docker: 110, scan: 35, push: 22, staging: 64, smoke: 28, prod: 90 };

// Status of every stage for one run. fixed=true means the learner applied the correct fix.
export function runPipeline(sc, fixed) {
  const p = sc.pipe, r = rng(hash(sc.id)), at = STAGE_IDS.indexOf(p.stage), bad = p.status || "failed";
  return STAGES.map(([id, name], i) => {
    const sec = Math.round(BASE_SEC[id] * (0.7 + r() * 0.6));
    if (fixed || i < at) return { id, name, status: "passed", sec };
    if (i === at) return { id, name, status: bad, sec: bad === "skipped" || bad === "waiting" ? 0 : Math.round(sec * (p.slow || 0.6)) };
    return { id, name, status: bad === "skipped" ? "passed" : "skipped", sec: bad === "skipped" ? sec : 0 };
  });
}

// Options in a stable shuffled order. Each is {text, ok, why}.
export function options(sc, kind) {
  const list = sc.pipe[kind], r = rng(hash(sc.id + kind));
  const out = list.map((o, i) => (i === 0 ? { text: o[0], ok: true, why: o[1] } : { text: o[0], ok: false, why: o[1] }));
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// Log lines dressed for the CI tool, with line numbers and timestamps.
export function buildLog(sc) {
  const p = sc.pipe, r = rng(hash(sc.id + "log"));
  const stage = STAGES.find((s) => s[0] === p.stage)[1];
  const pre = {
    gha: [`. ##[group]Run ${p.cmd}`, `$ ${p.cmd}`, ". shell: /usr/bin/bash -e {0}", ". ##[endgroup]"],
    jenkins: [`. [Pipeline] stage`, `. [Pipeline] { (${stage})`, ". [Pipeline] sh", `$ ${p.cmd}`],
    gitlab: [". Running with gitlab-runner 17.5.2 (1ff9b1a6)", ". Preparing the \"docker\" executor", ". Using docker image registry.example.com/ci/toolbox:2026.01", `. Executing "step_script" stage of the job script`, `$ ${p.cmd}`],
  }[p.tool || "gha"];
  const bad = p.status || "failed";
  const post = bad !== "failed" ? [] : {
    gha: [`! ##[error]Process completed with exit code ${p.exit ?? 1}.`],
    jenkins: [". [Pipeline] }", `! ERROR: script returned exit code ${p.exit ?? 1}`, "! Finished: FAILURE"],
    gitlab: [`! ERROR: Job failed: exit code ${p.exit ?? 1}`],
  }[p.tool || "gha"];
  let ms = 0;
  return [...pre, ...p.log, ...post].map((raw, i) => {
    ms += Math.round(20 + r() * 900);
    const k = raw.slice(0, 2), kind = { "$ ": "cmd", "! ": "err", "? ": "warn", "+ ": "ok", ". ": "dim" }[k] || "out";
    const text = kind === "out" ? raw : raw.slice(2);
    const d = new Date(Date.UTC(2026, 0, 14, 9, 12, 3) + ms);
    const ts = d.toISOString().slice(11, 23);
    const shown = kind === "cmd" ? ({ gha: text, jenkins: "+ " + text, gitlab: "$ " + text }[p.tool || "gha"]) : text;
    return { n: i + 1, ts, kind, text: shown };
  });
}

export const TOOL_NAME = { gha: "GitHub Actions", jenkins: "Jenkins", gitlab: "GitLab CI" };
