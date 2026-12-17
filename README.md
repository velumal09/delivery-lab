# delivery-lab

[![ci](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml)

Learn DevOps by fixing broken pipelines.

This is a collection of 192 delivery failures. 103 of them are failing CI runs you can open in the browser, read and fix. The rest are written up in the same format, and 55 of those also run in a small delivery simulation. Most are the everyday kind: `npm ci` refusing a stale lockfile, a build killed with exit code 137, `ImagePullBackOff` after a tag mix-up, a Terraform state lock nobody owns.

Live site: <https://velumal09.github.io/delivery-lab/>. Everything is also in [SCENARIOS.md](SCENARIOS.md).

The sister project is [Resilience Lab](https://velumal09.github.io/resilience-lab/). That one is about systems that are already running. This one is about getting changes there.

<!-- DRAFT: Vinoth to edit -->
## Why I built this

I have spent years on call for pipelines and deploys. Most of the outages I saw did not start with hardware or traffic. They started with a change. After I put Resilience Lab out, a few people asked for the same thing for DevOps and CI, so this is that. It is a teaching model built from common failure patterns, not production advice for your setup.
<!-- /DRAFT -->

## How it works

Open an entry marked **Pipeline console**. You get:

- a stage graph from checkout to deploy prod, with the failed stage marked and the later ones skipped
- the log of the failing step, with line numbers and timestamps, dressed as GitHub Actions, Jenkins or GitLab CI output
- a few possible root causes and a few possible fixes

Pick a cause, then a fix, then press **Re-run pipeline**. A wrong fix stays red at the same stage. The right one turns every stage green. The wrong options say why they are wrong. Some of them are the shortcuts people really take, like `--force`, a longer timeout or "just retry".

There are three hints. The first points at the log line to read. The second says what is going on. The third names the fix. Each one costs points.

## Modes

| Mode | What it is |
|---|---|
| Learn | The library. Search by error text (`ERESOLVE`, `137`, `state lock`) or filter by topic. Pipeline entries open the console in a side panel. |
| Fix-it quiz | A random red pipeline and three minutes. You score for speed and for not needing hints. |
| Sandbox | A small delivery simulation. Break something, then turn a gate on and watch lead time, change failure rate and time to restore. |

## What is covered

| Topic | Entries | A few examples |
|---|---|---|
| Build failures | 28 | `ERESOLVE`, lockfile out of sync, pip `ResolutionImpossible`, Maven version conflict, private registry 401, exit 137, `ENOSPC`, CRLF line endings, shallow clones |
| Test failures | 20 | sleeps in tests, shared state, time zones, real network calls, parallel races, `EADDRINUSE`, brittle selectors |
| Pipeline design | 28 | `pull_request_target` with fork code, workflow token 403, concurrency cancelling a deploy, `if` skipping a job, required checks stuck on Expected |
| Docker and images | 17 | no `.dockerignore`, layer order, `exec format error`, `FROM node:latest`, secrets left in a layer, PID 1 and SIGTERM |
| Kubernetes deploy errors | 16 | `ImagePullBackOff`, `CrashLoopBackOff`, Pending, `OOMKilled`, immutable selector, Helm `pending-upgrade`, RBAC forbidden |
| IaC and config management | 19 | state lock, plan wants to replace, `AccessDenied`, `terraform import`, cycles, Ansible idempotence, CloudFormation `UPDATE_ROLLBACK_FAILED` |
| Versioning and release | 5 | duplicate tags, a breaking change shipped as a minor, hotfix never merged back |
| Git workflows | 12 | lockfile merge conflicts, a rebase that dropped commits, signed commits, push protection |
| Supply chain and security | 11 | compromised actions, typosquatting, over-broad tokens, OIDC trust |
| GitOps and Kubernetes delivery | 8 | one bad manifest synced to every cluster, CRD ordering, prune deleting a namespace |
| Deploys and releases | 9 | canary on the wrong metric, kill switches, big batches |
| Process and culture | 10 | change boards versus guardrails, golden paths, ticket ops |
| AI-assisted delivery | 4 | AI-written code, agents with admin rights, prompt injection in CI |
| Public incidents | 5 | xz 2024, tj-actions/changed-files 2025, Codecov 2021, SolarWinds 2020, left-pad 2016 |

The public incidents link to their sources. I only kept ones where the root cause was a build, CI or dependency problem.

## Run it locally

```bash
git clone https://github.com/velumal09/delivery-lab
cd delivery-lab
npm test                                 # Node 20 or newer
npm run docs                             # rebuilds SCENARIOS.md
python3 -m http.server -d docs 8000      # then open http://localhost:8000
```

No build step and no dependencies. It is plain JavaScript served from `docs/`.

## An example

The first Build failures entry is `npm ci` failing in GitHub Actions:

```text
 6 09:12:06.224 npm ERR! ERESOLVE unable to resolve dependency tree
14 09:12:09.347 npm ERR! peer react@"^18.2.0" from react-select-plus@6.1.0
```

The wrong causes on offer include "the registry is down" and "the lockfile is corrupted". The wrong fixes include `--force` and deleting `package-lock.json`. The real problem is a plugin that wants React 18 in an app pinned to React 17, and the fix is to line the versions up.

## How it is put together

- `docs/pipeline.js` builds the fake run. Durations, timestamps and the order of options come from a hash of the entry id, so the tests and the browser always see the same run.
- `docs/batch7.js` to `docs/batch11.js` hold the pipeline entries, written with a small helper in `docs/pc.js`. Older entries are in `docs/batch1.js` to `docs/batch6.js`.
- `docs/sim.js` is the delivery simulation. One tick is one minute and there is no randomness.
- The tests check every pipeline entry's answer key: exactly one right cause and one right fix, a reason on every wrong option, the failing stage red before the fix and all stages green after it. They also run each simulation broken and fixed, check that every write-up is complete and fail on semicolons, em dashes and a list of words that make text sound machine-written.
- The logs are made up for teaching. Host names, account numbers and package names in them are examples.

## Known gaps and ideas

Things that are missing or thin today:

- changelog generation (conventional commits, release notes that drift from what shipped)
- more Maven and Gradle cases: Gradle daemon memory, configuration cache, snapshot dependencies
- Windows runners beyond the one path separator case
- monorepo tools in more depth (Nx, Bazel, Turborepo cache misses)
- Azure DevOps and CircleCI log styles
- a way to bookmark or share a single pipeline entry by URL

Pull requests for any of these are welcome.

## Contributing

The most useful contribution is one red pipeline you have actually debugged, written up in the same format. See [CONTRIBUTING.md](CONTRIBUTING.md). Please keep it generic: no employer, customer or internal names.

Found a mistake in an entry? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new) with the entry id.

## License

MIT. See [CHANGELOG.md](CHANGELOG.md) for what changed and when.
