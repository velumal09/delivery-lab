# delivery-lab

[![ci](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml)

**Learn DevOps by fixing broken pipelines.** 192 hands-on DevOps scenarios. 103 of them open as a failing CI run that you read, diagnose and fix in the browser. Builds, tests, pipeline design, Docker, Kubernetes deploys, Terraform, Ansible and Git, shown in GitHub Actions, Jenkins and GitLab CI style. Every entry also has a full write-up: what you see, a plain-words explanation, a step-by-step timeline, a glossary, the trigger, the root cause, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson and a short interview answer.

**[Open the live lab](https://velumal09.github.io/delivery-lab/)** or read everything in [SCENARIOS.md](SCENARIOS.md).

Sister project: **[Resilience Lab](https://velumal09.github.io/resilience-lab/)**, learn SRE by breaking things. Resilience Lab covers what happens to a running system. Delivery Lab covers everything that has to go right before the code gets there.

## The problem

Most DevOps work is reading a red pipeline and working out why. ERESOLVE, exit code 137, ImagePullBackOff, a state lock, a 403 from the workflow token, a test that only fails on Tuesdays. Tutorials teach the happy path. The skill that matters is reading a real failing log, separating the cause from the noise and choosing a fix that does not just make the build green today. This lab gives you a pile of realistic red pipelines to practise on, with no setup.

## The Pipeline console

Pick a red run, or press **Random red pipeline**.

1. **Read the run.** A stage graph (checkout, install, lint, build, unit tests, integration tests, docker build, scan, push, deploy staging, smoke tests, deploy prod) shows which stage failed, which were skipped and how long each took. Below it is the log of the failing step with line numbers, timestamps and colours for errors and warnings. The log is dressed for the tool: npm, pip, Maven, Gradle, Go, Cargo, pytest, Jest, Playwright, BuildKit, kubectl, Helm, Terraform, Ansible, Packer, CloudFormation and git.
2. **Pick the root cause.** Several plausible diagnoses. Wrong ones explain why they are wrong.
3. **Pick the fix.** Several realistic fixes, including the tempting shortcuts (add --force, raise the timeout, retry, disable the check). Each explains its consequence.
4. **Re-run the pipeline.** The stages run again. A wrong fix stays red. The right fix turns every stage green and shows time to green, your score and the full write-up.

Hints reveal the key log lines step by step. Hints, wrong diagnoses and wrong fixes cost points.

## Four modes

| Mode | What it is | Good for |
|---|---|---|
| **Pipeline console** (default) | 103 failing runs to diagnose and fix, filterable by topic, searchable by error text. | Hands-on practice |
| **Learn** | The full library of 192 entries with every write-up. Pipeline entries open the console. Release-level entries open the delivery metrics console. | Studying a concept in depth |
| **Fix-it quiz** | A random red pipeline and three minutes to get it green. Score for speed, few hints and few wrong guesses. Streaks are saved in your browser. | Interview practice |
| **Delivery metrics** | The release-level view. Inject one of 62 delivery faults, toggle 56 gates and watch deployment frequency, lead time, change failure rate, time to restore, queue, build trust and blast radius move. | Seeing why gates cost lead time |

## What is covered

| Topic | Entries | Examples |
|---|---|---|
| Build failures | 28 | npm ERESOLVE, lockfile out of sync, pip ResolutionImpossible, Maven version conflict, private registry 401, DNS EAI_AGAIN, bad merge compile error, wrong Node version, missing env var, OOM exit 137, disk full, build timeout, case-sensitive paths, CRLF, native modules, dead cache keys, stale cached outputs, stale generated code, matrix failures, submodules, shallow clones, LFS pointers, warm-cache-only builds |
| Test failures | 20 | sleeps, shared state, time zones, real network calls, parallel races, ports in use, unmigrated test DB, blind snapshot updates, coverage gates, mocks hiding contract breaks, wait-for readiness, brittle e2e selectors, fork PRs without secrets, random seeds, floats, env var pollution, fixture mutation, unbalanced shards |
| Pipeline design | 28 | pull_request_target with fork code, secrets leaked via base64, workflow token 403, concurrency cancelling deploys, wrong needs, artifacts not passed, if skipping deploys, path filters and required checks, dirty self-hosted runners, runner image updates, API rate limits, cron in UTC, approval bottlenecks, unpinned reusable workflows, merge queue triggers, rebuild versus promote, runner capacity, environments, CI cost |
| Docker and images | 17 | missing .dockerignore, layer order, multi-stage missing files, root user blocked, exec format error, moving latest tag, apt pins, secrets in layers, ENTRYPOINT and CMD, PID 1 signals, critical CVE gate, digests, registries |
| Kubernetes deploy errors | 16 | ImagePullBackOff (tag and auth), CrashLoopBackOff, failing readiness, Pending, OOMKilled, ConfigMap not rolled, immutable fields, Helm pending-upgrade and failed hooks, server-side apply conflicts, RBAC forbidden, Kyverno rejections, PDB blocking drains, progress deadline, missing secret |
| IaC and config management | 19 | Terraform drift, state lock, replace plans, module defaults, count index shift, wrong workspace, AccessDenied, import, cycles, provider upgrades, Ansible idempotence and inventory scope, CloudFormation UPDATE_ROLLBACK_FAILED, Packer prompts |
| Versioning and release | 5 | duplicate tags, breaking change as a minor, hotfix not merged back, build number collisions, release branch drift |
| Git workflows | 12 | lockfile conflicts, rebase gone wrong, protected branches, signed commits, large files, push protection, force push, CODEOWNERS, trunk-based development |
| Supply chain and security | 11 | compromised actions, typosquatting, committed secrets, over-broad tokens, OIDC trust, self-hosted runner compromise, signing, SBOMs |
| GitOps and Kubernetes delivery | 8 | broken manifest synced everywhere, Helm values drift, webhook outages, CRD ordering, removed APIs, prune deleting a namespace |
| Deploys and releases | 9 | canary without rollback, canary on the wrong metric, kill switches, hotfix bypass, big batches, progressive delivery |
| Process and culture | 10 | CAB versus guardrails, platform as product, golden paths, ticket ops, DORA metrics, deploy markers |
| AI-assisted delivery | 4 | AI code passing review, agents with admin rights, prompt-injected CI agents |
| Famous public incidents | 5 | xz 2024, tj-actions/changed-files 2025, Codecov 2021, SolarWinds 2020, left-pad 2016 |

The eight hands-on topics at the top hold 145 of the 192 entries. The public incidents are kept only where the root cause was a build, CI or dependency problem, and each one links to its source.

## Quick start

```bash
git clone https://github.com/velumal09/delivery-lab
cd delivery-lab
npm test                                 # answer keys, model and catalog tests, Node 20+
npm run docs                             # regenerate SCENARIOS.md
python3 -m http.server -d docs 8000      # then open http://localhost:8000
```

## Example

The default run is `npm ci` failing at **Install deps** in GitHub Actions:

```text
 6 09:12:06.224 npm ERR! ERESOLVE unable to resolve dependency tree
14 09:12:09.347 npm ERR! peer react@"^18.2.0" from react-select-plus@6.1.0
```

- Diagnosis options include "the registry is down" and "the lockfile is corrupted". The right one is that the plugin needs React 18 while the app pins React 17.
- Fix options include `--force` and "delete package-lock.json". The right fix aligns the versions.
- A wrong fix re-runs and stays red at Install deps. The right fix turns all twelve stages green.

## Design notes

- `docs/pipeline.js` is the Pipeline console engine. It is pure and deterministic: stage durations, timestamps and option order come from a hash of the scenario id, so the tests and the browser see the same run. `runPipeline(sc, fixed)` returns the stage states, `buildLog(sc)` dresses the raw log lines for the CI tool, and `options(sc, kind)` shuffles the answer options.
- Pipeline scenarios are written with a small builder (`docs/pc.js`) and live in `docs/batch7.js` to `docs/batch11.js`. Each one carries the tool, the failing stage, the command, the log lines, and the diagnosis and fix options with an explanation for each.
- `docs/sim.js` is the deterministic delivery model behind Delivery metrics. One tick is one minute. Faults are data, and generic release safety (canary, rollback, kill switch) works only where it would in real life.
- `docs/scenarios.js` joins the batches, folds older topics into the new categories and lists the entries removed in the re-centre.
- Tests check every Pipeline console entry: a log with at least one error or warning line, exactly one correct diagnosis and one correct fix, an explanation for every option, the failing stage not passing before the fix and every stage passing after it. They also run every delivery metrics scenario broken and fixed, check every write-up field, unique ids, sources for public incidents, no semicolons and no employer names in prose.
- Logs are realistic but generated for teaching. Host names, account numbers and package names in them are examples.

## Contributing

Yes, please. A good contribution is one red pipeline you have actually debugged, written up in the same format. Read [CONTRIBUTING.md](CONTRIBUTING.md), run `npm test` and `npm run docs`, and open a PR. No employer or customer specifics, public and generic examples only.

## Author

Built by [Vinothsingh Elumalai](https://vinothsingh.com). See also [Resilience Lab](https://github.com/velumal09/resilience-lab).

## License

MIT
