# delivery-lab

[![ci](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/delivery-lab/actions/workflows/ci.yml)

**Learn DevOps by breaking delivery.** 116 delivery failure scenarios and concepts explained in depth, 72 of them runnable with live DORA metrics. Everything between a commit and production: branching, CI, supply chain, artifacts, deploys, database changes, infrastructure as code, GitOps, config and secrets, environments, process and AI-assisted delivery. For each one you get what you see, a plain-words explanation for beginners, a numbered step-by-step timeline, a glossary, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer.

**[Open the live lab](https://velumal09.github.io/delivery-lab/)** or read everything in [SCENARIOS.md](SCENARIOS.md).

Sister project: **[Resilience Lab](https://velumal09.github.io/resilience-lab/)**, learn SRE by breaking things.

## The problem

Everyone says "add a canary and pin your dependencies". Fewer people can say why a canary did not catch a config push, why rollback failed after a migration, why a pinned tag is not a pinned image, or what actually went wrong in the big public delivery incidents. Most delivery lessons are learned the hard way, in production. This lab makes those trade-offs visible in a minute, with no setup, and shows that every safety gate has a cost in lead time.

## Three ways to use it

| Mode | What it is | Good for |
|---|---|---|
| **Learn** | A searchable library of 116 scenarios and concepts. Open one to read the full write-up. Runnable ones have a live console: replay the failure, replay with the fix on, or flip the fix while it runs. | Studying a concept in depth |
| **Fix-it quiz** | You own the pipeline. A random delivery incident starts, the clock runs, the error budget burns or the queue grows. You read the page, flip gates (they act on the live system) and take hints if stuck. Fix it and the graphs recover. You score points for speed, few hints and few wrong guesses. | Testing yourself, interview practice |
| **Sandbox** | No goal. Inject any of 62 faults, turn any of 56 gates and fixes on and off, change the commit rate, team size and prod traffic. | Building intuition |

**Runnable** means the scenario is simulated (live charts, an incident clock, DORA metrics and a fix you can apply). **Explained** means a deep-dive write-up without a simulation. **Public incident** means it is based on a published post-mortem or reputable source and links to it.

## What the console shows

An incident clock (one tick is one minute), a status pill (healthy, incident, mitigating, resolved), prod requests succeeding, the share of a 99.9 percent monthly error budget already burned, and the four DORA metrics live: deployment frequency, lead time for changes, change failure rate and time to restore. Charts show prod success, blast radius and build trust on one side and lead time and queue on the other, with markers for the incident, your fixes and the resolution. Gauges show changes queued, pipeline duration, CI runners, build trust and blast radius (share of the fleet running the bad change), plus an event timeline.

## What is covered

| Topic | Scenarios |
|---|---|
| Source control and branching | long-lived branches and merge hell, force push to main, CODEOWNERS bottleneck, monorepo builds everything, large binaries in git, green pull requests that break main (merge queues), shared library blast radius |
| Continuous integration | flaky tests and alert blindness, slow test suite, poisoned build cache, works locally fails in CI, runner exhaustion, team growth without CI capacity, dependency drift, yanked package, lockfile ignored, copy-pasted pipelines |
| Supply chain and security | compromised unpinned action, typosquatting, committed secrets, secrets in CI logs, over-broad CI tokens, self-hosted runner compromise, unsigned artifacts and admission verification, base image CVEs, over-broad OIDC trust, dependency confusion, SBOMs |
| Artifacts and registries | image tag mutation and digest pinning, registry outage, Docker Hub style rate limits, image bloat, build once and promote, retention deleting running images |
| Deploys and releases | big-bang deploy, canary without automated rollback, canary on the wrong metric, bad readiness probe, partial deploy, flag without a kill switch, hotfix bypassing the pipeline, big-batch releases, Friday deploys, freeze trade-offs, dark launches, progressive delivery, rollback blocked by a migration |
| Database changes | locking migration, backfill overloading the primary, blue/green with a shared database, schema drift, migrations at app startup |
| Infrastructure as code | Terraform drift, stuck state lock, plan replaces a resource, module default change, manual hotfix overwritten, count index shift, destroy in the wrong workspace, provider version drift, secrets in state, monolithic state |
| GitOps and Kubernetes delivery | broken manifest synced to every cluster, Helm values drift, admission webhook blocking deploys, CRD ordering, removed APIs in upgrades, standby cluster drift, kustomize patch mistakes, prune deleting a namespace, self-heal fighting on-call |
| Config and secrets | config pushed everywhere at once, secret rotation breaking clients, expired CI credentials, expired pipeline certificates, config drift |
| Environments | staging not like prod, shared staging contention, test data, ephemeral environment sprawl |
| Delivery observability | deploy markers and change correlation, DORA metrics, release health checks, monitoring the pipeline itself |
| Process and culture | CAB versus automated guardrails, platform as a product, golden paths, ticket ops versus self-service, blameless reviews of failed deploys, you build it you run it, on-call for the pipeline, release toil |
| Cost and scale | CI cost explosion, runner autoscaling without a ceiling, artifact storage growth |
| AI-assisted delivery | AI code passing a quick review, coding agents with admin rights, prompt-injected pipeline agents, AI review false confidence |
| Famous public incidents | Knight Capital 2012, GitLab 2017, AWS S3 2017, Cloudflare 2019 (WAF regex), Facebook 2021, Atlassian 2022, Reddit 2023 (Kubernetes upgrade), Datadog 2023 (OS update), CrowdStrike 2024, xz 2024, tj-actions/changed-files 2025, Cloudflare 2025 (feature file), Azure Front Door 2025, Google Cloud 2025 (policy data), Codecov 2021, SolarWinds 2020, left-pad 2016 |

The public incident entries summarise the published post-mortems in my own words and link to the sources. Where a detail comes only from press reports, the text says so. No numbers are invented.

## Quick start

Open the [live demo](https://velumal09.github.io/delivery-lab/), or run it locally:

```bash
git clone https://github.com/velumal09/delivery-lab
cd delivery-lab
npm test                                 # model and catalog tests, Node 20+
npm run docs                             # regenerate SCENARIOS.md
python3 -m http.server -d docs 8000      # then open http://localhost:8000
```

## Example output

Same team (8 commits an hour, 4 CI runners, a 15 minute pipeline), a few minutes after the break. These numbers come straight from the tests.

| Scenario | Broken | Fixed |
|---|---|---|
| Big-bang deploy of a buggy release | 40% of prod requests succeed | 97% with a canary (only 5% of the fleet sees it) |
| Canary fails but rollback is manual | 5% of the fleet stays on the bad version | 0% with automated rollback |
| Config pushed everywhere at once | 10% (canary and rollback do not help) | 100% with staged config rollout |
| Slow test suite | lead time 2.7 h and growing | 15 min with parallel shards |
| Weekly change board | lead time 3 days | 15 min with automated guardrails |
| Compromised third-party action | 15% build trust | 100% with SHA-pinned actions |
| Locking schema migration | 30% | 100% with expand and contract |

## Design notes

- `docs/sim.js` is a pure, deterministic model. One tick is one minute, there is no randomness, so a scenario always gives the same result and is easy to test. Commits arrive at a steady rate, wait for a CI runner, go through the pipeline and reach a production fleet. Faults are data in `FAULT_TABLE`: each one says which gates remove it and what it does (fail a share of prod requests, block or slow the pipeline, add waiting time, lower build trust, raise the change failure rate). Generic release safety (canary, automated rollback, kill switch) works only where it would in real life, so a canary does not protect you from a config push and rollback does not undo a migration.
- Every gate has a cost. A canary or staged config adds lead time, so the sandbox shows why teams are tempted to skip them.
- `docs/scenarios.js` lists the topics and joins the batch files. `docs/batch1.js` to `docs/batch6.js` hold the entries with every field inline. `docs/labels.js` holds the labels for gates and faults. `docs/app.js` is the UI, plain JavaScript with no build step and no dependencies.
- Runnable scenarios carry their own break, fix, metric and pass or fail thresholds. The tests run every one twice, broken and fixed, and check that the break hurts and the fix works, so the story and the model cannot drift apart. They also check that every entry has all the explanation fields, that ids are unique, that public incidents cite a source, that every gate and fault has a label, and that the prose has no semicolons and no employer names.
- `SCENARIOS.md` is generated from the catalog (`npm run docs`).
- It is a teaching model. It shows the shape of delivery failures and why fixes work. It is not a forecasting tool and the numbers are not predictions.

## Contributing

Yes, please. Anyone can fork the repo and open a pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The short version: pick a delivery failure you have seen or read about in a public post-mortem, write it up in the same format, run `npm test` and `npm run docs`, and open a PR. No employer or customer specifics, public and generic examples only. If you only have an idea, open a "Scenario idea" issue.

## Author

Built by [Vinothsingh Elumalai](https://vinothsingh.com). See also [Resilience Lab](https://github.com/velumal09/resilience-lab).

## License

MIT
