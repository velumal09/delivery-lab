# Scenario catalog

Generated from `docs/scenarios.js` and the `docs/batch*.js` files. Run `npm run docs` to refresh.

192 scenarios in 14 topics. **103 open in the Pipeline console** of the [live lab](https://velumal09.github.io/delivery-lab/): a failing CI run you read, diagnose and fix. **55 run in the Delivery metrics console** with live DORA numbers. The rest are explained as deep-dive write-ups. **5 are public incidents** with links to their sources.

Every scenario answers the same questions: what you see, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer. Pipeline console entries also show the failing log, the diagnosis options and the fix options. Try them in the lab before reading the answers here. The answers are folded under each log.

Scenarios marked *public incident* are based on the published post-mortems or reputable sources linked in each entry. They are summarised in my own words and stick to what the sources state.

## Index

| Topic | Scenario | Type |
|---|---|---|
| Build failures | [npm ERESOLVE: two packages want different peer versions](#npm-eresolve) | Pipeline console |
| Build failures | [npm ci fails: package.json and the lockfile disagree](#lockfile-out-of-sync) | Pipeline console |
| Build failures | [pip ResolutionImpossible: two libraries pin different versions](#pip-resolver-conflict) | Pipeline console |
| Build failures | [Maven: NoSuchMethodError from a dependency version conflict](#maven-version-conflict) | Pipeline console |
| Build failures | [Private package registry returns 401 in CI](#private-registry-401) | Pipeline console |
| Build failures | [Dependency download fails with a DNS error on self-hosted runners](#dns-fetch-deps) | Pipeline console |
| Build failures | [Compile error on main right after a clean merge](#bad-merge-compile-error) | Pipeline console |
| Build failures | [The runner has a different Node version than the project needs](#wrong-runtime-version) | Pipeline console |
| Build failures | [Build fails because an environment variable is missing in CI](#missing-build-env-var) | Pipeline console |
| Build failures | [Build killed with exit code 137 (out of memory)](#build-oom-137) | Pipeline console |
| Build failures | [No space left on device on the build runner](#runner-disk-full) | Pipeline console |
| Build failures | [The build job hits its timeout and is cancelled](#build-timeout) | Pipeline console |
| Build failures | [Import works on macOS and fails on Linux: file name case](#case-sensitive-path) | Pipeline console |
| Build failures | [Shell script fails with bad interpreter because of CRLF line endings](#crlf-line-endings) | Pipeline console |
| Build failures | [Native module fails to build: missing system libraries](#native-module-build) | Pipeline console |
| Build failures | [The CI cache never hits](#cache-key-never-hits) | Pipeline console |
| Build failures | [The cache restores stale build outputs](#stale-cache-restore) | Pipeline console |
| Build failures | [Generated code was not regenerated](#generated-code-stale) | Pipeline console |
| Build failures | [The build matrix fails on Windows only](#matrix-one-os-fails) | Pipeline console |
| Build failures | [Git submodule is empty in CI](#submodule-not-checked-out) | Pipeline console |
| Build failures | [Shallow clone breaks git describe and versioning](#shallow-clone-versioning) | Pipeline console |
| Build failures | [Git LFS files are pointers in CI](#lfs-not-pulled) | Pipeline console |
| Build failures | [The build only works with a warm cache](#warm-cache-only-build) | Pipeline console |
| Build failures | [A poisoned build cache ships a broken binary](#poisoned-build-cache) | Delivery metrics |
| Build failures | [Works on my machine, fails in CI (nondeterministic builds)](#works-locally-fails-ci) | Delivery metrics |
| Build failures | [Dependency drift: a new minor version changes behaviour](#dependency-drift) | Delivery metrics |
| Build failures | [A yanked package breaks every build](#yanked-package) | Delivery metrics |
| Build failures | [The lockfile is committed but CI ignores it](#lockfile-ignored) | Explained |
| Test failures | [Flaky test: a fixed sleep waits for a background job](#flaky-sleep-test) | Pipeline console |
| Test failures | [Tests pass alone and fail together: shared state](#order-dependent-tests) | Pipeline console |
| Test failures | [A date test fails in CI because the runner is in UTC](#timezone-dst-test) | Pipeline console |
| Test failures | [A unit test calls a real external API](#test-hits-real-api) | Pipeline console |
| Test failures | [Tests race each other when run in parallel](#parallel-test-race) | Pipeline console |
| Test failures | [Test server cannot start: address already in use](#port-in-use) | Pipeline console |
| Test failures | [Integration tests fail: relation does not exist](#test-db-not-migrated) | Pipeline console |
| Test failures | [Snapshot tests updated blindly hide a regression](#snapshot-blind-update) | Pipeline console |
| Test failures | [Coverage gate fails after a large file is added](#coverage-gate-drop) | Pipeline console |
| Test failures | [Mocks pass while the real API changed](#mocks-hide-contract-break) | Pipeline console |
| Test failures | [Integration tests start before the database is ready](#wait-for-dependency) | Pipeline console |
| Test failures | [End-to-end tests break on every UI tweak](#brittle-e2e-selectors) | Pipeline console |
| Test failures | [Test passes locally and fails in CI: missing secret on fork PRs](#ci-only-secret-test) | Pipeline console |
| Test failures | [A test fails only with some random seeds](#random-seed-test) | Pipeline console |
| Test failures | [Floating point comparison fails on another CPU](#float-compare-test) | Pipeline console |
| Test failures | [A test sets an environment variable and breaks later tests](#env-var-pollution) | Pipeline console |
| Test failures | [A test mutates a shared fixture object](#fixture-mutation) | Pipeline console |
| Test failures | [Test shards are unbalanced and one shard takes forever](#test-sharding-imbalance) | Pipeline console |
| Test failures | [Flaky tests teach everyone to press rerun](#flaky-tests) | Delivery metrics |
| Test failures | [The test suite takes over an hour](#slow-test-suite) | Delivery metrics |
| Pipeline design | [pull_request_target runs fork code with secrets](#pull-request-target-pwn) | Pipeline console |
| Pipeline design | [Secret masked in logs but leaked through base64](#secret-leak-base64) | Pipeline console |
| Pipeline design | [Release job gets 403 pushing a tag with GITHUB_TOKEN](#github-token-403) | Pipeline console |
| Pipeline design | [Concurrency group cancels a deploy halfway](#concurrency-cancels-deploy) | Pipeline console |
| Pipeline design | [Deploy job runs before tests finish](#needs-wrong-dependency) | Pipeline console |
| Pipeline design | [Deploy job cannot find the build output](#artifacts-not-passed) | Pipeline console |
| Pipeline design | [An if condition silently skips the deploy](#if-skips-deploy) | Pipeline console |
| Pipeline design | [Path filters leave a required check stuck on Expected](#path-filter-required-check) | Pipeline console |
| Pipeline design | [Self-hosted runner workspace has files from an old job](#dirty-self-hosted-workspace) | Pipeline console |
| Pipeline design | [Runner image update removes a tool the pipeline used](#runner-image-update) | Pipeline console |
| Pipeline design | [CI hits the API rate limit downloading releases](#api-rate-limit-ci) | Pipeline console |
| Pipeline design | [Nightly job runs at the wrong time: cron is in UTC](#cron-utc-surprise) | Pipeline console |
| Pipeline design | [Manual approval gate waits all weekend](#manual-approval-bottleneck) | Pipeline console |
| Pipeline design | [Shared reusable workflow changed and broke every repo](#reusable-workflow-unpinned) | Pipeline console |
| Pipeline design | [Merge queue stalls because checks do not run on queue branches](#merge-queue-required-check) | Pipeline console |
| Pipeline design | [Prod deploy rebuilds the app instead of promoting the tested artifact](#build-vs-deploy-rebuild) | Pipeline console |
| Pipeline design | [Runner exhaustion: jobs wait for hours](#runner-exhaustion) | Delivery metrics |
| Pipeline design | [The team doubles and CI does not](#ci-queue-spike) | Delivery metrics |
| Pipeline design | [Every repository has its own copy of the pipeline](#pipeline-config-sprawl) | Explained |
| Pipeline design | [A long-lived CI credential expires and nothing deploys](#expired-ci-credentials) | Delivery metrics |
| Pipeline design | [An expired certificate stops the pipeline](#expired-cert-pipeline) | Delivery metrics |
| Pipeline design | [Staging does not look like prod](#staging-not-like-prod) | Delivery metrics |
| Pipeline design | [One shared staging environment for twenty teams](#shared-staging-contention) | Delivery metrics |
| Pipeline design | [Tests depend on data that someone else deleted](#test-data-problems) | Explained |
| Pipeline design | [Ephemeral environments that never die](#ephemeral-env-sprawl) | Explained |
| Pipeline design | [The CI bill triples in a quarter](#ci-cost-explosion) | Explained |
| Pipeline design | [Runner autoscaling without a ceiling](#runner-autoscaling-cost) | Explained |
| Pipeline design | [Artifact storage grows forever](#artifact-storage-growth) | Explained |
| Docker and images | [Docker build sends gigabytes of context and copies node_modules](#missing-dockerignore) | Pipeline console |
| Docker and images | [Every code change reinstalls all dependencies in Docker](#layer-cache-busted) | Pipeline console |
| Docker and images | [Multi-stage build: the final image is missing files](#multistage-missing-files) | Pipeline console |
| Docker and images | [Pod rejected: container runs as root](#root-user-policy) | Pipeline console |
| Docker and images | [exec format error: image built for the wrong CPU architecture](#exec-format-error) | Pipeline console |
| Docker and images | [FROM node:latest moved and the build broke](#latest-tag-moved) | Pipeline console |
| Docker and images | [apt-get install fails: package version not found](#apt-unpinned) | Pipeline console |
| Docker and images | [A secret baked into an image layer](#secret-in-layer) | Pipeline console |
| Docker and images | [ENTRYPOINT and CMD combine into a broken command](#entrypoint-cmd-confusion) | Pipeline console |
| Docker and images | [Container ignores SIGTERM and gets killed after 30 seconds](#pid1-signals) | Pipeline console |
| Docker and images | [Image scan blocks the release on a critical CVE](#scan-blocks-critical-cve) | Pipeline console |
| Docker and images | [Someone re-pushed the same tag with different code](#image-tag-mutation) | Delivery metrics |
| Docker and images | [The container registry is down and nothing can deploy](#registry-outage) | Delivery metrics |
| Docker and images | [Public registry rate limits throttle CI](#registry-rate-limit) | Delivery metrics |
| Docker and images | [Bloated images slow every build and every pod start](#image-bloat) | Delivery metrics |
| Docker and images | [Prod runs a different build from the one staging tested](#rebuild-per-environment) | Delivery metrics |
| Docker and images | [A cleanup job deletes images that are still running](#registry-cleanup-in-use) | Explained |
| Kubernetes deploy errors | [ImagePullBackOff: the tag does not exist](#imagepullbackoff-tag) | Pipeline console |
| Kubernetes deploy errors | [ImagePullBackOff: unauthorized from a private registry](#imagepullbackoff-auth) | Pipeline console |
| Kubernetes deploy errors | [CrashLoopBackOff after deploy: missing environment variable](#crashloop-missing-env) | Pipeline console |
| Kubernetes deploy errors | [Rollout stuck: readiness probe fails on the new version](#readiness-probe-failing) | Pipeline console |
| Kubernetes deploy errors | [Pods stay Pending: requests too large to schedule](#pending-unschedulable) | Pipeline console |
| Kubernetes deploy errors | [OOMKilled right after a deploy](#oomkilled-after-deploy) | Pipeline console |
| Kubernetes deploy errors | [ConfigMap changed but pods still use the old config](#configmap-not-rolled) | Pipeline console |
| Kubernetes deploy errors | [kubectl apply fails: field is immutable](#immutable-field-apply) | Pipeline console |
| Kubernetes deploy errors | [Helm says another operation is in progress](#helm-pending-upgrade) | Pipeline console |
| Kubernetes deploy errors | [Helm release in failed state after a bad hook](#helm-failed-release) | Pipeline console |
| Kubernetes deploy errors | [Server-side apply conflict with another field manager](#ssa-field-conflict) | Pipeline console |
| Kubernetes deploy errors | [Deployer service account is forbidden in the namespace](#rbac-forbidden-deployer) | Pipeline console |
| Kubernetes deploy errors | [Kyverno policy rejects the manifest](#admission-policy-rejects) | Pipeline console |
| Kubernetes deploy errors | [PodDisruptionBudget blocks a node drain during cluster upgrade](#pdb-blocks-rollout) | Pipeline console |
| Kubernetes deploy errors | [Rollout fails with ProgressDeadlineExceeded](#progress-deadline-exceeded) | Pipeline console |
| Kubernetes deploy errors | [CreateContainerConfigError: secret not found](#missing-secret-ref) | Pipeline console |
| IaC and config management | [Terraform apply fails with AccessDenied for the pipeline role](#tf-access-denied) | Pipeline console |
| IaC and config management | [Terraform fails because the resource already exists](#tf-import-existing) | Pipeline console |
| IaC and config management | [Terraform reports a dependency cycle](#tf-cycle) | Pipeline console |
| IaC and config management | [Provider major upgrade breaks the plan](#tf-provider-upgrade-break) | Pipeline console |
| IaC and config management | [Ansible playbook is not idempotent and changes every run](#ansible-not-idempotent) | Pipeline console |
| IaC and config management | [Ansible ran against the wrong hosts](#ansible-wrong-inventory) | Pipeline console |
| IaC and config management | [CloudFormation stack stuck in UPDATE_ROLLBACK_FAILED](#cfn-update-rollback-failed) | Pipeline console |
| IaC and config management | [Packer AMI build fails on a provisioning step](#packer-ami-fails) | Pipeline console |
| IaC and config management | [Real infrastructure drifts away from the Terraform code](#terraform-state-drift) | Delivery metrics |
| IaC and config management | [A stuck state lock blocks every infrastructure change](#terraform-state-lock) | Delivery metrics |
| IaC and config management | [A small change in the plan means destroy and recreate](#plan-replaces-resource) | Delivery metrics |
| IaC and config management | [A module upgrade quietly changes a default](#module-upgrade-defaults) | Delivery metrics |
| IaC and config management | [The next apply overwrites last night's manual hotfix](#manual-hotfix-overwritten) | Delivery metrics |
| IaC and config management | [Removing one item from a list recreates everything after it](#count-index-shift) | Delivery metrics |
| IaC and config management | [Destroy runs in the production workspace by mistake](#destroy-wrong-workspace) | Delivery metrics |
| IaC and config management | [A new provider version changes how a resource is read](#provider-version-drift) | Explained |
| IaC and config management | [Secrets sit in plain text in the Terraform state](#secrets-in-state) | Explained |
| IaC and config management | [One giant state file for everything](#monolithic-state) | Explained |
| IaC and config management | [Config drift: every server is a little different](#config-drift) | Explained |
| Versioning and release | [Release fails: tag already exists](#duplicate-tag) | Pipeline console |
| Versioning and release | [A breaking change shipped as a minor version](#semver-breaking-minor) | Pipeline console |
| Versioning and release | [Hotfix shipped on the release branch and regressed later](#hotfix-not-merged-back) | Pipeline console |
| Versioning and release | [Two pipelines produce the same build number](#build-number-collision) | Pipeline console |
| Versioning and release | [Release branch drifted far from main](#release-branch-drift) | Pipeline console |
| Git workflows | [Merge conflict in package-lock.json](#lockfile-merge-conflict) | Pipeline console |
| Git workflows | [A rebase dropped commits from a feature branch](#rebase-gone-wrong) | Pipeline console |
| Git workflows | [Bot cannot push to a protected branch](#protected-branch-blocks) | Pipeline console |
| Git workflows | [Merge blocked: commits must be signed](#signed-commits-required) | Pipeline console |
| Git workflows | [Push rejected: file exceeds the size limit](#large-file-rejected) | Pipeline console |
| Git workflows | [Push blocked: secret detected by push protection](#pre-receive-secret-block) | Pipeline console |
| Git workflows | [Long-lived feature branches and merge hell](#long-lived-branches) | Delivery metrics |
| Git workflows | [A force push wipes history on main](#force-push-main) | Delivery metrics |
| Git workflows | [One code owner blocks every merge](#codeowners-bottleneck) | Delivery metrics |
| Git workflows | [The monorepo builds and tests everything on every change](#monorepo-build-all) | Delivery metrics |
| Git workflows | [Large binaries committed to git slow every clone](#large-binary-git) | Delivery metrics |
| Git workflows | [A shared library change breaks forty services at once](#monorepo-shared-lib-blast) | Explained |
| Supply chain and security | [A third-party CI action is compromised and your pipeline runs it](#unpinned-action-compromised) | Delivery metrics |
| Supply chain and security | [A typosquatted package sneaks into the build](#typosquatting) | Delivery metrics |
| Supply chain and security | [A cloud key is committed to the repository](#secret-committed) | Delivery metrics |
| Supply chain and security | [A debug step prints secrets into CI logs](#secrets-in-ci-logs) | Delivery metrics |
| Supply chain and security | [The CI token can do anything](#overly-broad-ci-token) | Delivery metrics |
| Supply chain and security | [A persistent self-hosted runner is backdoored](#self-hosted-runner-compromise) | Delivery metrics |
| Supply chain and security | [Nobody can prove an image came from your pipeline](#unsigned-artifacts) | Delivery metrics |
| Supply chain and security | [Old base images carry hundreds of known vulnerabilities](#base-image-cves) | Delivery metrics |
| Supply chain and security | [The cloud role trusts every branch and every fork](#oidc-trust-too-broad) | Explained |
| Supply chain and security | [Dependency confusion: the public package wins](#dependency-confusion) | Explained |
| Supply chain and security | [A new vulnerability is announced and nobody knows where the library is](#sbom-missing) | Explained |
| GitOps and Kubernetes delivery | [GitOps syncs a broken manifest to every cluster at once](#gitops-broken-manifest) | Delivery metrics |
| GitOps and Kubernetes delivery | [Helm values in prod drift from staging](#helm-values-drift) | Delivery metrics |
| GitOps and Kubernetes delivery | [A failing admission webhook blocks every deploy](#admission-webhook-blocks-deploys) | Delivery metrics |
| GitOps and Kubernetes delivery | [Custom resources are applied before their CRD exists](#crd-upgrade-ordering) | Delivery metrics |
| GitOps and Kubernetes delivery | [A cluster upgrade removes an API your manifests still use](#k8s-upgrade-removed-api) | Delivery metrics |
| GitOps and Kubernetes delivery | [A kustomize patch silently applies to the wrong objects](#kustomize-overlay-mistake) | Explained |
| GitOps and Kubernetes delivery | [Pruning deletes a namespace and everything inside it](#namespace-deletion-cascade) | Explained |
| GitOps and Kubernetes delivery | [On-call scales up by hand and GitOps scales it back down](#argo-self-heal-fight) | Explained |
| Deploys and releases | [The canary catches it and then waits for a human](#no-automated-rollback) | Delivery metrics |
| Deploys and releases | [The canary watches CPU while users get errors](#canary-wrong-metric) | Delivery metrics |
| Deploys and releases | [The deploy missed one server and old code woke up](#partial-deploy) | Delivery metrics |
| Deploys and releases | [The new feature has a flag but no way to turn it off fast](#flag-without-kill-switch) | Delivery metrics |
| Deploys and releases | [The hotfix skipped the pipeline and broke something else](#hotfix-bypasses-pipeline) | Delivery metrics |
| Deploys and releases | [A quarterly release ships three months of changes at once](#big-batch-release) | Delivery metrics |
| Deploys and releases | [Progressive delivery: rings, percentages and automatic gates](#progressive-delivery) | Explained |
| Deploys and releases | [Staging and prod schemas have drifted apart](#schema-drift-envs) | Explained |
| Deploys and releases | [Every deploy runs migrations at startup](#migration-coupled-to-deploy) | Explained |
| Process and culture | [Nobody can tell which deploy broke prod](#deploy-without-markers) | Delivery metrics |
| Process and culture | [Measuring delivery with DORA metrics](#dora-metrics) | Explained |
| Process and culture | [The deploy is green but the release is broken](#release-health-checks) | Explained |
| Process and culture | [Nobody monitors the pipeline itself](#pipeline-observability) | Explained |
| Process and culture | [A weekly change board approves every deploy](#cab-vs-guardrails) | Delivery metrics |
| Process and culture | [The platform team builds tools nobody uses](#platform-as-product) | Explained |
| Process and culture | [Every team builds its own pipeline from scratch](#golden-paths) | Explained |
| Process and culture | [Every infrastructure request is a ticket and a wait](#ticket-ops) | Explained |
| Process and culture | [Nobody is on call for the pipeline](#pipeline-on-call) | Explained |
| Process and culture | [Release managers spend days on manual release steps](#delivery-toil) | Explained |
| AI-assisted delivery | [AI-generated code looks right and passes a quick review](#ai-code-passes-review) | Delivery metrics |
| AI-assisted delivery | [A coding agent has admin rights to production](#agent-broad-permissions) | Delivery metrics |
| AI-assisted delivery | [A prompt injection in an issue makes the CI agent leak secrets](#prompt-injected-pipeline) | Delivery metrics |
| AI-assisted delivery | [An AI reviewer approves and humans stop looking](#ai-review-false-confidence) | Explained |
| Famous public incidents | [xz 2024: a backdoor hidden in release tarballs](#xz-backdoor-2024) | Explained |
| Famous public incidents | [tj-actions/changed-files 2025: a popular GitHub Action was compromised](#tj-actions-2025) | Delivery metrics |
| Famous public incidents | [Codecov 2021: a modified uploader script exfiltrated CI secrets](#codecov-2021) | Explained |
| Famous public incidents | [SolarWinds 2020: a compromised build system shipped signed malware](#solarwinds-2020) | Explained |
| Famous public incidents | [left-pad 2016: an unpublished package broke builds everywhere](#left-pad-2016) | Delivery metrics |

---

## Build failures

<a id="npm-eresolve"></a>
### npm ERESOLVE: two packages want different peer versions

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.221 ##[group]Run npm ci
  2 09:12:04.047 npm ci
  3 09:12:04.814 shell: /usr/bin/bash -e {0}
  4 09:12:05.042 ##[endgroup]
  5 09:12:05.581 npm ERR! code ERESOLVE
  6 09:12:06.224 npm ERR! ERESOLVE unable to resolve dependency tree
  7 09:12:06.863 npm ERR!
  8 09:12:07.381 npm ERR! While resolving: web-app@3.4.0
  9 09:12:07.406 npm ERR! Found: react@17.0.2
 10 09:12:07.753 npm ERR! node_modules/react
 11 09:12:08.309 npm ERR!   react@"^17.0.2" from the root project
 12 09:12:08.383 npm ERR!
 13 09:12:08.570 npm ERR! Could not resolve dependency:
 14 09:12:09.347 npm ERR! peer react@"^18.2.0" from react-select-plus@6.1.0
 15 09:12:10.142 npm ERR! node_modules/react-select-plus
 16 09:12:10.449 npm ERR!   react-select-plus@"^6.1.0" from the root project
 17 09:12:10.660 npm ERR! Fix the upstream dependency conflict, or retry with --force or --legacy-peer-deps
 18 09:12:11.186 npm ERR! A complete log of this run can be found in /home/runner/.npm/_logs/2026-01-14T09_12_41_088Z-debug-0.log
 19 09:12:11.592 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** react-select-plus 6.1.0 needs react 18 as a peer but the app pins react 17. The "Could not resolve dependency" block in the log names both the peer and the version npm found.
- Wrong: The npm registry is down. A registry outage gives network errors like ETIMEDOUT or 503, not a resolution error.
- Wrong: The lockfile is corrupted. A corrupted lockfile fails to parse. This log shows npm resolving versions and finding a real conflict.
- Wrong: Node is too old for npm ci. The resolver ran and gave a specific peer conflict, so the runtime is not the problem.

**Fix.**

- **Right:** Pin react-select-plus to the last 5.x release that supports react 17, or upgrade react and the plugin together. Aligning the versions removes the conflict and keeps the tree honest.
- Wrong: Add --force to npm ci. Force installs a tree npm knows is wrong. The plugin may then crash at runtime.
- Wrong: Delete package-lock.json and run npm install. The conflict is in the declared ranges, so a fresh lock hits the same error and loses your pins.
- Wrong: Clear the npm cache in CI. The cache only stores downloaded tarballs. It has nothing to do with peer ranges.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A single dependency upgrade that raised a peer requirement. | Related packages were upgraded one at a time with no check that their peer ranges still agreed. | Read the resolver output. It usually names the exact pair that disagrees. |

**In plain words.** Some libraries are plugins for a bigger library and say which versions of it they work with. If one plugin needs version 18 and your app has version 17, npm refuses to guess and stops. The error message lists both sides.

**Step by step.**

1. A developer bumps one plugin to its latest version
2. The new plugin needs the next major of the framework
3. CI runs npm ci on a clean runner
4. npm finds two incompatible peer requirements and stops
5. The engineer reads the ERESOLVE block and aligns versions

**Key terms.** Peer dependency: A package your dependency expects you to install yourself in a compatible version ERESOLVE: The npm error code for an impossible dependency tree

**What you see.** npm install fails with 'ERESOLVE unable to resolve dependency tree'. It worked last week and nobody touched package.json except a single upgrade.

**Why it happens.** npm 7 and later install peer dependencies and refuse a tree where two packages need incompatible versions of the same peer. One upgrade pulled in a plugin that wants the next major of a framework the app still pins.

**How to confirm it.** Read the ERESOLVE block. It names the package that wants the peer, the version it wants and the version found. npm explain on the peer shows who asked for what.

**Going deeper (advanced).** The flag legacy-peer-deps restores npm 6 behaviour and skips peer installation, and force accepts a broken tree. Both are escape hatches. Overrides in package.json can pin a transitive version on purpose, which is safer because it is explicit and reviewed. Group framework and plugin upgrades in one pull request.

**Fix now.** Pin the plugin to the last version that supports your framework major, or upgrade the framework too.

**Fix for good.** Upgrade related packages together with a dependency bot group. Avoid legacy-peer-deps as a permanent setting because it hides real conflicts.

**Trade-offs.** Forcing the install gets you green today and a runtime crash later if the versions really are incompatible.

> **Say it in an interview.** I read the ERESOLVE block before touching anything. It names both sides of the conflict, usually a plugin that wants the next major of its host. Then I line the versions up. I do not reach for --legacy-peer-deps unless I can say why it is safe.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20npm-eresolve).

<a id="lockfile-out-of-sync"></a>
### npm ci fails: package.json and the lockfile disagree

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.350 ##[group]Run npm ci
  2 09:12:03.891 npm ci
  3 09:12:04.278 shell: /usr/bin/bash -e {0}
  4 09:12:04.723 ##[endgroup]
  5 09:12:05.429 npm ERR! code EUSAGE
  6 09:12:06.072 npm ERR!
  7 09:12:06.244 npm ERR! `npm ci` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync. Please update your lock file with `npm install` before continuing.
  8 09:12:06.928 npm ERR!
  9 09:12:07.423 npm ERR! Missing: zod@3.23.8 from lock file
 10 09:12:07.677 npm ERR!
 11 09:12:08.219 npm ERR! Clean install a project
 12 09:12:09.075 npm ERR! Usage:
 13 09:12:09.673 npm ERR! npm ci
 14 09:12:10.099 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The pull request changed package.json but did not include the updated package-lock.json. The log says 'Missing: zod@3.23.8 from lock file', which only happens when the lock lags the manifest.
- Wrong: zod was unpublished from npm. An unpublished package gives a 404 or E404, not a sync error.
- Wrong: npm ci is the wrong command and CI should use npm install. npm ci is correct for CI. It caught a real problem.
- Wrong: The runner has an old npm without zod support. npm does not need support for individual packages. It is a lockfile check.

**Fix.**

- **Right:** Run npm install locally and commit the updated package-lock.json. The lockfile then lists zod and npm ci passes with exact versions.
- Wrong: Change the CI step to npm install. That hides the problem and lets CI resolve new versions on every run.
- Wrong: Add zod to devDependencies as well. It is still missing from the lockfile, so npm ci fails the same way.
- Wrong: Delete the lockfile from the repository. Without a lockfile npm ci refuses to run at all and builds lose reproducibility.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manifest change pushed without the matching lockfile. | Nothing checked that the lockfile was committed with every manifest change. | The lockfile is part of the change. Commit it every time the manifest moves. |

**In plain words.** package.json says roughly which libraries you want. The lockfile says exactly which versions you got. CI uses the exact list so every build is the same. If you change the wish list but not the exact list, CI stops and asks you to make them agree.

**Step by step.**

1. A developer adds a new dependency to package.json
2. Their local npm install updates the lockfile
3. Only package.json is staged and committed
4. CI runs npm ci, which checks both files
5. npm stops with a sync error and the developer commits the lockfile

**Key terms.** npm ci: A strict install that uses only the lockfile and fails on mismatch Lockfile: The file that records the exact version of every installed package

**What you see.** CI fails at install with a message that package.json and package-lock.json are not in sync. It installs fine on the laptop of the person who made the change.

**Why it happens.** npm ci installs exactly what the lockfile says and refuses to run if package.json asks for something the lockfile lacks. The developer edited package.json, ran npm install locally which updated their lockfile, and then forgot to commit it.

**How to confirm it.** The error lists the missing or invalid packages. git diff shows package.json changed in the pull request but package-lock.json did not.

**Going deeper (advanced).** Yarn and pnpm have the same idea through the immutable and frozen-lockfile flags. In monorepos with workspaces, a change in one package can need lockfile changes at the root. A bot that rebases dependency pull requests must also regenerate the lockfile or they all fail this check.

**Fix now.** Run npm install locally, commit the updated lockfile and push.

**Fix for good.** Add a pre-commit hook or a CI check that fails early when the lockfile is stale. Keep npm ci in CI because it is the strict mode you want.

**Trade-offs.** Switching CI to npm install makes the error vanish and silently resolves new versions, which is how builds drift.

> **Say it in an interview.** Commit the lockfile. npm ci is doing its job.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20lockfile-out-of-sync).

<a id="pip-resolver-conflict"></a>
### pip ResolutionImpossible: two libraries pin different versions

*Pipeline console.* GitLab CI, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.214 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.708 Preparing the "docker" executor
  3 09:12:04.200 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.485 Executing "step_script" stage of the job script
  5 09:12:05.013 $ pip install -r requirements.txt
  6 09:12:05.363 Collecting requests==2.32.3
  7 09:12:06.027   Using cached requests-2.32.3-py3-none-any.whl (64 kB)
  8 09:12:06.203 Collecting legacy-cloud-sdk==1.8.0
  9 09:12:07.020   Downloading legacy_cloud_sdk-1.8.0-py3-none-any.whl (212 kB)
 10 09:12:07.763 INFO: pip is looking at multiple versions of legacy-cloud-sdk to determine which version is compatible with other requirements.
 11 09:12:08.287 ERROR: Cannot install -r requirements.txt (line 4) and -r requirements.txt (line 9) because these package versions have conflicting dependencies.
 12 09:12:08.355 
 13 09:12:09.041 The conflict is caused by:
 14 09:12:09.629     httpx-retry 0.9.2 depends on urllib3>=2.0
 15 09:12:10.211     legacy-cloud-sdk 1.8.0 depends on urllib3<2.0
 16 09:12:11.063 
 17 09:12:11.508 To fix this you could try to:
 18 09:12:12.403 1. loosen the range of package versions you've specified
 19 09:12:12.723 2. remove package versions to allow pip to attempt to solve the dependency conflict
 20 09:12:12.863 
 21 09:12:13.099 ERROR: ResolutionImpossible: for help visit https://pip.pypa.io/en/latest/topics/dependency-resolution/#dealing-with-dependency-conflicts
 22 09:12:13.240 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** legacy-cloud-sdk needs urllib3 below 2 while httpx-retry needs urllib3 2 or higher. The conflict lines show both constraints on urllib3.
- Wrong: PyPI is unreachable from the runner. Packages downloaded fine. The failure is in resolution, after the downloads.
- Wrong: The Python version on the runner is too new. A Python version problem names Requires-Python, which does not appear here.
- Wrong: requirements.txt has a syntax error. pip parsed the file and read lines 4 and 9 successfully.

**Fix.**

- **Right:** Choose a legacy-cloud-sdk release that allows urllib3 2, or replace it, and lock the resolved tree. Once the ranges overlap, pip finds a single urllib3 version.
- Wrong: Install with --no-deps. pip then skips the check and one of the libraries breaks at runtime with the wrong urllib3.
- Wrong: Pin urllib3==1.26.18 at the top of the file. httpx-retry still requires 2.0 or newer, so the conflict remains.
- Wrong: Upgrade pip on the runner. The new resolver is what correctly found the conflict. A newer pip reports the same thing.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Adding a library whose pins clash with an existing one. | Top-level requirements without a locked, resolved tree, so conflicts appear only at install time in CI. | Resolve and lock the whole tree on purpose instead of letting CI discover conflicts. |

**In plain words.** Python libraries say which versions of other libraries they need. If library A needs urllib3 below 2 and library B needs urllib3 2 or higher, no single version makes both happy. pip stops and tells you who wants what.

**Step by step.**

1. A developer adds a new SDK to requirements.txt
2. The SDK needs urllib3 below version 2
3. The existing HTTP client needs urllib3 2 or newer
4. pip in CI cannot find a version that satisfies both
5. The engineer picks an SDK release with a wider range

**Key terms.** Resolver: The part of pip that chooses versions that satisfy every requirement Constraint: A version range a package declares, like below 2.0

**What you see.** pip install -r requirements.txt fails with ResolutionImpossible after someone added a new library. The error lists two packages and their requirements.

**Why it happens.** The pip resolver refuses to install a set where requirements contradict. The new library pins an older urllib3 while the HTTP client already in the file needs a newer one.

**How to confirm it.** Read the conflict lines. pip prints which package requires which range. pipdeptree on a working environment shows the current tree.

**Going deeper (advanced).** pip backtracks through versions to find a solution, which can take a very long time on large trees, so a timeout can look like a hang. Lock tools resolve once and store hashes. A constraints file can cap transitive versions across many services in one place.

**Fix now.** Pick versions that agree. Often an older release of the new library or a newer release of the old one has compatible ranges.

**Fix for good.** Use a lock tool such as pip-tools, Poetry or uv so the full tree is resolved once, committed and reviewed. Upgrade in groups.

**Trade-offs.** Installing with no-deps skips the check and moves the conflict to runtime.

> **Say it in an interview.** ResolutionImpossible means the declared ranges cannot all be true. I read the two constraints and find versions that agree, then lock the full tree.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pip-resolver-conflict).

<a id="maven-version-conflict"></a>
### Maven: NoSuchMethodError from a dependency version conflict

*Pipeline console.* Jenkins, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.660 [Pipeline] stage
  2 09:12:03.845 [Pipeline] { (Unit tests)
  3 09:12:04.552 [Pipeline] sh
  4 09:12:05.139 + mvn -B verify
  5 09:12:05.178 [INFO] --- surefire:3.2.5:test (default-test) @ orders-service ---
  6 09:12:05.575 [INFO] Running com.example.orders.OrderMapperTest
  7 09:12:06.221 [ERROR] Tests run: 6, Failures: 0, Errors: 3, Skipped: 0, Time elapsed: 0.412 s <<< FAILURE! -- in com.example.orders.OrderMapperTest
  8 09:12:06.285 [ERROR] com.example.orders.OrderMapperTest.mapsDates -- Time elapsed: 0.031 s <<< ERROR!
  9 09:12:06.621 java.lang.NoSuchMethodError: 'com.fasterxml.jackson.databind.cfg.MapperBuilder com.fasterxml.jackson.databind.json.JsonMapper$Builder.enable(com.fasterxml.jackson.core.StreamReadFeature[])'
 10 09:12:07.250 	at com.example.orders.OrderMapper.<init>(OrderMapper.java:22)
 11 09:12:07.843 	at com.example.orders.OrderMapperTest.mapsDates(OrderMapperTest.java:18)
 12 09:12:08.679 [INFO]
 13 09:12:08.919 [WARNING] Dependency convergence rules are not configured
 14 09:12:09.650 [INFO] jackson-databind:2.9.10 (omitted 2.17.1 for conflict, nearer: report-lib:4.2.0)
 15 09:12:10.101 [ERROR] Tests run: 41, Failures: 0, Errors: 3, Skipped: 0
 16 09:12:10.759 [INFO] BUILD FAILURE
 17 09:12:11.143 [Pipeline] }
 18 09:12:11.225 ERROR: script returned exit code 1
 19 09:12:11.310 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Maven chose jackson-databind 2.9 from report-lib instead of 2.17, so a newer method is missing at runtime. The log shows 2.17.1 omitted for conflict and NoSuchMethodError in Jackson.
- Wrong: The test has a logic bug in date mapping. A logic bug gives an assertion failure, not a missing method.
- Wrong: The JDK on the agent is too old. A JDK mismatch gives UnsupportedClassVersionError, not a missing Jackson method.
- Wrong: The Maven local repository is corrupted. Corruption shows as invalid jar or checksum errors. Here a valid older jar was chosen on purpose.

**Fix.**

- **Right:** Import the Jackson BOM in dependencyManagement and add the Enforcer convergence rule. Every module then gets 2.17 and future conflicts fail clearly.
- Wrong: Mark the failing tests as ignored. Production code would hit the same NoSuchMethodError at runtime.
- Wrong: Run mvn clean before verify. Clean does not change which version mediation picks.
- Wrong: Downgrade the app's Jackson code to the 2.9 API. That moves the app backwards and still leaves two versions fighting.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new dependency that transitively pulls an older Jackson. | No managed versions or convergence rule, so mediation silently chose a version the code was not built for. | Let the build enforce one version per library instead of trusting nearest-wins. |

**In plain words.** Java projects often get the same library through several paths in different versions. Maven keeps only one. If it keeps an older one, code that expects a newer method fails when it runs, even though it compiled.

**Step by step.**

1. A team adds a new reporting library
2. It depends on an older jackson-databind
3. Maven picks that older version because it is nearer in the tree
4. Tests call a method that only exists in the newer version
5. The JVM throws NoSuchMethodError and the team pins Jackson with a BOM

**Key terms.** Dependency mediation: How Maven chooses one version when several are requested BOM: Bill of materials, a POM that fixes versions for a family of libraries

**What you see.** The build compiles but unit tests fail with java.lang.NoSuchMethodError in a Jackson class. Nobody changed the code that calls Jackson.

**Why it happens.** Maven picks one version of each artifact using nearest-wins mediation. A new library brought an older jackson-databind closer to the root than the one the app expects. Code compiled against the newer API now runs against the older jar.

**How to confirm it.** mvn dependency:tree with -Dverbose shows which version was chosen and which were omitted for conflict. Look for the class named in the error.

**Going deeper (advanced).** Gradle chooses the highest version by default, so the same project can behave differently in each tool. The Enforcer rules dependencyConvergence and requireUpperBoundDeps catch this class early. Shaded jars can hide copies of a library inside another jar, which dependency:tree does not show.

**Fix now.** Pin jackson-databind in dependencyManagement, or import the Jackson BOM so all modules agree.

**Fix for good.** Use BOMs for families of libraries and the Maven Enforcer plugin with dependencyConvergence so conflicts fail the build with a clear message.

**Trade-offs.** Excluding transitive jars by hand works but is fragile. A BOM or managed version is easier to keep correct.

> **Say it in an interview.** NoSuchMethodError at test time after a dependency change means version mediation picked an older jar. I check dependency:tree and manage the version with a BOM.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20maven-version-conflict).

<a id="private-registry-401"></a>
### Private package registry returns 401 in CI

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.215 ##[group]Run npm ci
  2 09:12:03.336 npm ci
  3 09:12:03.778 shell: /usr/bin/bash -e {0}
  4 09:12:04.548 ##[endgroup]
  5 09:12:05.052 npm WARN config //npm.internal.example.com/:_authToken: ${NPM_INTERNAL_TOKEN} is empty
  6 09:12:05.669 npm http fetch GET 200 https://registry.npmjs.org/lodash 112ms (cache hit)
  7 09:12:05.930 npm http fetch GET 200 https://registry.npmjs.org/express 98ms (cache hit)
  8 09:12:06.310 npm http fetch GET 401 https://npm.internal.example.com/@acme%2fui-kit 41ms
  9 09:12:06.593 npm ERR! code E401
 10 09:12:07.096 npm ERR! Unable to authenticate, need: Bearer realm="internal", Basic realm="internal"
 11 09:12:07.299 npm ERR! A complete log of this run can be found in /home/runner/.npm/_logs/2026-01-14T09_12_09_212Z-debug-0.log
 12 09:12:08.176 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The NPM_INTERNAL_TOKEN variable is empty in CI, so the private registry rejects the request. The warning says the token is empty and only the private scope gets 401.
- Wrong: The private registry is down. A down registry gives timeouts or 5xx. It answered 401 in 41 ms.
- Wrong: The ui-kit package was deleted. A deleted package gives 404, not an authentication challenge.
- Wrong: Public npm is rate limiting the runner. Public packages returned 200 in the same run.

**Fix.**

- **Right:** Set NPM_INTERNAL_TOKEN from a CI secret in the install step env. The .npmrc then sends a valid token and the private scope downloads.
- Wrong: Commit a personal token into .npmrc. It works and leaks a credential to everyone who can read the repository.
- Wrong: Point the @acme scope at the public registry. The private packages do not exist there, or worse, someone else's package with that name does.
- Wrong: Add a retry loop around npm ci. A missing credential fails every time, so retries only waste minutes.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new CI pipeline, a rotated token or a renamed secret. | Builds depended on a credential that existed on laptops but was not provisioned for CI. | Make CI the reference environment for credentials, not a developer laptop. |

**In plain words.** Companies often keep private packages in their own registry that needs a password. Your laptop has that password saved. The CI machine is new every time and only knows secrets you give it. Without the token, the registry says 401, which means who are you.

**Step by step.**

1. The project .npmrc points the company scope at a private registry
2. Developers have a token in their home directory
3. A new workflow runs npm ci without exporting the token
4. The registry answers 401 for every private package
5. The team wires the CI secret into the expected variable

**Key terms.** 401 Unauthorized: The server does not know who you are because credentials are missing or invalid Scope: A prefix like @acme that maps packages to a registry

**What you see.** Install fails with 401 Unauthorized for the company's internal scope only. Public packages download fine. It works on developer laptops.

**Why it happens.** Laptops have a personal token in a user-level .npmrc. CI has no such file. The project .npmrc points the scope at the private registry and expects a token from an environment variable that the workflow never sets, or the token has expired.

**How to confirm it.** Check the status code and the URL in the error. A 401 on the private scope only means missing or bad credentials. Look at the CI secret, its expiry and whether the step exports it.

**Going deeper (advanced).** A 403 is different from a 401. 403 means the server knows you but you lack permission, for example a token without read access to that package. Many registries also return 404 for private packages to unauthorised users. Always check which status you got before changing anything.

**Fix now.** Pass the registry token from a CI secret into the variable that .npmrc reads, then rerun.

**Fix for good.** Use a short-lived token from the platform, such as the built-in workflow token for a package registry on the same host, or OIDC. Document the variable name next to .npmrc.

**Trade-offs.** Committing a token in .npmrc fixes CI today and leaks it to everyone with repository access.

> **Say it in an interview.** A 401 for one scope with public packages working means auth, not network. I check which variable the npmrc expects and that CI provides it.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20private-registry-401).

<a id="dns-fetch-deps"></a>
### Dependency download fails with a DNS error on self-hosted runners

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.588 ##[group]Run npm ci
  2 09:12:04.123 npm ci
  3 09:12:04.924 shell: /usr/bin/bash -e {0}
  4 09:12:05.131 ##[endgroup]
  5 09:12:06.021 Runner name: 'self-hosted-linux-07'
  6 09:12:06.113 Runner group name: 'build-private'
  7 09:12:07.026 npm http fetch GET 200 https://registry.npmjs.org/react 2311ms (cache revalidated)
  8 09:12:07.560 npm WARN fetch retry 1 of 2 GET https://registry.npmjs.org/webpack attempt failed: getaddrinfo EAI_AGAIN registry.npmjs.org
  9 09:12:08.240 npm WARN fetch retry 2 of 2 GET https://registry.npmjs.org/webpack attempt failed: getaddrinfo EAI_AGAIN registry.npmjs.org
 10 09:12:08.888 npm ERR! code EAI_AGAIN
 11 09:12:09.516 npm ERR! syscall getaddrinfo
 12 09:12:10.307 npm ERR! errno EAI_AGAIN
 13 09:12:10.594 npm ERR! request to https://registry.npmjs.org/webpack failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org
 14 09:12:11.134 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The runner's DNS resolver is timing out when looking up the registry host. getaddrinfo EAI_AGAIN is a temporary name resolution failure on the runner side.
- Wrong: webpack was removed from npm. A removed package gives 404. Here the host name never resolved.
- Wrong: The lockfile points to a wrong version of webpack. The request never reached the registry, so the version does not matter yet.
- Wrong: The npm cache is full. A full disk gives ENOSPC, not a DNS error.

**Fix.**

- **Right:** Fix the runner resolver path or use a caching resolver and an internal mirror. Reliable resolution makes installs stop failing at random.
- Wrong: Increase npm fetch retries to 10. Retries hide the symptom and add minutes while the resolver is still sick.
- Wrong: Switch the registry URL to http. DNS happens before the protocol choice, and http removes transport security.
- Wrong: Run npm install instead of npm ci. Both commands need DNS to download packages.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Resolver overload on the private network during a busy hour. | Build runners depended on a single unmonitored resolver to reach public registries. | Builds have network dependencies too. Monitor them like any service. |

**In plain words.** Before a computer downloads anything it asks a DNS server for the address of the site. If the DNS server is too busy or broken, the question gets no answer. The install fails even though the package site itself is fine.

**Step by step.**

1. Self-hosted runners use the office network resolver
2. The resolver is overloaded at peak hours
3. npm cannot resolve registry.npmjs.org in time
4. Some builds fail with EAI_AGAIN and others pass
5. The team adds a caching resolver and a package mirror

**Key terms.** DNS: The system that turns host names into IP addresses EAI_AGAIN: A temporary name resolution failure, usually a timeout

**What you see.** Builds on the self-hosted pool fail at install with getaddrinfo EAI_AGAIN. Hosted runners pass. The failures come and go.

**Why it happens.** The self-hosted runners use a resolver inside the private network that is overloaded or cannot forward public names. EAI_AGAIN means the lookup did not get an answer in time, not that the name is wrong.

**How to confirm it.** Run nslookup or dig for the registry host from a runner. Compare resolver settings in /etc/resolv.conf between pools. Check the resolver's error rate.

**Going deeper (advanced).** ENOTFOUND means the resolver answered that the name does not exist, which points to a typo, a split horizon or a missing record. EAI_AGAIN points to the resolver path. Containers inherit the host resolver unless configured, so a Docker build step can fail differently from the host step.

**Fix now.** Point runners at a healthy resolver or route installs through an internal mirror that resolves reliably.

**Fix for good.** Monitor DNS from runners, use a local caching resolver on each runner host and proxy dependencies through a mirror inside the network.

**Trade-offs.** Hardcoding IP addresses in hosts files breaks when the registry's addresses change.

> **Say it in an interview.** EAI_AGAIN is a temporary DNS failure. When it hits one runner pool and not another, I check that pool's resolver path, and long term I put a mirror in front of public registries.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20dns-fetch-deps).

<a id="bad-merge-compile-error"></a>
### Compile error on main right after a clean merge

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.372 ##[group]Run npm run build
  2 09:12:04.205 npm run build
  3 09:12:04.888 shell: /usr/bin/bash -e {0}
  4 09:12:05.568 ##[endgroup]
  5 09:12:06.412 > web-app@3.4.0 build
  6 09:12:06.656 > tsc -p tsconfig.build.json && vite build
  7 09:12:07.326 
  8 09:12:07.354 src/pages/Profile.tsx:41:26 - error TS2304: Cannot find name 'getUser'.
  9 09:12:08.052 
 10 09:12:08.698 41   const user = await getUser(session.userId)
 11 09:12:09.302                             ~~~~~~~
 12 09:12:10.174 
 13 09:12:10.720 Found 1 error in src/pages/Profile.tsx:41
 14 09:12:11.362 git log -1 --format=%s
 15 09:12:11.815 Merge pull request #2318 from team/profile-page
 16 09:12:12.245 ##[error]Process completed with exit code 2.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A merged pull request calls getUser, which another pull request renamed, and the combination was never built. The error is a missing name in code from a fresh merge commit.
- Wrong: TypeScript was upgraded and is stricter. A stricter compiler gives new kinds of errors, not a missing function name.
- Wrong: The build cache is stale. tsc reported a real missing symbol in source, not a cache artifact.
- Wrong: A dependency removed getUser. getUser is a local function in the app, renamed in a recent pull request.

**Fix.**

- **Right:** Update the new call to fetchUser and enable a merge queue for main. The build passes now and future merges are tested together.
- Wrong: Rerun the workflow. The code is wrong, so a rerun fails the same way.
- Wrong: Add a ts-ignore comment on the line. The call would fail at runtime because the function does not exist.
- Wrong: Revert both pull requests. Reverting one is enough and the merge queue prevents the repeat.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Two compatible-looking pull requests merged close together. | CI validated each change against an outdated base, never the merged result. | Build what will land, not what was proposed. |

**In plain words.** When two people change code at the same time, git can often combine their work without complaint. But it only checks text, not meaning. If one person renamed something the other just started using, the combined code does not compile.

**Step by step.**

1. Pull request A renames getUser to fetchUser
2. Pull request B adds a new call to getUser
3. Both pass CI against the same old main
4. Both merge within minutes
5. The main build fails with cannot find name getUser

**Key terms.** Merge queue: A system that builds each change on top of the latest main before merging it Semantic conflict: A conflict in meaning that git cannot see as a text conflict

**What you see.** main fails to compile with a type error in a file nobody touched in the last merge. Both merged pull requests were green.

**Why it happens.** Two pull requests were tested against an old main. One renamed a function, the other added a new call to the old name. git merged both without text conflicts, so the combined code had never been compiled.

**How to confirm it.** The failing commit is a merge. The error names a symbol that a recent pull request renamed. Building either parent commit alone works.

**Going deeper (advanced).** Compiled and typed languages surface semantic conflicts at build time, which is the lucky case. In dynamic languages the same conflict may only fail at runtime in a rarely used path. That is one more reason to test the merged result.

**Fix now.** Push a small fix that updates the new call to the new name, or revert the later merge.

**Fix for good.** Use a merge queue or require branches to be up to date before merging so the combined code is built before it lands.

**Trade-offs.** A merge queue adds a few minutes per merge. That is far cheaper than a red main blocking everyone.

> **Say it in an interview.** Two green pull requests can produce a red main because each was tested against a stale base. A merge queue builds the real result before it lands.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20bad-merge-compile-error).

<a id="wrong-runtime-version"></a>
### The runner has a different Node version than the project needs

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.765 ##[group]Run npm run build
  2 09:12:04.094 npm run build
  3 09:12:04.339 shell: /usr/bin/bash -e {0}
  4 09:12:04.667 ##[endgroup]
  5 09:12:04.744 node --version
  6 09:12:05.223 v18.20.4
  7 09:12:05.945 > web-app@3.4.0 build
  8 09:12:06.190 > node scripts/prebuild.mjs && vite build
  9 09:12:06.260 npm WARN EBADENGINE Unsupported engine { package: 'web-app@3.4.0', required: { node: '>=22' }, current: { node: 'v18.20.4' } }
 10 09:12:06.691 file:///home/runner/work/web-app/scripts/prebuild.mjs:7
 11 09:12:07.386   const groups = Object.groupBy(routes, (r) => r.section)
 12 09:12:07.793                         ^
 13 09:12:07.966 TypeError: Object.groupBy is not a function
 14 09:12:08.654 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The runner uses Node 18 but the project requires Node 22. The engine warning and Object.groupBy, which arrived in newer Node, point straight at it.
- Wrong: The routes data file is malformed. The error is that groupBy does not exist, not bad data.
- Wrong: Vite has a bug. The failure is in the prebuild script before Vite runs.
- Wrong: A dependency was not installed. Object.groupBy is a built-in, not a package.

**Fix.**

- **Right:** Add actions/setup-node with node-version-file: .nvmrc. CI then runs the same Node major as developers.
- Wrong: Polyfill Object.groupBy in the script. It may pass today but the next newer API breaks again because the runtime is still wrong.
- Wrong: Remove the engines field so the warning goes away. The warning was right. Removing it only hides the cause.
- Wrong: Use a bigger runner. Runner size does not change the Node version.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Code that uses a feature from a newer runtime. | CI relied on the runner image default instead of a pinned runtime. | Pin the language runtime like any other dependency. |

**In plain words.** Programming languages get new features in new versions. If your code uses a new feature but the CI machine has an older version, the code looks like nonsense to it. Telling CI exactly which version to install removes the guesswork.

**Step by step.**

1. Developers move to Node 22 locally
2. Code starts using a Node 22 only API
3. The workflow has no setup-node step
4. The runner image default is Node 18
5. The build fails and the team pins Node from .nvmrc

**Key terms.** Runtime: The program that runs your code, such as Node or Python .nvmrc: A file that names the Node version for a project

**What you see.** Build fails with SyntaxError or an engine error on CI only. Developers use a newer Node through a version manager.

**Why it happens.** The workflow uses whatever Node the runner image has by default. The project now uses a syntax or API from a newer major version, and nobody pinned the runtime in CI.

**How to confirm it.** Print node --version in the job. Compare with .nvmrc or the engines field in package.json.

**Going deeper (advanced).** Runner images update their defaults on a schedule, so an unpinned job can also break when the image moves forward. Container jobs that run inside a chosen image avoid this. Matrix builds across versions are a good way to support several runtimes on purpose.

**Fix now.** Add a setup step that installs the version from .nvmrc.

**Fix for good.** Read the runtime version from one file such as .nvmrc, .python-version or .tool-versions in both local tooling and CI. Set engine-strict so mismatches fail with a clear message.

**Trade-offs.** Pinning means planned upgrades. Unpinned runtimes upgrade themselves at the worst time.

> **Say it in an interview.** Runtime version is a build input. I pin it in one file that both laptops and CI read.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20wrong-runtime-version).

<a id="missing-build-env-var"></a>
### Build fails because an environment variable is missing in CI

*Pipeline console.* GitLab CI, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.473 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.714 Preparing the "docker" executor
  3 09:12:04.017 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.063 Executing "step_script" stage of the job script
  5 09:12:04.432 $ npm run build
  6 09:12:05.202 > web-app@3.4.0 build
  7 09:12:05.473 > node scripts/check-env.mjs && vite build
  8 09:12:05.937 vite v5.4.2 building for production...
  9 09:12:05.982 transforming (412) src/config.ts
 10 09:12:06.674 [vite] Internal server error: Environment variable VITE_API_BASE_URL is required but was not provided
 11 09:12:07.568     at src/config.ts:5:9
 12 09:12:08.027 CI_ENVIRONMENT_NAME=staging
 13 09:12:08.729 Variables defined for this job: CI, CI_JOB_ID, NODE_ENV
 14 09:12:09.315 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** VITE_API_BASE_URL is not set in the CI job environment. The error names the variable and the job variable list does not include it.
- Wrong: src/config.ts has a syntax error. Vite transformed the file and threw a deliberate config error, not a parse error.
- Wrong: The staging API is down. The build never calls the API. It only needs its address.
- Wrong: Vite needs an upgrade. The message comes from the app's own config check.

**Fix.**

- **Right:** Define VITE_API_BASE_URL as a CI variable for the staging environment and pass it to the build. The config check passes with a real value.
- Wrong: Hardcode the staging URL in src/config.ts. Prod builds would then call staging.
- Wrong: Commit the developer .env file. It may contain personal secrets and still holds laptop values.
- Wrong: Remove the config check. The app would build and then fail in the browser with an undefined URL.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new required variable added locally but not in CI. | Configuration lived in untracked local files with no validation in the pipeline. | Fail fast and loud on missing configuration, with the variable name in the message. |

**In plain words.** Apps often read settings from environment variables, like the address of the API. On your laptop these come from a local file that is not shared. CI starts empty, so unless the pipeline sets them, the build does not know the value and stops.

**Step by step.**

1. A developer adds API_BASE_URL to their local .env
2. The code requires it at build time
3. The pull request does not touch CI variables
4. The CI build throws because the value is undefined
5. The team adds the variable to CI and a startup check

**Key terms.** Environment variable: A named value given to a process by its environment Build-time config: Settings baked into the artifact when it is built

**What you see.** The production build fails with an error that API_BASE_URL is not defined. Locally it builds because developers have a .env file.

**Why it happens.** The build reads configuration at compile time. Developers have a .env file that is ignored by git. CI has no .env and the workflow never sets the variable.

**How to confirm it.** Read the error for the variable name. Search the workflow for where it should be set. Check that the value exists in CI variables for that environment.

**Going deeper (advanced).** Frontend frameworks often inline variables with a public prefix at build time, which means secrets must never use that prefix. A small schema check, for example with zod or envalid, turns a confusing undefined into a precise error naming every missing variable at once.

**Fix now.** Add the variable to the CI environment configuration and the job env.

**Fix for good.** Validate required variables at the start of the build with a clear message. Keep a committed .env.example and a schema. Prefer runtime configuration for values that differ per environment so one build can be promoted.

**Trade-offs.** Baking environment values into the build means one artifact per environment, which breaks build-once-promote-many.

> **Say it in an interview.** Missing config in CI is a parity problem. I validate required variables up front and prefer runtime config so the same artifact runs everywhere.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20missing-build-env-var).

<a id="build-oom-137"></a>
### Build killed with exit code 137 (out of memory)

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.453 ##[group]Run npm run build
  2 09:12:03.582 npm run build
  3 09:12:03.910 shell: /usr/bin/bash -e {0}
  4 09:12:04.738 ##[endgroup]
  5 09:12:04.954 > web-app@3.4.0 build
  6 09:12:05.181 > vite build --sourcemap
  7 09:12:05.935 vite v5.4.2 building for production...
  8 09:12:06.461 transforming (8912) node_modules/@mui/icons-material/esm/index.js
  9 09:12:06.936 <--- Last few GCs --->
 10 09:12:07.576 [2214:0x6c3a0a0]   112834 ms: Mark-Compact 3961.2 (4130.5) -> 3940.9 (4134.0) MB, 2210.4 / 0.0 ms  (average mu = 0.144) allocation failure
 11 09:12:08.265 Killed
 12 09:12:08.839 + free -g
 13 09:12:09.493                total        used        free
 14 09:12:09.916 Mem:             15          15           0
 15 09:12:10.383 ##[error]Process completed with exit code 137.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The build ran out of memory and the kernel killed it with SIGKILL. Exit code 137, the word Killed and the GC pressure lines all point at memory.
- Wrong: A test failed. Tests are not running. This is the build step.
- Wrong: The runner lost its network. Network loss gives connection errors, not Killed.
- Wrong: The job timed out. A timeout is reported as cancelled by the platform with a timeout message.

**Fix.**

- **Right:** Reduce build memory by dropping CI source maps and splitting type checking, or use a larger runner. Peak memory then fits under the limit.
- Wrong: Rerun until it passes. It may pass on a quieter host and fail again tomorrow as the app grows.
- Wrong: Set NODE_OPTIONS to a 16 GB heap. The heap cannot exceed the memory the runner actually has, so the kernel still kills it.
- Wrong: Clear the npm cache. The cache is on disk and does not affect build memory.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Codebase growth past the memory of the standard runner. | Nobody tracked build memory, so it grew until it hit the runner limit. | Exit codes above 128 are signals. 137 almost always means memory. |

**In plain words.** Every program gets a certain amount of memory. If a build uses more than the machine has, the operating system kills it to protect itself. There is no friendly error, just the number 137, which means killed.

**Step by step.**

1. The app and its bundle keep growing
2. The build process needs more memory each month
3. One day it passes the 7 GB the runner has
4. The kernel kills the process with SIGKILL
5. The job ends with exit code 137

**Key terms.** Exit code 137: A process killed by signal 9, SIGKILL OOM killer: The kernel feature that kills a process when memory runs out

**What you see.** The build step stops with exit code 137 and no stack trace. It started after the app grew and only fails on the standard runner size.

**Why it happens.** Exit code 137 means the process received SIGKILL, usually from the kernel out-of-memory killer or a container memory limit. A bundler or compiler with a large heap used more memory than the runner has.

**How to confirm it.** Look for exit code 137 and Killed in the log. Check runner memory and the build's peak memory. Node builds may also log JavaScript heap out of memory before being killed.

**Going deeper (advanced).** In containers, the memory limit of the cgroup applies, not the host total, so docker builds can be killed even on a big machine. For Node, max-old-space-size raises the heap limit but cannot exceed physical memory. Webpack and Vite memory can drop a lot by turning off source maps for CI-only builds or moving type checking to a separate job.

**Fix now.** Run the build on a runner with more memory, or cap the tool's heap so it garbage collects instead of growing.

**Fix for good.** Find what grew: source maps for huge bundles, type checking in the same process, or too many parallel workers. Split the build, reduce parallelism and measure peak memory in CI.

**Trade-offs.** Bigger runners cost more per minute. Reducing parallel workers lowers memory but makes the build slower.

> **Say it in an interview.** 137 is 128 plus 9, so the process got SIGKILL, and in CI that is almost always memory. I check peak memory, then decide between a bigger runner and a build that uses less.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20build-oom-137).

<a id="runner-disk-full"></a>
### No space left on device on the build runner

*Pipeline console.* Jenkins, fails at Docker build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.785 [Pipeline] stage
  2 09:12:03.825 [Pipeline] { (Docker build)
  3 09:12:04.488 [Pipeline] sh
  4 09:12:04.557 + docker build -t orders:${GIT_COMMIT} .
  5 09:12:05.287 #9 [build 4/7] RUN npm ci
  6 09:12:06.103 #9 38.21 added 1412 packages in 37s
  7 09:12:06.652 #10 [build 5/7] RUN npm run build
  8 09:12:07.344 #10 12.04 Error: ENOSPC: no space left on device, write '/app/dist/assets/index-3f2a1c.js'
  9 09:12:07.623 #10 ERROR: process "/bin/sh -c npm run build" did not complete successfully: exit code: 1
 10 09:12:08.539 + df -h /var/lib/docker
 11 09:12:09.175 Filesystem      Size  Used Avail Use% Mounted on
 12 09:12:09.636 /dev/nvme1n1    200G  200G     0 100% /var/lib/docker
 13 09:12:09.656 Running on build-agent-03 in /var/lib/jenkins/workspace/orders
 14 09:12:10.376 + uptime
 15 09:12:10.522  09:14:02 up 142 days,  3:11,  0 users,  load average: 2.10, 1.98, 1.87
 16 09:12:11.208 [Pipeline] }
 17 09:12:11.476 ERROR: script returned exit code 1
 18 09:12:11.914 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The runner's Docker disk is full from months of layers and caches. df shows 100 percent on /var/lib/docker and the write failed with ENOSPC.
- Wrong: The build output is too big for the image. Images have no fixed size limit. The host disk is full.
- Wrong: npm ci installed the wrong packages. Install succeeded. The failure is a write during build.
- Wrong: The Dockerfile has a bad COPY. A bad COPY fails with file not found, not ENOSPC.

**Fix.**

- **Right:** Prune Docker data on the agent and move to ephemeral or scheduled-cleanup runners with disk alerts. The disk has room and stays that way.
- Wrong: Retry the stage. It may land on the same agent with the same full disk.
- Wrong: Add more RAM to the agent. Memory is not disk.
- Wrong: Delete the dist folder in the Dockerfile. The build needs to write it, and the host disk is still full.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Accumulated images and caches on a long-lived runner. | Runners kept state forever with no cleanup or disk monitoring. | Every long-lived machine needs a cleanup plan. |

**In plain words.** Each build leaves files behind: downloaded packages, container layers, old folders. On a machine that is never wiped, these pile up until the disk is full. Then any step that writes a file fails.

**Step by step.**

1. A self-hosted runner has served builds for months
2. Docker build cache grows by gigabytes a week
3. The disk reaches 100 percent
4. The next docker build cannot write a layer
5. The team prunes and switches to ephemeral runners

**Key terms.** ENOSPC: The error code for no space left on device Docker build cache: Stored layers Docker reuses to speed up builds

**What you see.** Random steps fail with ENOSPC or no space left on device. Usually it is the docker build or the dependency install. Rerunning on another runner passes.

**Why it happens.** Self-hosted runners keep Docker layers, caches and old workspaces between jobs. Without cleanup the disk fills up. Hosted runners also have limited free disk, and large images or monorepos can exceed it.

**How to confirm it.** Run df -h at the start of the job. docker system df shows images and build cache. The failing runner name repeats.

**Going deeper (advanced).** Inodes can run out before bytes do, which also reports no space left on device while df shows free space. Check df -i. Hosted runners often have more free space on a second mount, and actions exist to remove preinstalled toolchains to free tens of gigabytes when a job truly needs it.

**Fix now.** Prune Docker and old workspaces on that runner, or take it out of the pool.

**Fix for good.** Use ephemeral runners or scheduled cleanup. Alert on runner disk usage. Keep images small and caches bounded.

**Trade-offs.** Aggressive pruning loses warm caches and slows the next builds a little.

> **Say it in an interview.** ENOSPC on runners is housekeeping debt. I make runners ephemeral or prune on a schedule and alert on disk before it fills.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20runner-disk-full).

<a id="build-timeout"></a>
### The build job hits its timeout and is cancelled

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.446 ##[group]Run ./gradlew assemble --no-daemon
  2 09:12:03.963 ./gradlew assemble --no-daemon
  3 09:12:04.024 shell: /usr/bin/bash -e {0}
  4 09:12:04.172 ##[endgroup]
  5 09:12:04.676 Cache not found for input keys: gradle-Linux-9f2c1d7e...
  6 09:12:05.513 > Task :core:compileJava
  7 09:12:06.111 > Task :api:compileKotlin
  8 09:12:06.211 > Task :reports:compileKotlin
  9 09:12:06.563 <=============> 74% EXECUTING [59m 41s]
 10 09:12:07.478 ##[error]The job running on runner GitHub Actions 41 has exceeded the maximum execution time of 60 minutes.
 11 09:12:07.717 ##[error]The operation was canceled.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The Gradle cache missed so a cold build ran longer than the 60 minute job timeout. Cache not found plus a job cancelled at the time limit while still making progress.
- Wrong: Gradle is deadlocked. The progress bar kept moving until the end, so it was not stuck.
- Wrong: Kotlin has a compile error. A compile error fails the task with an error message.
- Wrong: The runner crashed. A crashed runner reports lost communication, not exceeded execution time.

**Fix.**

- **Right:** Fix the cache key so Gradle caches restore and track build duration. The warm build fits well inside the timeout.
- Wrong: Set timeout-minutes to 360. Builds pass slowly and real hangs now burn six hours.
- Wrong: Split nothing and rerun at night. The cold build is still over the limit.
- Wrong: Disable the Kotlin module. That removes part of the product from the build.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cache miss made a slow build cross the job timeout. | Build duration crept up unmonitored until normal variation crossed the limit. | Timeouts are guardrails. When you hit one, find the slowness. |

**In plain words.** CI systems stop a job that runs too long, like a parking meter running out. If your build slowly gets longer, one day a slow run goes past the limit and gets stopped, even though nothing is broken in the code.

**Step by step.**

1. The build takes 40 minutes with a warm cache
2. The cache key changes after a tooling update and misses
3. A cold build takes 70 minutes
4. The job timeout of 60 minutes cancels it
5. The team fixes the cache key and tracks build time

**Key terms.** Job timeout: The maximum time a job may run before the platform cancels it Cold build: A build with no cached results to reuse

**What you see.** The job is cancelled after exactly 60 minutes with a timeout message. The step was still printing progress when it was killed.

**Why it happens.** Jobs have a maximum duration. The build grew slower over time, and now a cold cache run crosses the limit. The timeout is a symptom of slowness, not the problem itself.

**How to confirm it.** Compare step durations over recent runs. Check whether the cache was restored for this run. Look for a step that suddenly takes much longer.

**Going deeper (advanced).** Distinguish a hang from slowness. A hang shows no output for a long time, slowness keeps printing progress. For hangs, add step-level timeouts so you fail fast with a stack dump. For slowness, profile the build. Gradle and Bazel can produce build scans that show where time goes.

**Fix now.** Restore caching for the slow step and rerun. Raise the timeout only as a short bridge.

**Fix for good.** Track build duration as a metric, cache dependencies and outputs, build only what changed and split long jobs.

**Trade-offs.** A higher timeout avoids cancellation but lets real hangs waste an hour of runner time.

> **Say it in an interview.** A timeout tells me the build is too slow or hung. I look for what changed in duration, usually a missed cache, and fix that rather than only raising the limit.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20build-timeout).

<a id="case-sensitive-path"></a>
### Import works on macOS and fails on Linux: file name case

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.624 ##[group]Run npm run build
  2 09:12:03.747 npm run build
  3 09:12:04.105 shell: /usr/bin/bash -e {0}
  4 09:12:04.320 ##[endgroup]
  5 09:12:04.766 vite v5.4.2 building for production...
  6 09:12:04.859 [vite]: Rollup failed to resolve import "./components/button" from "src/pages/Checkout.tsx".
  7 09:12:05.604 error during build:
  8 09:12:06.095 Error: Could not resolve './components/button' from src/pages/Checkout.tsx
  9 09:12:06.122 + git ls-files src/pages/components | grep -i button
 10 09:12:06.788 src/pages/components/Button.tsx
 11 09:12:06.811 Image: ubuntu-24.04
 12 09:12:07.393 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The import uses lowercase button but the file is Button.tsx, and Linux paths are case-sensitive. git ls-files shows the capital B while the import is lowercase.
- Wrong: The file was not committed. git ls-files lists Button.tsx, so it is in the repository.
- Wrong: Rollup has a resolver bug. Rollup correctly refused a path that does not exist on Linux.
- Wrong: The components folder is in .gitignore. The file is tracked, so it is not ignored.

**Fix.**

- **Right:** Change the import to ./components/Button and add a case-checking lint rule. The path then exists on every file system.
- Wrong: Run CI on a macOS runner. That hides the bug and the Linux container in prod still fails.
- Wrong: Add a symlink named button. It works around one import and leaves a confusing extra file.
- Wrong: Rerun the job. The path is wrong, so it fails every time.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A file renamed with a case change on a Mac. | Development and CI used file systems with different case rules and nothing checked import case. | Make CI and local builds see the file system the same way. |

**In plain words.** On a Mac, the names Button and button point to the same file. On Linux they are two different names. If your code asks for button but the file is called Button, the Mac finds it and Linux does not.

**Step by step.**

1. A developer renames button.tsx to Button.tsx on a Mac
2. git records the rename but an import still says ./button
3. The Mac build works because case does not matter
4. The Linux CI build cannot find ./button
5. The team fixes the import and adds a lint rule

**Key terms.** Case-sensitive: Treating uppercase and lowercase letters as different git mv: A git command that renames a file and records it

**What you see.** CI fails with 'Module not found' for a file that clearly exists. The developer sees it in the editor and the build passes on their Mac.

**Why it happens.** macOS file systems are case-insensitive by default, so Button.tsx and button.tsx are the same file there. Linux file systems are case-sensitive. An import that uses the wrong case works on a Mac and fails on the Linux runner.

**How to confirm it.** Compare the import path with the actual file name in git. git ls-files shows the stored case.

**Going deeper (advanced).** A case-only rename on a case-insensitive file system may not even be recorded by git unless core.ignorecase is handled carefully, which leaves the repository with the old name. Docker builds on Mac run in a Linux VM, so building inside a container locally reproduces CI behaviour.

**Fix now.** Fix the import or rename the file with git mv so the case matches.

**Fix for good.** Add a lint rule that checks import path case, or run builds in a Linux container locally.

**Trade-offs.** Enforcing case adds a small lint cost and saves confusing CI-only failures.

> **Say it in an interview.** First thing I check when an import fails only in CI is the case of the path. macOS does not care, Linux does.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20case-sensitive-path).

<a id="crlf-line-endings"></a>
### Shell script fails with bad interpreter because of CRLF line endings

*Pipeline console.* GitLab CI, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.224 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.805 Preparing the "docker" executor
  3 09:12:03.923 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.303 Executing "step_script" stage of the job script
  5 09:12:04.713 $ ./scripts/build.sh
  6 09:12:04.975 /usr/bin/env: 'bash\r': No such file or directory
  7 09:12:05.343 $ file scripts/build.sh
  8 09:12:05.767 scripts/build.sh: Bourne-Again shell script, ASCII text executable, with CRLF line terminators
  9 09:12:06.069 last commit touching file: "update build script" (edited on Windows)
 10 09:12:06.721 ERROR: Job failed: exit code 127
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The script has CRLF line endings so the shebang asks for bash with a hidden carriage return. The error shows bash\r and file reports CRLF terminators.
- Wrong: bash is not installed on the runner. The message names bash\r, which is not the same as bash. bash is present.
- Wrong: The script is not executable. That gives Permission denied, not No such file.
- Wrong: The scripts folder is missing. env ran, read the shebang and failed on the interpreter name.

**Fix.**

- **Right:** Convert the script to LF and add a .gitattributes rule for shell files. The shebang becomes plain bash and future commits stay LF.
- Wrong: Call it with sh scripts/build.sh. The carriage returns still break every line of the script.
- Wrong: Install bash again on the runner image. bash is installed. The file is wrong.
- Wrong: chmod +x the script. Permissions are not the issue.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A script edited and committed from a Windows editor. | The repository did not define line ending rules, so each editor chose its own. | Make text formatting rules part of the repository, not each person's setup. |

**In plain words.** Windows and Linux end lines of text in slightly different ways. Windows adds an extra invisible character. Linux sees that character as part of the text, so the first line of a script asks for a program name with junk on the end, and nothing by that name exists.

**Step by step.**

1. A developer edits deploy.sh on Windows
2. The editor saves it with CRLF endings
3. git commits the file as it is
4. The Linux runner tries to run the script
5. env cannot find bash with a carriage return on the end

**Key terms.** CRLF: Carriage return plus line feed, the Windows line ending Shebang: The first line of a script that names its interpreter

**What you see.** A build script fails with /usr/bin/env: 'bash\r': No such file or directory. The script was edited on Windows.

**Why it happens.** Windows editors may save files with CRLF line endings. On Linux the carriage return becomes part of the first line, so the shebang asks for a program called bash with a hidden character at the end.

**How to confirm it.** The error shows \r after the interpreter name. file script.sh reports CRLF line terminators.

**Going deeper (advanced).** A .gitattributes rule such as eol=lf for sh files makes git normalise on commit and checkout. git add --renormalize fixes existing files. Some tools like dos2unix are handy but only fix one copy. Containers built from a Windows checkout copy CRLF files into the image too.

**Fix now.** Convert the file to LF and commit.

**Fix for good.** Add a .gitattributes file that forces LF for shell scripts and other text that runs on Linux. Configure editors with .editorconfig.

**Trade-offs.** Global autocrlf settings differ per developer. Repository attributes are consistent for everyone.

> **Say it in an interview.** If the error message has a  in it, it is line endings. I fix it once in .gitattributes so it does not come back from the next Windows editor.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20crlf-line-endings).

<a id="native-module-build"></a>
### Native module fails to build: missing system libraries

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.320 ##[group]Run npm ci
  2 09:12:03.367 npm ci
  3 09:12:03.994 shell: /usr/bin/bash -e {0}
  4 09:12:04.672 ##[endgroup]
  5 09:12:04.816 npm ERR! path /app/node_modules/pg-native
  6 09:12:05.384 npm ERR! command sh -c node-gyp rebuild
  7 09:12:06.286 npm ERR! prebuild-install warn install No prebuilt binaries found (target=22.11.0 runtime=node arch=x64 libc=glibc platform=linux)
  8 09:12:07.163 npm ERR! gyp info spawn make
  9 09:12:07.519 npm ERR! ../src/addon.cc:1:10: fatal error: libpq-fe.h: No such file or directory
 10 09:12:07.816 npm ERR!     1 | #include <libpq-fe.h>
 11 09:12:08.176 npm ERR! compilation terminated.
 12 09:12:08.969 npm ERR! gyp ERR! build error
 13 09:12:09.068 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** No prebuilt binary exists so pg-native compiles from source and the libpq development headers are missing. The log shows no prebuilt binaries and libpq-fe.h not found.
- Wrong: The Postgres database is down. Install does not connect to any database.
- Wrong: npm cannot reach the registry. The package downloaded and started compiling.
- Wrong: node-gyp is not installed. gyp ran and invoked make. It failed on a missing header.

**Fix.**

- **Right:** Install libpq-dev and build tools in a builder stage, or pin a version with prebuilt binaries for Node 22. The compile succeeds or is skipped.
- Wrong: Use --ignore-scripts. The addon is never built and the app crashes when it loads pg-native.
- Wrong: Switch the base image to Alpine. Alpine has even fewer prebuilt binaries and still needs headers.
- Wrong: Delete node_modules and retry. The headers are still missing on the runner.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A runtime upgrade with no prebuilt binary, so the package compiles from source. | The build image lacked toolchain and headers that the compile fallback needs. | Know which dependencies compile native code and give them a build stage. |

**In plain words.** Some libraries include parts written in C for speed. Usually you download a ready-made version. If none fits your system, the installer tries to build it, which needs a compiler and some system files. If those are missing, the install fails.

**Step by step.**

1. The team upgrades to a new Node major
2. The pg-native package has no prebuilt binary yet for it
3. npm falls back to compiling from source
4. The slim image has no libpq headers
5. node-gyp fails and the team adds a builder stage

**Key terms.** Native addon: A package with compiled C or C++ code Header file: A C file that declares functions a library provides

**What you see.** Install fails while compiling a native addon with node-gyp or a Python wheel. The error mentions a missing header such as libpq-fe.h.

**Why it happens.** Some packages ship C or C++ code that is compiled during install when no prebuilt binary matches the platform. Compiling needs system headers and a compiler. A slim base image or a new runtime version without prebuilt binaries triggers the compile path.

**How to confirm it.** Look for gyp ERR or Building wheel failed. Find the missing header name and the package that provides it.

**Going deeper (advanced).** Python wheels follow the same pattern with manylinux tags. musl-based images like Alpine often lack prebuilt wheels, so pip compiles everything and builds get slow or fail. Choosing a glibc slim image often fixes both. Cache compiled artifacts to avoid recompiling each run.

**Fix now.** Install the system packages that provide the headers in the build image, or pin to a version with prebuilt binaries for your platform.

**Fix for good.** Use a builder stage with compilers and a slim runtime stage. Prefer packages that ship prebuilt binaries for your target platforms.

**Trade-offs.** Adding compilers to the final image makes it bigger and adds attack surface. Keep them in the build stage only.

> **Say it in an interview.** When a native addon fails to build, I find the missing header, install the dev package in a builder stage and keep the runtime image slim.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20native-module-build).

<a id="cache-key-never-hits"></a>
### The CI cache never hits

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.777 ##[group]Run npm ci
  2 09:12:04.463 npm ci
  3 09:12:05.197 shell: /usr/bin/bash -e {0}
  4 09:12:05.344 ##[endgroup]
  5 09:12:05.538 ##[group]Run actions/cache@v4
  6 09:12:05.779 key: npm-Linux-a91c3e7d2f0b-1736846009
  7 09:12:06.462 Cache not found for input keys: npm-Linux-a91c3e7d2f0b-1736846009
  8 09:12:06.587 ##[endgroup]
  9 09:12:07.093 added 1412 packages, and audited 1413 packages in 3m 41s
 10 09:12:07.562 ##[error]Step exceeded the 3 minute install budget set by the team (3m 41s). See docs/ci-budgets.md
 11 09:12:07.789 previous runs keys: npm-Linux-7e02b1c9a4d3-1736845120, npm-Linux-55c1e0f9d2aa-1736844210
 12 09:12:07.973 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The cache key uses the commit SHA and a timestamp, so it is new every run and never hits. All recent keys differ even though the lockfile did not change.
- Wrong: The npm registry is slow today. Installs are slow because nothing is restored, every run.
- Wrong: The cache service is down. The step ran and reported not found for a key that never existed.
- Wrong: The install budget is too strict. The budget caught a real regression, a dead cache.

**Fix.**

- **Right:** Key the cache on runner OS plus hashFiles of package-lock.json, with a restore key prefix. Runs with the same lockfile reuse the cache.
- Wrong: Raise the install budget to 10 minutes. The cache stays dead and every run stays slow.
- Wrong: Add the branch name to the key. It is still combined with the SHA, so it never matches.
- Wrong: Cache node_modules with the same key. Same broken key, bigger upload, still no hits.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cache key built from the commit SHA. | The key included a value that changes every run, so saved entries were never reused. | Check that your cache actually hits. A cache that never hits is just extra upload time. |

**In plain words.** A cache saves files from one run to reuse in the next. It finds them by a label called a key. If the label is different every time, it never finds anything, and you pay the time to save the cache without ever using it.

**Step by step.**

1. A team adds a dependency cache step
2. The key includes the commit SHA
3. Every commit has a new SHA, so the key is always new
4. Each run misses and then uploads a new cache
5. Someone prints the keys and changes them to the lockfile hash

**Key terms.** Cache key: The label used to save and find a cache entry Restore key: A fallback prefix used when the exact key is not found

**What you see.** Every run says 'Cache not found' and downloads all dependencies again. The cache step was added months ago to speed things up.

**Why it happens.** The cache key includes something that changes every run, such as the commit SHA or a timestamp, or hashes a file that is regenerated each time. A key that always changes never matches a saved entry.

**How to confirm it.** Print the cache key across several runs. If it differs when dependencies did not change, the key has a volatile input.

**Going deeper (advanced).** Some platforms scope caches by branch, so feature branches can only read caches from the default branch. If main never saves a cache, branches never hit either. Caches also have size limits and eviction, so a very large cache may be evicted before the next run.

**Fix now.** Key the cache on the lockfile hash and the OS. Add restore keys for partial matches.

**Fix for good.** Review cache hit rate as a metric. Keep keys based only on inputs that should invalidate the cache.

**Trade-offs.** Restore keys can bring back slightly stale caches. That is fine for dependency caches but not for build outputs.

> **Say it in an interview.** A cache key should change only when the cached content should. I key dependency caches on the lockfile hash and watch hit rate.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20cache-key-never-hits).

<a id="stale-cache-restore"></a>
### The cache restores stale build outputs

*Pipeline console.* GitLab CI, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.288 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.776 Preparing the "docker" executor
  3 09:12:04.386 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.991 Executing "step_script" stage of the job script
  5 09:12:05.462 $ npm run smoke -- --env staging
  6 09:12:06.329 Restoring cache
  7 09:12:06.980 Checking cache for deps-6f2a91-protected...
  8 09:12:07.753 Successfully extracted cache
  9 09:12:08.141 $ npm run build
 10 09:12:08.494 vite v5.4.2 building for production...
 11 09:12:08.604 ✓ 214 modules transformed (from cache, 0 rebuilt)
 12 09:12:08.882   ✓ home page loads (412 ms)
 13 09:12:09.439   ✓ login works (688 ms)
 14 09:12:10.325  ✗ checkout shows new VAT line
 15 09:12:10.790    Expected: "VAT (20%)"
 16 09:12:11.669    Received: "Tax"
 17 09:12:12.589    at smoke/checkout.spec.ts:33:21
 18 09:12:13.060 $ git diff --stat HEAD~1
 19 09:12:13.523  src/checkout/Summary.tsx | 4 ++--
 20 09:12:13.777 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The cache restored an old dist folder keyed only on the lockfile, so the changed checkout module was never rebuilt. 0 modules rebuilt even though Summary.tsx changed.
- Wrong: The smoke test is flaky. It fails with the exact old text every time.
- Wrong: The staging deploy went to the wrong environment. Other pages show the new build. Only the cached module is old.
- Wrong: The developer forgot to push the change. git log shows the Summary.tsx change in this commit.

**Fix.**

- **Right:** Stop caching dist and only cache dependencies, or use a content-hashed build cache. The changed module is always rebuilt.
- Wrong: Update the smoke test to expect Tax. That blesses the stale code as correct.
- Wrong: Clear the cache once by hand. It works today and breaks again on the next source-only change.
- Wrong: Add a sleep before smoke tests. Timing is not the cause.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cached dist folder restored for a commit that changed a source file. | Output caching used a key that missed source inputs, combined with timestamp-based rebuild checks. | A cache can make a build fast and wrong at the same time. |

**In plain words.** Some pipelines save the finished build to skip work next time. If the saved copy is reused after the code changed, the build tool may think it is already up to date and skip work. You ship old code that looks new.

**Step by step.**

1. CI caches the dist folder keyed on the lockfile
2. A developer changes a source file only
3. The key matches and the old dist is restored
4. The compiler sees newer timestamps and skips the module
5. The release contains the old module

**Key terms.** Build output: Files produced by the build, such as compiled code Incremental build: A build that only redoes work for changed inputs

**What you see.** The build passes in CI but the deployed app still has yesterday's behaviour in one module. A clean build fixes it.

**Why it happens.** The pipeline caches build output folders as well as dependencies, with a key that does not include all source inputs. A restore brings back compiled files that are newer by timestamp than the source, so the tool skips rebuilding them.

**How to confirm it.** Compare the deployed artifact with a clean build. Check which folders are cached and what the key includes.

**Going deeper (advanced).** Timestamp-based incremental builds and restored caches do not mix, because restore sets new timestamps. Content-addressed caches, as in Bazel, Gradle and Nx remote caches, avoid this by keying each task on hashes of its inputs. Verify by building twice and comparing artifact hashes.

**Fix now.** Purge the cache and rebuild from clean.

**Fix for good.** Cache dependencies by lockfile. Cache build outputs only with a tool that keys on content hashes, such as a remote build cache. Never cache output folders with a broad key.

**Trade-offs.** Caching outputs saves a lot of time when done right and ships wrong code when done wrong. Use tools built for it.

> **Say it in an interview.** Caching build outputs is only safe when the key covers every input. Otherwise I cache dependencies and let the build tool handle output caching.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20stale-cache-restore).

<a id="generated-code-stale"></a>
### Generated code was not regenerated

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.812 ##[group]Run go build ./...
  2 09:12:04.078 go build ./...
  3 09:12:04.384 shell: /usr/bin/bash -e {0}
  4 09:12:05.189 ##[endgroup]
  5 09:12:05.820 # example.com/orders/internal/handlers
  6 09:12:06.515 internal/handlers/refund.go:58:19: req.RefundReason undefined (type *api.RefundRequest has no field or method RefundReason)
  7 09:12:06.917 + grep -n refundReason api/openapi.yaml
  8 09:12:07.005 412:        refundReason:
  9 09:12:07.872 + grep -rn RefundReason internal/api/ | wc -l
 10 09:12:08.425 0
 11 09:12:08.746 ##[error]Process completed with exit code 2.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The OpenAPI schema has refundReason but the generated Go client was not regenerated. The schema has the field and the generated package has zero matches.
- Wrong: Go was upgraded and broke struct fields. Go upgrades do not remove fields from your types.
- Wrong: The handler has a typo. The name matches the schema. It is the generated code that lacks it.
- Wrong: Module download failed. The error is a compile error in local code, not a missing module.

**Fix.**

- **Right:** Run the generator, commit the output and add a CI check that fails if regeneration produces a diff. The client has the field and future drift is caught.
- Wrong: Hand edit the generated file to add the field. The next generator run overwrites it.
- Wrong: Remove refundReason from the schema. That deletes the feature the pull request was adding.
- Wrong: Rerun the build. The code is still out of date.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A schema change without regenerating the client. | A manual generation step with no check that its output matched the source. | If a file is derived from another file, CI should prove they match. |

**In plain words.** Some code is written by a program, not a person, from a description file. If you change the description but forget to rerun the program, the code and the description disagree. The build then complains that something described is missing.

**Step by step.**

1. A developer adds a field to the OpenAPI schema
2. The handler uses the new field from the generated client
3. The generator is not rerun
4. CI compiles against the old generated client
5. The build fails on the missing property

**Key terms.** Code generation: Producing source code from a schema or template Schema: A formal description of data or an API

**What you see.** The build fails with a missing type or field from the API client. The API schema changed in the same pull request.

**Why it happens.** Some code is generated from a schema, such as OpenAPI clients, protobuf or GraphQL types. The developer changed the schema and forgot to run the generator. CI builds the committed generated code, which is now out of date.

**How to confirm it.** The missing symbol exists in the schema but not in the generated folder. Run the generator in CI and check for a diff.

**Going deeper (advanced).** A common CI check runs the generator and then git diff --exit-code on the generated folder. Pin the generator version, because a new generator can produce a different output for the same schema and create noisy diffs. Buf and similar tools also detect breaking schema changes.

**Fix now.** Run the generator, commit the output and push.

**Fix for good.** Either generate in CI on every build, or keep generated code committed and add a CI check that regenerates and fails on any diff.

**Trade-offs.** Generating in CI keeps the repository clean but makes builds depend on the generator. Committing output makes review show the change.

> **Say it in an interview.** Generated code is a build step someone can forget. I regenerate in CI or check for a diff so a forgotten step fails clearly.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20generated-code-stale).

<a id="matrix-one-os-fails"></a>
### The build matrix fails on Windows only

*Pipeline console.* GitHub Actions, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.336 ##[group]Run npm test
  2 09:12:03.978 npm test
  3 09:12:04.438 shell: /usr/bin/bash -e {0}
  4 09:12:05.128 ##[endgroup]
  5 09:12:05.273 matrix: os=windows-2022 node=22
  6 09:12:05.437 FAIL src/fs/resolve.test.ts
  7 09:12:05.841   ● resolveConfigPath › joins project root and config name
  8 09:12:06.150     Expected: "C:\\work\\app\\config\\app.json"
  9 09:12:06.844     Received: "C:\\work\\app/config/app.json"
 10 09:12:07.181        12 |   expect(resolveConfigPath(root, "app.json"))
 11 09:12:07.419 other cells: ubuntu-24.04 passed, macos-14 passed
 12 09:12:08.025 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The code joins paths with a hardcoded forward slash, which breaks on Windows. The received path mixes backslashes with forward slashes.
- Wrong: The Windows runner is broken. Other tests ran and this one failed on a specific path value.
- Wrong: Node 22 changed path behaviour. The same Node version passes on Linux and macOS.
- Wrong: The test is flaky. The output is the same wrong path every time.

**Fix.**

- **Right:** Use path.join for the config path. The separator then matches the platform.
- Wrong: Remove windows from the matrix. Windows users get the bug.
- Wrong: Make the test replace backslashes before comparing. The test passes and the app still builds wrong paths on Windows.
- Wrong: Mark the test as skipped on Windows. Same as dropping coverage for that platform.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| New code that builds paths with string concatenation. | Platform assumptions in code that is meant to be portable. | The matrix exists to catch platform bugs. Believe it. |

**In plain words.** A build matrix runs the same tests on several systems. Windows writes folder paths with backslashes, Linux and macOS with forward slashes. Code that assumes one style passes on two systems and fails on the third.

**Step by step.**

1. The project supports Linux, macOS and Windows
2. A new helper joins paths with a forward slash
3. Tests compare the result with an expected string
4. Windows produces a different separator
5. Only the Windows cell fails

**Key terms.** Build matrix: Running one job across combinations of OS and versions Path separator: The character between folder names in a path

**What you see.** Linux and macOS jobs pass. The Windows job fails in a test that builds a file path.

**Why it happens.** Code that joins paths with a hardcoded forward slash or compares paths as strings works on Unix systems and breaks on Windows, which uses backslashes and drive letters.

**How to confirm it.** Look at which matrix cell fails and read its error. Path separators, line endings and case are the usual suspects.

**Going deeper (advanced).** Set fail-fast to false so one failing cell does not cancel the others, which helps you see whether a failure is platform-specific. Normalise paths in tests with the path library. Git on Windows may also convert line endings, which breaks snapshot tests unless .gitattributes pins them.

**Fix now.** Use the language's path library instead of string concatenation.

**Fix for good.** Keep the Windows cell in the matrix if you support Windows. Add lint rules against hardcoded separators.

**Trade-offs.** Dropping Windows from the matrix makes CI green and ships the bug to Windows users.

> **Say it in an interview.** A single failing matrix cell points at a platform difference. I fix the portable code, not the matrix.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20matrix-one-os-fails).

<a id="submodule-not-checked-out"></a>
### Git submodule is empty in CI

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.551 ##[group]Run make proto
  2 09:12:03.733 make proto
  3 09:12:03.775 shell: /usr/bin/bash -e {0}
  4 09:12:04.374 ##[endgroup]
  5 09:12:04.748 ##[group]Run actions/checkout@v4
  6 09:12:04.825 with: fetch-depth: 1, submodules: false
  7 09:12:05.054 ##[endgroup]
  8 09:12:05.782 protoc -I third_party/protos --go_out=gen third_party/protos/orders/v1/*.proto
  9 09:12:06.044 Could not make proto path relative: third_party/protos/orders/v1/*.proto: No such file or directory
 10 09:12:06.182 make: *** [Makefile:14: proto] Error 1
 11 09:12:06.242 + cat .gitmodules
 12 09:12:06.940 [submodule "third_party/protos"]
 13 09:12:07.551 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** third_party/protos is a submodule that the checkout step did not fetch. Checkout ran with submodules false and .gitmodules lists the folder.
- Wrong: protoc is not installed. protoc ran and complained about missing files.
- Wrong: The proto files were deleted upstream. The folder is empty because it was never fetched.
- Wrong: The Makefile has a typo. The path matches .gitmodules exactly.

**Fix.**

- **Right:** Set submodules: recursive on the checkout step with a token that can read the submodule. The files are present before make runs.
- Wrong: Copy the proto files into the main repository by hand. They drift from the source of truth.
- Wrong: Install a newer protoc. The files are still missing.
- Wrong: Rerun the job. Checkout settings are the same, so the folder is still empty.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new pipeline using the default checkout settings. | The repository relied on submodules but the pipeline did not fetch them. | A clean clone in CI shows every hidden setup step your laptop already did. |

**In plain words.** A submodule is a repository inside another repository. Cloning the outer one does not fetch the inner one unless you ask. Your laptop fetched it once long ago. CI starts fresh each time and gets an empty folder.

**Step by step.**

1. The project includes a protocol definitions repo as a submodule
2. Developers cloned with recurse-submodules
3. The new workflow uses checkout with default settings
4. The submodule folder is empty
5. The build cannot find the definition files

**Key terms.** Submodule: A git repository embedded in another at a fixed commit Recursive clone: A clone that also fetches all submodules

**What you see.** The build fails because a vendored folder is empty. Locally the folder is full.

**Why it happens.** The folder is a git submodule. Developers cloned with recursive submodules long ago. The CI checkout step does not fetch submodules by default, so the folder exists but has no files.

**How to confirm it.** The missing path is listed in .gitmodules. The checkout log shows no submodule fetch.

**Going deeper (advanced).** Private submodules need a token with access to the other repository, and the default workflow token is often scoped only to the current repository. Submodule URLs over ssh fail in CI without keys, so use https with a token or relative URLs.

**Fix now.** Enable submodule checkout in the CI checkout step and give it credentials if the submodule is private.

**Fix for good.** Consider replacing the submodule with a package dependency. If it stays, document it and check it in CI.

**Trade-offs.** Submodules pin exact commits but add steps for everyone. Packages are easier to consume and version.

> **Say it in an interview.** An empty folder that is fine locally is often a submodule CI did not fetch. I enable submodule checkout and consider moving it to a package.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20submodule-not-checked-out).

<a id="shallow-clone-versioning"></a>
### Shallow clone breaks git describe and versioning

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.919 ##[group]Run VERSION=$(git describe --tags --always --dirty --match 'v*' --abbrev=0) && make release VERSION=$VERSION
  2 09:12:04.258 VERSION=$(git describe --tags --always --dirty --match 'v*' --abbrev=0) && make release VERSION=$VERSION
  3 09:12:05.166 shell: /usr/bin/bash -e {0}
  4 09:12:05.355 ##[endgroup]
  5 09:12:05.608 ##[group]Run actions/checkout@v4
  6 09:12:06.057 with: fetch-depth: 1
  7 09:12:06.538 ##[endgroup]
  8 09:12:07.250 fatal: No names found, cannot describe anything.
  9 09:12:07.605 + git rev-parse --is-shallow-repository
 10 09:12:07.816 true
 11 09:12:08.639 + git tag | wc -l
 12 09:12:09.268 0
 13 09:12:09.797 ##[error]Process completed with exit code 128.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The checkout is shallow so there are no tags for git describe to find. The repository is shallow and has zero tags.
- Wrong: The repository has never been tagged. Tags exist in the repository. The clone did not fetch them.
- Wrong: git is too old on the runner. git ran and correctly reported no names.
- Wrong: The match pattern v* is wrong. There are no tags at all in the clone, so no pattern could match.

**Fix.**

- **Right:** Use fetch-depth 0 or fetch tags in the job that computes the version. git describe sees the tags and returns the right version.
- Wrong: Hardcode VERSION=1.0.0. Every build gets the same wrong version.
- Wrong: Remove the --tags flag. Lightweight tags still do not exist in the clone.
- Wrong: Rerun the job. The clone is shallow every time.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Switching checkout to fetch-depth 1 to speed up CI. | A speed optimisation removed the git history that versioning depended on. | Know what each job reads from git before trimming the clone. |

**In plain words.** A shallow clone downloads only the newest snapshot of the code, not the full history. That is faster. But some tools work out the version number by looking at past tags. With no history, they find nothing.

**Step by step.**

1. A team speeds up CI with shallow clones
2. The release job runs git describe
3. No tags exist in a depth-1 clone
4. The version comes out empty or the step fails
5. The team fetches tags in the release job only

**Key terms.** Shallow clone: A clone with limited history, often just one commit git describe: A command that names a commit relative to the nearest tag

**What you see.** The build fails or produces version 0.0.0-unknown. The versioning tool says no names found, cannot describe anything.

**Why it happens.** CI checks out only the latest commit for speed. Tools that compute versions from tags, like git describe or semantic release tools, need history and tags. With depth 1 there are no tags to find.

**How to confirm it.** The checkout uses fetch-depth 1. git describe fails in the job and works in a full clone.

**Going deeper (advanced).** actions/checkout with fetch-depth 0 fetches all history and tags. git fetch --tags --unshallow converts an existing shallow clone. Some tools such as setuptools-scm or GitVersion silently fall back to a default version, which can publish wrong version numbers, so make them fail loudly.

**Fix now.** Fetch full history and tags for the job that computes the version.

**Fix for good.** Compute the version once in a dedicated job with full history and pass it to other jobs. Keep shallow clones for jobs that do not need history.

**Trade-offs.** Full clones of big repositories are slower. Fetch tags only, or use a deeper but bounded depth.

> **Say it in an interview.** Shallow clones are fast but have no tags. Versioning from git needs history, so I fetch it only where needed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20shallow-clone-versioning).

<a id="lfs-not-pulled"></a>
### Git LFS files are pointers in CI

*Pipeline console.* GitLab CI, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.059 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.371 Preparing the "docker" executor
  3 09:12:04.245 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.801 Executing "step_script" stage of the job script
  5 09:12:05.485 $ pytest tests/imaging
  6 09:12:06.138 GIT_LFS_SKIP_SMUDGE=1
  7 09:12:06.430 tests/imaging/test_thumbnails.py::test_resize_jpeg FAILED
  8 09:12:07.162 E   PIL.UnidentifiedImageError: cannot identify image file 'tests/fixtures/cat.jpg'
  9 09:12:07.712 $ head -c 200 tests/fixtures/cat.jpg
 10 09:12:08.243 version https://git-lfs.github.com/spec/v1
 11 09:12:08.780 oid sha256:4d7a214614ab2935c943f9e0ff69d22eadbb8f32b1258daaa5e2ca24d17e2393
 12 09:12:09.308 size 284112
 13 09:12:09.771 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The fixture is a Git LFS pointer because the job skips LFS content. The file starts with the LFS spec header and GIT_LFS_SKIP_SMUDGE is set.
- Wrong: The JPEG file is corrupted in the repository. The real object is 284 KB. The job only has its pointer.
- Wrong: Pillow is missing JPEG support. Pillow would say decoder jpeg not available, not that it cannot identify the file.
- Wrong: The test path is wrong. The file exists at that path. It is just a pointer.

**Fix.**

- **Right:** Remove GIT_LFS_SKIP_SMUDGE for this job or run git lfs pull before tests. The real image is present.
- Wrong: Commit the images directly to git. It bloats history and defeats LFS for everyone.
- Wrong: Reinstall Pillow with extras. The input file is still a pointer.
- Wrong: Mark the imaging tests as expected failures. The feature goes untested.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A job that reads LFS-tracked assets with default checkout. | The pipeline did not fetch LFS content that the build needed. | Pointers are not content. Check what your checkout actually downloads. |

**In plain words.** Git LFS keeps big files outside the main repository and leaves a small note in their place. Your laptop downloads the real file automatically. CI only gets the note unless you turn LFS on, so a program trying to open an image finds a small text file instead.

**Step by step.**

1. Test fixtures are stored in Git LFS
2. The CI checkout has LFS turned off
3. The fixture files are 130 byte pointers
4. The image decoder fails on the first test
5. The team enables LFS for the test job

**Key terms.** Git LFS: Large File Storage, a git extension for big files Pointer file: A small text file that stands in for an LFS object

**What you see.** A test or build fails reading an image or model file. The file contains three lines of text starting with version https://git-lfs.github.com/spec/v1.

**Why it happens.** Files stored in Git LFS are replaced by small pointer files in the repository. The checkout step does not download LFS content unless asked, so the build reads the pointer instead of the real file.

**How to confirm it.** The file is tiny and starts with the LFS pointer header. .gitattributes marks the path with filter=lfs.

**Going deeper (advanced).** LFS has storage and bandwidth quotas on hosted platforms, and CI can burn through bandwidth quickly. Cache the .git/lfs folder keyed on the LFS object list. Some tools such as git lfs fsck and pre-push hooks catch files that should be in LFS but were committed directly.

**Fix now.** Enable LFS in the checkout step.

**Fix for good.** Fetch LFS only in jobs that need the files, cache LFS objects, and watch LFS bandwidth quotas.

**Trade-offs.** Fetching LFS in every job costs time and bandwidth. Limit it to the jobs that read those files.

> **Say it in an interview.** A three-line text file where a binary should be is an LFS pointer. I enable LFS in the checkout of the jobs that need it.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20lfs-not-pulled).

<a id="warm-cache-only-build"></a>
### The build only works with a warm cache

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.198 ##[group]Run cargo build --locked
  2 09:12:03.410 cargo build --locked
  3 09:12:03.589 shell: /usr/bin/bash -e {0}
  4 09:12:04.491 ##[endgroup]
  5 09:12:05.241 Cache not found for input keys: cargo-Linux-1f9e2c7d0b41, cargo-Linux-
  6 09:12:05.338     Updating crates.io index
  7 09:12:06.184 error: failed to select a version for the requirement `quickparse = "=0.4.2"`
  8 09:12:06.991 candidate versions found which didn't match: 0.4.3, 0.4.1, 0.3.9
  9 09:12:07.708 location searched: crates.io index
 10 09:12:07.933 required by package `ingest v1.2.0 (/home/runner/work/ingest)`
 11 09:12:08.463 note: version 0.4.2 is yanked
 12 09:12:08.766 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** quickparse 0.4.2 was yanked and the build only worked because the cache still held it. Cache not found, then the exact pinned version is reported as yanked.
- Wrong: crates.io is down. The index updated and listed other versions.
- Wrong: The --locked flag is wrong. --locked correctly refused to change the lockfile.
- Wrong: Rust is too old. The resolver found versions and rejected only the yanked one.

**Fix.**

- **Right:** Upgrade to quickparse 0.4.3 in Cargo.lock and add a nightly cold build. The dependency resolves and future yanks are caught early.
- Wrong: Restore an old cache archive. It works until the next eviction.
- Wrong: Drop --locked so Cargo picks a version. It may pick an untested version silently.
- Wrong: Retry the job. The version is still yanked.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Cache eviction after a dependency was yanked upstream. | The cache hid a broken dependency declaration for months. | If it only builds with the cache, it does not build. |

**In plain words.** A cache keeps copies of downloads. If the original disappears from the internet, the cache still has a copy, so builds keep working. When the cache is cleared, the copy is gone too, and the build fails because it cannot download the missing piece.

**Step by step.**

1. A library version is yanked from the registry
2. CI keeps passing because it restores the package from cache
3. The cache expires after a period of inactivity
4. The next run tries to download the yanked version
5. The install fails and the team upgrades the dependency

**Key terms.** Cold build: A build with no cache Yank: Withdrawing a published version from a registry

**What you see.** After the cache is cleared or expires, the build fails at a dependency that no longer exists upstream. With the old cache it passed for months.

**Why it happens.** The cache held a copy of a package version that was later removed or yanked upstream. The build silently depended on the cache to have it. A cold run exposed that the declared dependency can no longer be downloaded.

**How to confirm it.** Run the build with caches disabled. The failure names a version that the registry no longer serves.

**Going deeper (advanced).** The same applies to Docker base images pulled by tag that were deleted, and to Gradle or Maven snapshots. A nightly job with caches disabled turns this hidden risk into a visible failure on your schedule rather than during an urgent fix.

**Fix now.** Move to a version that exists, or restore the artifact into an internal mirror if you must keep it.

**Fix for good.** Run a scheduled cold build with no cache. Mirror dependencies internally so upstream removals do not break builds.

**Trade-offs.** Cold builds cost runner time. One a night is cheap insurance.

> **Say it in an interview.** Caches should only make builds faster, never make them possible. I run a scheduled cold build to prove that.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20warm-cache-only-build).

<a id="poisoned-build-cache"></a>
### A poisoned build cache ships a broken binary

*Delivery metrics.* Failure: A bad entry in the build cache is reused for new builds. Fix: Key the cache on exact inputs and verify outputs.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A toolchain or environment change that the cache key does not include. | The cache key did not capture all inputs, so reuse was unsafe. | Caching is only correct when the key covers every input. |

**In plain words.** A build cache is like keeping leftovers so you do not have to cook again. It works only if you label the leftovers correctly. If the label says 'pasta' but the recipe changed, you serve the old dish to someone who expected the new one. A build cache with a bad label reuses old or broken pieces.

**Step by step.**

1. CI caches compiled modules keyed only on the source files.
2. A runner image update changes the compiler version.
3. One build produces a broken module and stores it in the cache.
4. Later builds hit the same key and reuse the broken module.
5. Releases built from CI fail in production.
6. Local builds without the cache work fine, which confuses everyone.
7. The team purges the cache and adds toolchain versions to the key.

**Key terms.** Cache key: The value that decides whether a cached output can be reused. Content-addressed: Named by a hash of the content, so different content gets a different name. Hermetic build: A build that uses only declared inputs and nothing from the environment.

**What you see.** A clean build on a laptop works, but the build from CI fails in prod in a strange way. The code looks right. Clearing the CI cache makes the problem go away.

**Why it happens.** Build caches save time by reusing outputs from earlier builds. The cache key decides when an output can be reused. If the key leaves out an input, such as the compiler version or an environment variable, a stale or broken output is reused for a build where it does not belong. Every later build that hits that key ships the same broken piece.

**How to confirm it.** Builds with the same source but different results. A problem that disappears after a cache purge. Compare the inputs used to build the cached entry with the current inputs.

**Going deeper (advanced).** Cache poisoning is also a security risk. If untrusted jobs, such as pull requests from forks, can write to a cache that trusted release jobs read, an attacker can plant code in a release. Scope cache writes by branch and trust level. Some systems sign cache entries. Remote execution systems that run actions in clean sandboxes make the inputs explicit, which is the strongest defence against both bugs and attacks.

**Fix now.** Purge the cache and rebuild. Roll back to the last artifact built before the bad cache entry.

**Fix for good.** Use content-addressed cache keys that hash every input, including toolchain versions and relevant environment. Do not let pull requests from forks write to the shared cache. Make builds hermetic so undeclared inputs cannot leak in.

**Trade-offs.** Stricter keys mean fewer cache hits and slower builds. Separate caches per branch are safer but use more storage.

> **Say it in an interview.** A cache key is a promise that same key means same output. If the key misses an input, the cache lies. I hash every input, isolate caches by trust level and make builds hermetic.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20poisoned-build-cache).

<a id="works-locally-fails-ci"></a>
### Works on my machine, fails in CI (nondeterministic builds)

*Delivery metrics.* Failure: Builds depend on whatever happens to be on the runner. Fix: Hermetic, reproducible builds with a pinned toolchain.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A runner gets a different tool version than the others. | The build relies on undeclared inputs from its environment. | Same input should always give the same output. Make it true and check it. |

**In plain words.** Your laptop has tools installed over years. A CI runner has its own set. If the build quietly uses whatever is installed, two machines can produce two different programs from the same code. A hermetic build brings all its own tools and refuses to use anything else.

**Step by step.**

1. A developer builds and tests on a laptop with a newer tool.
2. The CI fleet has a mix of old and new runner images.
3. Builds on old runners fail, builds on new ones pass.
4. People rerun until they land on a good runner.
5. A release built on an odd runner behaves differently in prod.
6. The team pins the toolchain inside a container image.

**Key terms.** Reproducible build: A build that gives byte-identical output from the same source. Toolchain: The compilers and tools used to build software. Runner image: The machine image a CI job runs on.

**What you see.** The same commit builds on one runner and fails on another. Developers say it works on their laptop. Some releases behave differently from what was tested.

**Why it happens.** The build reads things it never declared: a system library, the time, the locale, a tool version on the path, or a file left by an earlier job. Each runner has a slightly different set. So the output depends on which runner you got. Some differences break the build, others quietly change the binary.

**How to confirm it.** Build the same commit twice on different runners and compare the outputs byte by byte. Check tool versions in CI logs. Failures that follow particular runners, not particular commits, are the sign.

**Going deeper (advanced).** Reproducible builds need fixed timestamps, sorted file orders, fixed paths and pinned dependencies. Projects like Reproducible Builds document common traps. Reproducibility is also a supply chain control, because independent parties can rebuild and confirm that a binary matches its source. SLSA levels describe build integrity requirements that build on these ideas.

**Fix now.** Pin the toolchain in the pipeline and rebuild on a clean runner. Clean up the runners that drifted.

**Fix for good.** Build inside a pinned container image or with a hermetic build tool. Declare every input. Remove network access during the build. Check reproducibility by building twice and comparing hashes.

**Trade-offs.** Hermetic builds take effort to set up and maintain. Pinned toolchains need deliberate upgrades.

> **Say it in an interview.** If a build depends on the machine, you are not testing what you ship. I pin the toolchain, build in clean containers and check reproducibility by comparing hashes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20works-locally-fails-ci).

<a id="dependency-drift"></a>
### Dependency drift: a new minor version changes behaviour

*Delivery metrics.* Failure: A floating version range picks up a new minor release. Fix: Commit a lockfile and install exact versions.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A library publishes a minor release with a behaviour change. | Builds resolve dependencies at install time, so their inputs change without anyone committing anything. | If a build input can change without a commit, it will, at the worst time. |

**In plain words.** Your code uses other people's code, called dependencies. You can say 'any version 2 point something'. Then each build grabs the newest one. If the author releases a version with a surprise, your build gets the surprise too, even though you changed nothing.

**Step by step.**

1. The project depends on a library with a caret range.
2. The team has no lockfile committed.
3. The library author publishes a new minor version.
4. The next CI build installs the new version.
5. A subtle behaviour change breaks a feature in prod.
6. Engineers search their own diff and find nothing.
7. Someone compares dependency trees and finds the change.

**Key terms.** Lockfile: A file that records the exact version of every dependency. Semantic versioning: A version scheme where minor releases should not break users. Transitive dependency: A dependency of your dependency.

**What you see.** Nothing in the code changed, but today's build behaves differently from yesterday's. A date format changed, or a function now throws. The diff shows only your change.

**Why it happens.** Version ranges like caret or tilde let the package manager pick the newest matching version at install time. If a library publishes a release with a behaviour change, your next build picks it up silently. The code you reviewed is not the code you shipped.

**How to confirm it.** Compare the resolved dependency tree of the good build and the bad build. A lockfile diff, or its absence, shows what moved. The failure starts at a time, not at a commit.

**Going deeper (advanced).** Semantic versioning is a promise, not a guarantee. Most drift comes from transitive dependencies you never chose. Strict install commands such as npm ci or pip install with hashes fail if the lockfile does not match. Hash pinning also protects against a registry serving different content for the same version. Renovate and Dependabot can group upgrades and auto-merge low-risk ones when tests pass.

**Fix now.** Pin the dependency to the last good version and rebuild.

**Fix for good.** Commit a lockfile and install from it in CI with the strict install command. Update dependencies on purpose with a bot that opens pull requests, so upgrades are tested and reviewed like code.

**Trade-offs.** Pinned versions do not get security fixes automatically. You need an update bot and the habit of merging its pull requests.

> **Say it in an interview.** Floating versions mean the build changes without a commit. I commit lockfiles, install strictly in CI and upgrade through reviewed pull requests from a bot.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20dependency-drift).

<a id="yanked-package"></a>
### A yanked package breaks every build

*Delivery metrics.* Failure: A version you depend on is removed from the public registry. Fix: Serve packages from an internal mirror.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An author or registry removes a package version. | The build pipeline had a hard runtime dependency on a public registry. | Own a copy of everything your build needs to start. |

**In plain words.** When a build runs, it downloads the libraries it needs from a public store. If the store deletes a library, or the author withdraws it, the download fails and the build stops. Keeping your own copy of the libraries you use means a deletion upstream does not stop you.

**Step by step.**

1. Builds download dependencies straight from a public registry.
2. An author yanks a version your lockfile points to.
3. Every new build fails at the install step.
4. A production hotfix is now stuck too.
5. The team scrambles to pin a different version.
6. Afterwards they put a caching mirror in front of the registry.

**Key terms.** Yank: Marking a published version as not to be used. Unpublish: Removing a published version from a registry. Package mirror: A proxy that caches packages from a public registry.

**What you see.** All builds fail at the install step with 'version not found'. Nothing changed in your repository. Hotfixes cannot ship either.

**Why it happens.** Public registries let authors yank or unpublish versions, and registries remove malicious packages. If your build downloads from the public registry every time, a removed version means no build at all. The whole pipeline depends on a service you do not control.

**How to confirm it.** Install step errors that name a specific package and version. The registry page shows the version as yanked or missing. Every pipeline fails at the same step.

**Going deeper (advanced).** Registries differ. Some keep yanked versions downloadable for existing lockfiles but hide them from new resolution, others remove them. Policies changed after high-profile unpublish events. A mirror also gives you a choke point for policy: allowlists, malware scanning and license checks. Vendoring dependencies into the repository is the extreme form and trades repository size for independence.

**Fix now.** Point the dependency at a still-available version or a cached copy and rebuild.

**Fix for good.** Proxy all package downloads through an internal mirror that keeps copies of what you use. Commit lockfiles. Alert when an upstream version you depend on is yanked, because that is often a security signal.

**Trade-offs.** A mirror is one more service to run, and it can keep serving a version that was yanked for a good reason. Review yank notices instead of ignoring them.

> **Say it in an interview.** Builds that download from the public internet every time inherit its availability. I proxy through a mirror, pin with a lockfile, and treat a yank as a signal to look at.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20yanked-package).

<a id="lockfile-ignored"></a>
### The lockfile is committed but CI ignores it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| CI runs a relaxed install command. | The lockfile was treated as optional by the tool that mattered most. | A control that is not enforced is decoration. |

**In plain words.** A lockfile is a list of exact versions. It only protects you if the build follows it. Some install commands treat the list as a hint and update it if they like. Then you are back to random versions, but now you also think you are safe.

**Step by step.**

1. The team commits a lockfile and feels safe.
2. CI uses the default install command.
3. A developer changes the manifest but forgets the lockfile.
4. CI resolves new versions and builds anyway.
5. The shipped build differs from what anyone tested locally.
6. The team switches CI to the strict install command.

**Key terms.** Manifest: The file where you list the dependencies you want, such as package.json. Strict install: An install that fails if the lockfile and manifest disagree. Drift: Slow, unplanned change away from the intended state.

**What you see.** The team has a lockfile, yet builds still drift. Two builds of the same commit install different versions.

**Why it happens.** Some install commands update the lockfile if it does not match the manifest, or resolve fresh versions anyway. If CI uses the relaxed command, the lockfile is only a suggestion. A developer who forgot to commit lockfile changes also creates a mismatch that CI quietly resolves.

**How to confirm it.** The lockfile changes during the CI install step. Different dependency trees for the same commit in build logs.

**Going deeper (advanced).** Examples are npm ci instead of npm install, yarn install with the immutable flag, and pip install with require-hashes. Hash checking also guards against the registry serving different bytes for the same version. Monorepos with many lockfiles need a check per workspace. Container builds should copy the lockfile before the source so the dependency layer caches correctly.

**Fix now.** Switch CI to the strict install command that fails on mismatch.

**Fix for good.** Use strict installs everywhere. Fail the build if the lockfile changes during install. Add a check that the lockfile matches the manifest in pull requests.

**Trade-offs.** Strict installs fail more often at first, because they reveal mismatches that were hidden. That is the point.

> **Say it in an interview.** A lockfile only helps if CI refuses to deviate from it. I use strict install commands and fail if the lockfile changes during the build.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20lockfile-ignored).

---

## Test failures

<a id="flaky-sleep-test"></a>
### Flaky test: a fixed sleep waits for a background job

*Pipeline console.* GitHub Actions, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.810 ##[group]Run npm run test:integration
  2 09:12:04.708 npm run test:integration
  3 09:12:05.550 shell: /usr/bin/bash -e {0}
  4 09:12:05.893 ##[endgroup]
  5 09:12:06.219 PASS tests/api/orders.int.test.ts
  6 09:12:06.632 FAIL tests/jobs/export.int.test.ts
  7 09:12:07.366   ● export job › writes the CSV to storage
  8 09:12:07.757     expect(received).toBe(expected)
  9 09:12:08.441     Expected: "done"
 10 09:12:08.463     Received: "running"
 11 09:12:09.007        24 |   await queue.add("export", { orderId })
 12 09:12:09.911        25 |   await sleep(2000)
 13 09:12:10.507      > 26 |   expect((await jobs.get(orderId)).status).toBe("done")
 14 09:12:10.698 history: this test failed 11 of the last 50 runs on the same commits that later passed
 15 09:12:10.776 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The test sleeps a fixed 2 seconds and the job sometimes takes longer on CI. The job is still running when the assertion runs, and history shows intermittent failures.
- Wrong: The export feature is broken. The same commits pass on rerun, so the feature works.
- Wrong: The storage service is down. Storage was never reached, the job was still running.
- Wrong: The queue library has a bug. The job completes eventually. The test just checks too early.

**Fix.**

- **Right:** Wait until the job status is done with a deadline instead of sleeping. The test passes as soon as the job finishes and fails only on a real problem.
- Wrong: Increase the sleep to 10 seconds. Slower suite and still a guess under heavier load.
- Wrong: Retry the test 3 times automatically. The flake is hidden and real failures get retried away too.
- Wrong: Delete the test. Export loses its only coverage.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A busier runner fleet made the background job slower. | The test assumed a fixed duration instead of waiting for an observable condition. | Wait for what you need, not for a number of milliseconds. |

**In plain words.** A flaky test passes and fails on the same code. Here the test waits two seconds and hopes the work is done. Usually it is. On a slow machine it is not, and the test fails even though nothing is broken.

**Step by step.**

1. The test enqueues a job and sleeps for 2 seconds
2. On laptops the job takes about 1 second
3. On busy CI runners it sometimes takes 3 seconds
4. The assertion runs before the job finishes
5. The team replaces the sleep with a wait-until helper

**Key terms.** Flaky test: A test that passes and fails without code changes Polling wait: Checking a condition repeatedly until it is true or a deadline passes

**What you see.** One test fails about one run in five with a timeout. Rerunning makes it pass. It fails more on busy runners.

**Why it happens.** The test starts an async job, sleeps for a fixed time and then checks the result. On a fast laptop the job finishes in time. On a loaded runner it does not, so the assertion runs too early.

**How to confirm it.** The failure is a timing assertion. The test code has a sleep. Failure rate rises when runners are busy or tests run in parallel.

**Going deeper (advanced).** Testing libraries have helpers such as waitFor, Awaitility or eventually that poll with a timeout. Fake clocks remove real time from unit tests completely. Track flake rate per test from CI results so the worst offenders get fixed first instead of being rerun forever.

**Fix now.** Quarantine the test so it stops blocking merges and open a ticket with an owner.

**Fix for good.** Replace the sleep with waiting for the condition, with a generous upper bound. Track flaky tests from history.

**Trade-offs.** A longer sleep makes the suite slower and is still a guess.

> **Say it in an interview.** A sleep in a test is a guess about timing. I replace it with waiting for the condition, with a deadline, and I track flake rate per test from CI history so the worst ones get fixed instead of rerun.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20flaky-sleep-test).

<a id="order-dependent-tests"></a>
### Tests pass alone and fail together: shared state

*Pipeline console.* GitLab CI, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.319 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.429 Preparing the "docker" executor
  3 09:12:04.016 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.664 Executing "step_script" stage of the job script
  5 09:12:05.341 $ pytest -q
  6 09:12:05.630 ........................F.........
  7 09:12:06.324 FAILED tests/test_pricing.py::test_default_currency_is_usd - AssertionError: assert 'EUR' == 'USD'
  8 09:12:06.534 $ pytest tests/test_pricing.py::test_default_currency_is_usd
  9 09:12:07.331 1 passed in 0.04s
 10 09:12:07.941 $ pytest tests/test_locale.py tests/test_pricing.py
 11 09:12:08.346 1 failed, 7 passed
 12 09:12:08.941 tests/test_locale.py::test_eu_store sets settings.CURRENCY = "EUR" with no teardown
 13 09:12:09.015 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** test_eu_store changes the global currency setting and does not reset it. The pricing test passes alone and fails only after the locale tests.
- Wrong: The pricing code has a bug. It passes alone with the same code.
- Wrong: pytest is flaky. The failure is deterministic with that order.
- Wrong: The CI database is dirty. The state is an in-memory setting, not a database row.

**Fix.**

- **Right:** Use a fixture that restores settings after test_eu_store and run tests in random order. Each test starts from defaults and hidden coupling surfaces early.
- Wrong: Rename the files so pricing runs first. The coupling is still there and returns when order changes.
- Wrong: Run each test file in a separate CI job. Slower and still breaks within one file.
- Wrong: Change the assertion to accept EUR. The test no longer checks the default.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new test that ran before an existing one and left state behind. | Tests shared mutable state without cleanup. | Every test should leave the world as it found it. |

**In plain words.** Tests should be independent, like separate experiments. If one test changes something shared and leaves it changed, the next test starts in a strange state and fails. Run alone, it starts clean and passes.

**Step by step.**

1. A test sets a feature flag in a shared config object
2. It never resets the flag
3. A later test assumes the default value
4. The later test fails only in the full suite
5. The team adds a reset in afterEach

**Key terms.** Test isolation: Each test runs without being affected by others Teardown: Code that runs after a test to clean up

**What you see.** A test fails in the full suite but passes when run by itself. The failure moved after an unrelated test was added.

**Why it happens.** One test changes shared state, such as a module-level cache, a singleton or a database row, and does not clean up. Whichever test runs after it sees the leftover state.

**How to confirm it.** Run the failing test alone, then with the test before it. Randomise test order to reproduce. Look for globals and missing teardown.

**Going deeper (advanced).** Jest isolates modules per test file but not per test, so state leaks within a file. pytest-randomly and Jest --randomize shuffle order. Bisecting the suite, running halves before the failing test, finds the polluter quickly.

**Fix now.** Reset the shared state in setup or teardown for the offending test.

**Fix for good.** Avoid module-level mutable state in code under test. Run tests in random order in CI to expose hidden coupling.

**Trade-offs.** Strict isolation can make tests slower, for example a fresh database per test. Transactions that roll back are a cheap middle ground.

> **Say it in an interview.** Passes alone, fails in the suite: shared state. Find the test that leaves it behind, add teardown, randomise order in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20order-dependent-tests).

<a id="timezone-dst-test"></a>
### A date test fails in CI because the runner is in UTC

*Pipeline console.* GitHub Actions, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.594 ##[group]Run npm test
  2 09:12:04.216 npm test
  3 09:12:04.906 shell: /usr/bin/bash -e {0}
  4 09:12:05.116 ##[endgroup]
  5 09:12:05.394 TZ=Etc/UTC (runner default)
  6 09:12:06.069 FAIL src/reports/daily.test.ts
  7 09:12:06.689   ● daily totals › groups late orders into the same day
  8 09:12:06.876     Expected: {"2026-03-08": 3}
  9 09:12:07.693     Received: {"2026-03-08": 1, "2026-03-09": 2}
 10 09:12:08.124        const orders = [at("2026-03-08T21:30:00-05:00"), ...]
 11 09:12:08.402 local developer runs: TZ=America/New_York
 12 09:12:09.216 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The code groups by the machine's local day and CI runs in UTC while the expectation assumed New York time. Orders after 19:00 New York time fall on the next UTC day.
- Wrong: The fixture timestamps are malformed. They parse correctly with an offset.
- Wrong: The grouping function lost orders. The total count is the same, split across two days.
- Wrong: Jest fake timers are broken. Fake timers are not in use here.

**Fix.**

- **Right:** Pass the store's time zone explicitly when computing the day and freeze the clock in tests. Same answer on every machine.
- Wrong: Set TZ=America/New_York in the CI workflow. CI goes green and stores in other zones still get wrong reports.
- Wrong: Change the expected output to the UTC split. The test would then bless the bug.
- Wrong: Skip the test on CI. The bug ships to users in other zones.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Running the suite on runners set to UTC. | Code depended on the machine's local time zone. | Time zone is an input. Pass it explicitly. |

**In plain words.** Your laptop knows what time zone you are in. A CI machine usually uses UTC. Code that quietly uses the machine's zone gives different answers on each. A test written with your local answer fails on the CI machine.

**Step by step.**

1. A report groups orders by local day
2. Developers in a UTC minus 5 zone write the expected output
3. CI runners run in UTC
4. Orders near midnight land on a different day
5. The test fails and the team passes the zone explicitly

**Key terms.** UTC: Coordinated Universal Time, the common reference time DST: Daylight saving time, when clocks shift by an hour

**What you see.** A test about end-of-day reports fails in CI and passes for developers. It also failed on the day clocks changed.

**Why it happens.** The code uses the machine's local time zone. Developer laptops are set to their own zone, CI runners use UTC. The expected value in the test was written in local time. DST days add another hour of difference.

**How to confirm it.** Print the TZ in CI. Run the test locally with TZ=UTC. Look for new Date() without a zone and for local-time formatting.

**Going deeper (advanced).** Run the suite with TZ set to a zone with DST and one far from UTC, such as America/Los_Angeles and Asia/Kolkata, to catch these bugs. Freeze the clock with a fake timer so tests do not depend on today. Locale affects number and date formatting too.

**Fix now.** Set the time zone explicitly in the code path or in the test.

**Fix for good.** Store and compute times in UTC, convert only for display with an explicit zone. Run tests under several zones and with a fixed clock.

**Trade-offs.** Forcing TZ in CI hides real bugs that users in other zones will see.

> **Say it in an interview.** CI runners are usually UTC. If a date test only fails there, I look for code that silently uses the machine's zone.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20timezone-dst-test).

<a id="test-hits-real-api"></a>
### A unit test calls a real external API

*Pipeline console.* Jenkins, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.546 [Pipeline] stage
  2 09:12:04.018 [Pipeline] { (Unit tests)
  3 09:12:04.757 [Pipeline] sh
  4 09:12:04.905 + pytest tests/unit
  5 09:12:05.149 tests/unit/test_refunds.py::test_partial_refund FAILED
  6 09:12:05.551 E   payments.errors.RateLimited: 429 Too Many Requests from https://sandbox.payments.example.net/v1/refunds
  7 09:12:06.083 E   Retry-After: 30
  8 09:12:06.792 tests/unit/test_refunds.py:14: client = PaymentsClient(api_key=os.environ["PAYMENTS_SANDBOX_KEY"])
  9 09:12:06.885 7 other pipelines ran unit tests in the same minute
 10 09:12:07.799 [Pipeline] }
 11 09:12:08.273 ERROR: script returned exit code 1
 12 09:12:08.620 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A unit test calls the real payment sandbox and hits its rate limit. The error is a 429 from an external host in a unit test.
- Wrong: The refund logic is wrong. The test never reached an assertion.
- Wrong: The sandbox key expired. An expired key gives 401, not 429.
- Wrong: The runner has no internet. The request got an answer from the vendor.

**Fix.**

- **Right:** Stub PaymentsClient in unit tests and move vendor checks to a separate contract job. Unit tests no longer depend on the vendor.
- Wrong: Add a 30 second retry. Slower runs and still fails at busy times.
- Wrong: Ask the vendor for a higher limit. The test still depends on their uptime.
- Wrong: Run unit tests one pipeline at a time. Queues every team behind a vendor limit.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Vendor sandbox rate limits during a busy day. | A unit test depended on an external service. | If a test needs the network, it is not a unit test. |

**In plain words.** Unit tests should test your code alone and run in a sealed box. If one of them talks to an outside company's service, it fails whenever that service is slow, down or says too many requests, even when your code is fine.

**Step by step.**

1. A refund helper is tested without a stub
2. The test calls the payment sandbox directly
3. Many pipelines run in parallel
4. The sandbox returns 429 Too Many Requests
5. The unit job fails for a reason unrelated to the code

**Key terms.** Stub: A fake that returns fixed answers instead of calling a real service Rate limit: A cap on requests per time window

**What you see.** Unit tests fail with a connection error or a 429 from a payment sandbox. It happens more when many pipelines run at once.

**Why it happens.** A unit test exercises code that calls a third-party API with no stub. It worked when the sandbox was reachable and not rate limited. Now it depends on the network, the vendor's uptime and its rate limits.

**How to confirm it.** Errors mention an external host. Block outbound network in the test job and see which tests fail.

**Going deeper (advanced).** Tools like nock, responses or WireMock record or fake HTTP. pytest-socket and similar tools fail any test that opens a socket. Consumer-driven contract tests with Pact let the vendor side verify your expectations without you calling them on every build.

**Fix now.** Stub the client in the unit test.

**Fix for good.** Block network access in unit test jobs. Keep a few contract or integration tests against the sandbox in a separate, non-blocking job with retries and a budget.

**Trade-offs.** Stubs can drift from the real API. Contract tests catch that drift without making every unit run depend on the vendor.

> **Say it in an interview.** Unit tests should not need the internet. I stub external clients, block network in unit jobs and keep vendor checks in a separate contract job.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20test-hits-real-api).

<a id="parallel-test-race"></a>
### Tests race each other when run in parallel

*Pipeline console.* GitHub Actions, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.867 ##[group]Run pytest -n 4 tests/integration
  2 09:12:04.508 pytest -n 4 tests/integration
  3 09:12:05.301 shell: /usr/bin/bash -e {0}
  4 09:12:05.639 ##[endgroup]
  5 09:12:05.739 [gw2] PASSED tests/integration/test_signup.py::test_creates_user
  6 09:12:06.108 [gw0] FAILED tests/integration/test_admin.py::test_create_admin
  7 09:12:06.622 E   psycopg.errors.UniqueViolation: duplicate key value violates unique constraint "users_pkey"
  8 09:12:06.680 E   DETAIL:  Key (id)=(1) already exists.
  9 09:12:06.953 both tests insert User(id=1) into DATABASE_URL=postgres://ci@db/test (shared by all workers)
 10 09:12:07.088 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Parallel workers share one database and two tests insert the same fixed id. Duplicate key on id 1 with a single shared DATABASE_URL.
- Wrong: The users table migration is missing. The table exists and enforced its primary key.
- Wrong: Postgres is overloaded. Overload gives timeouts, not unique violations.
- Wrong: The signup code creates duplicate users. The collision is between two different tests.

**Fix.**

- **Right:** Give each xdist worker its own schema and use generated ids. Tests can no longer collide.
- Wrong: Turn parallelism off for good. The suite returns to double the time.
- Wrong: Retry failed tests once. Collisions are hidden and data bugs slip by.
- Wrong: Truncate all tables before each test. Other workers lose their rows mid-test.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Enabling parallel workers on a suite built for serial runs. | Tests shared a database and used fixed identifiers. | Parallelism exposes every shared thing your tests touch. |

**In plain words.** Running tests side by side saves time. But if two tests write to the same table with the same IDs at the same moment, they collide. Each test is fine alone. Together they trip over each other.

**Step by step.**

1. The team enables 4 parallel workers
2. All workers point at one test database
3. Two tests insert user id 1 at once
4. One gets a duplicate key error
5. The team gives each worker its own schema

**Key terms.** Race condition: A bug where the result depends on timing between concurrent actions Unique constraint: A database rule that forbids duplicate values

**What you see.** Turning on parallel test workers cut time in half and added random failures about duplicate keys and missing rows.

**Why it happens.** All workers use the same test database and the same fixed IDs. Two tests insert or delete the same rows at the same time.

**How to confirm it.** Failures appear only with parallelism. Errors are unique constraint violations or rows deleted under another test.

**Going deeper (advanced).** pytest-xdist exposes a worker id that you can use to name a schema per worker. Jest has JEST_WORKER_ID for the same purpose. Template databases in Postgres make creating a fresh database per worker fast.

**Fix now.** Run the affected tests serially while you fix isolation.

**Fix for good.** Give each worker its own database or schema, use unique generated IDs and wrap tests in transactions that roll back.

**Trade-offs.** Per-worker databases need setup time. They are what makes parallel tests trustworthy.

> **Say it in an interview.** Parallel tests need their own data. One schema per worker fixes most of it.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20parallel-test-race).

<a id="port-in-use"></a>
### Test server cannot start: address already in use

*Pipeline console.* Jenkins, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.540 [Pipeline] stage
  2 09:12:03.890 [Pipeline] { (Integration tests)
  3 09:12:04.319 [Pipeline] sh
  4 09:12:04.350 + npm run test:integration
  5 09:12:04.901 > server listening attempt on 0.0.0.0:3000
  6 09:12:05.814 Error: listen EADDRINUSE: address already in use 0.0.0.0:3000
  7 09:12:06.124     at Server.setupListenHandle [as _listen2] (node:net:1904:16)
  8 09:12:06.387 + ss -ltnp | grep 3000
  9 09:12:06.737 LISTEN 0 511 0.0.0.0:3000 users:(("node",pid=48812)) started 2 days ago by job orders-ci #4411
 10 09:12:07.260 [Pipeline] }
 11 09:12:07.577 ERROR: script returned exit code 1
 12 09:12:08.170 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A leftover server from an old job still holds port 3000 on this agent. ss shows a node process from job 4411 two days ago.
- Wrong: The app has a bug binding the port. Any process would fail to bind a taken port.
- Wrong: The firewall blocks port 3000. A firewall does not cause EADDRINUSE.
- Wrong: Node is out of memory. The error is about the address, not memory.

**Fix.**

- **Right:** Kill the stray process, bind tests to port 0 and run on ephemeral agents. No fixed port to collide on.
- Wrong: Change the port to 3001. The next leftover process takes 3001.
- Wrong: Retry the job on the same agent. The port is still taken.
- Wrong: Reboot the agent every day. Collisions still happen between reboots.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A job that did not stop its test server. | Tests used a fixed port on runners that are reused or shared. | Never assume a port is free on a shared machine. |

**In plain words.** A server listens on a numbered port, like a door number. Only one program can use a door at a time. If an old test server from an earlier job is still using door 3000, the new one cannot open it.

**Step by step.**

1. An earlier job crashes and leaves a node server running
2. The runner is reused for the next job
3. The new test tries to listen on 3000
4. The OS refuses with EADDRINUSE
5. The team switches to random ports and ephemeral runners

**Key terms.** Port: A number that identifies a network service on a host EADDRINUSE: The error when a port is already taken

**What you see.** Integration tests fail with EADDRINUSE on port 3000 on self-hosted runners. On hosted runners they pass.

**Why it happens.** A previous job on the same runner left a server process running, or two jobs run on one host and both bind a fixed port.

**How to confirm it.** The error names the port. lsof or ss on the runner shows which process holds it.

**Going deeper (advanced).** Port 0 asks the operating system for any free port, and server.address().port tells you which one you got. Process supervisors in CI should kill the job's process group on exit. Containers give each job its own network namespace.

**Fix now.** Kill the stray process and clean the runner.

**Fix for good.** Bind to port 0 to get a free port, run tests in containers and use ephemeral runners.

**Trade-offs.** Dynamic ports need the test to read back the chosen port. It is a small change.

> **Say it in an interview.** Fixed ports collide on shared hosts. I use port 0 and ephemeral or containerised runners.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20port-in-use).

<a id="test-db-not-migrated"></a>
### Integration tests fail: relation does not exist

*Pipeline console.* GitLab CI, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.414 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.583 Preparing the "docker" executor
  3 09:12:03.968 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.020 Executing "step_script" stage of the job script
  5 09:12:04.914 $ bundle exec rspec spec/integration
  6 09:12:05.647 restoring db snapshot test-2025-12-01.sql (schema_migrations max = 20251128)
  7 09:12:06.024 skipping db:migrate (CI_FAST_SETUP=1)
  8 09:12:06.059 ActiveRecord::StatementInvalid:
  9 09:12:06.975   PG::UndefinedTable: ERROR:  relation "refunds" does not exist
 10 09:12:07.186 # ./spec/integration/refunds_spec.rb:12
 11 09:12:07.294 db/migrate/20260110120000_create_refunds.rb present in repo
 12 09:12:08.128 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The job restores an old snapshot and skips migrations, so the new refunds table was never created. The snapshot is from December and db:migrate is skipped.
- Wrong: The migration file has a syntax error. It never ran, so it could not fail.
- Wrong: Postgres is down. Postgres answered with a precise missing table error.
- Wrong: The spec uses the wrong table name. The name matches the new migration.

**Fix.**

- **Right:** Always run db:migrate after restoring the snapshot. The schema is current for every job.
- Wrong: Remove the refunds tests. The new feature goes untested.
- Wrong: Update the snapshot by hand. It goes stale again on the next migration.
- Wrong: Rerun the pipeline. The setup is the same every time.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new migration with a CI job that did not apply it. | The test database was built by a separate, stale step. | Build test schemas the same way you build prod schemas. |

**In plain words.** The database needs its tables created before tests can use them. Migrations are the scripts that create them. If CI forgets to run the new script, the table is missing and every test that needs it fails.

**Step by step.**

1. A pull request adds a refunds table migration
2. The CI job restores a database snapshot from last month
3. Migrations are not run after the restore
4. Tests query refunds and fail
5. The team runs migrations in setup

**Key terms.** Migration: A versioned script that changes the database schema Schema version: The latest migration applied to a database

**What you see.** Integration tests fail with relation does not exist for a table added in this pull request.

**Why it happens.** The CI job starts a fresh database and runs tests, but the migration step runs a fixed list of old scripts or was skipped. The new table was never created.

**How to confirm it.** The error names the new table. Check whether migrations ran in the job log and which version the database is at.

**Going deeper (advanced).** Snapshot restores can speed up setup, but always follow them with a migration run so new scripts apply. A test that compares the migrated schema with the ORM models catches missing migrations too. Some teams also fail the job if the schema version in the database is older than the newest migration file in the repository.

**Fix now.** Run the migration tool against the test database before tests.

**Fix for good.** Make the test setup run all migrations from scratch on every job. Fail if the schema version does not match the latest migration.

**Trade-offs.** Running migrations each time takes seconds. Using a stale snapshot is faster and lies.

> **Say it in an interview.** Tests must run against the schema the code expects. I run migrations in test setup and check the version.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20test-db-not-migrated).

<a id="snapshot-blind-update"></a>
### Snapshot tests updated blindly hide a regression

*Pipeline console.* GitHub Actions, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.889 ##[group]Run npx playwright test smoke/
  2 09:12:03.938 npx playwright test smoke/
  3 09:12:04.689 shell: /usr/bin/bash -e {0}
  4 09:12:05.526 ##[endgroup]
  5 09:12:06.034 Running 6 tests using 2 workers
  6 09:12:06.453   ✓ home loads (1.2s)
  7 09:12:07.226 ✘ product page shows the price (3.4s)
  8 09:12:08.067   Error: expect(locator).toBeVisible() failed
  9 09:12:08.726   Locator: getByTestId('price')
 10 09:12:08.774 PR #2290: "refactor button" updated 40 files under __snapshots__/ with jest -u
 11 09:12:09.059 snapshot ProductCard.test.tsx.snap: removed <span data-testid="price">
 12 09:12:09.239 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The refactor removed the price element and the snapshot update blessed it without review. The snapshot diff shows the price span removed in a bulk update.
- Wrong: Playwright is flaky. The price element is genuinely gone from the snapshot and the page.
- Wrong: Staging data has no prices. The element itself is missing, not its value.
- Wrong: The smoke test selector is wrong. The test id existed before the refactor.

**Fix.**

- **Right:** Restore the price element, review each snapshot change and run Jest with --ci. The regression is fixed and blind updates are harder.
- Wrong: Update the smoke test to not check the price. The missing price ships to customers.
- Wrong: Run jest -u again. It saves the broken output a second time.
- Wrong: Retry the smoke job. The element is missing every time.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A refactor that changed many snapshots at once. | Snapshot updates were accepted without review. | A test you update without reading is no longer a test. |

**In plain words.** A snapshot test saves what a component looked like and complains when it changes. If you change many things at once, it is tempting to accept all new pictures without looking. Then a real mistake gets saved as the new correct answer.

**Step by step.**

1. A refactor touches a shared Button component
2. 40 snapshot files change
3. The author runs the update flag and commits
4. One snapshot now shows a missing price
5. The e2e smoke test in staging catches it

**Key terms.** Snapshot test: A test that compares output with a stored copy Update flag: A command option that overwrites stored snapshots

**What you see.** A UI bug shipped even though snapshot tests exist. The pull request that caused it updated 40 snapshots with one command.

**Why it happens.** Snapshot tests compare output with a saved copy. When many snapshots change, people run the update flag and commit without reading the diff. The test then confirms the new, broken output.

**How to confirm it.** Look for pull requests with large snapshot updates and no explanation. In CI, the snapshot check passes but a visual or behaviour check fails.

**Going deeper (advanced).** Jest runs with --ci to refuse writing new snapshots in CI, so missing snapshots fail instead of being silently created. Inline snapshots keep the expected output next to the test, which makes review easier. Visual regression tools show image diffs that are easier to judge than serialized trees.

**Fix now.** Revert the snapshot update and review each changed snapshot.

**Fix for good.** Keep snapshots small and focused, require review of snapshot diffs and fail CI if snapshots are written during CI runs.

**Trade-offs.** Small snapshots take more effort to write. Huge snapshots get rubber stamped.

> **Say it in an interview.** A snapshot test is only as good as the review of its diffs. I keep them small and make CI fail on obsolete or written snapshots.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20snapshot-blind-update).

<a id="coverage-gate-drop"></a>
### Coverage gate fails after a large file is added

*Pipeline console.* GitLab CI, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.749 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.164 Preparing the "docker" executor
  3 09:12:04.303 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.812 Executing "step_script" stage of the job script
  5 09:12:05.626 $ npm test -- --coverage
  6 09:12:06.319 File                 | % Stmts | % Branch | % Lines
  7 09:12:06.389 src/import/csv.ts    |   31.4  |   12.5   |   30.9
  8 09:12:07.245 src/orders/*.ts      |   92.1  |   85.0   |   91.7
  9 09:12:07.902 All files            |   78.2  |   69.4   |   78.0
 10 09:12:08.516 Jest: "global" coverage threshold for lines (80%) not met: 78.0%
 11 09:12:09.066 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The new csv import module has about 31 percent coverage and drags the total below 80. The per-file table shows csv.ts far below everything else.
- Wrong: Some tests failed. The failure is the coverage threshold, not a test.
- Wrong: The coverage tool is misconfigured. Other files report normal numbers.
- Wrong: Old code lost tests. orders files are still above 90 percent.

**Fix.**

- **Right:** Add tests for csv.ts error and edge paths and gate on diff coverage. New code is tested and the gate measures the change.
- Wrong: Lower the threshold to 75 percent. The bar drops for everyone.
- Wrong: Exclude src/import from coverage. The untested code becomes invisible.
- Wrong: Add a test that imports csv.ts without assertions. Coverage rises and nothing is checked.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A large module merged with thin tests. | New code was not tested enough and the gate only saw the total. | Measure coverage where the change is. |

**In plain words.** Coverage measures how much code runs during tests. Many teams require a minimum. When you add a big file with few tests, the overall number drops below the line and the pipeline stops you.

**Step by step.**

1. A team adds an 800 line import module
2. Its tests only cover the happy path
3. Total coverage drops from 81 to 78 percent
4. The gate fails the pipeline
5. The team adds tests for error paths

**Key terms.** Code coverage: The share of code lines run by tests Diff coverage: Coverage of only the lines changed in a pull request

**What you see.** The pipeline fails with coverage 78.2 percent below the 80 percent threshold. The pull request adds a new module and its tests.

**Why it happens.** A global coverage threshold compares the total. A large new file with few tests pulls the total down. The gate blocks the change even though older code did not change.

**How to confirm it.** Look at the coverage report per file. The new file has low coverage.

**Going deeper (advanced).** Coverage says what ran, not what was checked. A test with no assertions still adds coverage. Mutation testing measures whether tests would catch changes. Combine a modest global floor with a stricter diff coverage target.

**Fix now.** Add tests for the important paths of the new module.

**Fix for good.** Gate on coverage of changed lines in the pull request rather than only on a global number. Do not chase 100 percent.

**Trade-offs.** Lowering the threshold makes the gate useless. Excluding the file hides untested code.

> **Say it in an interview.** A coverage gate should push tests for new code. I prefer diff coverage over a global number that punishes or rewards the wrong things.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20coverage-gate-drop).

<a id="mocks-hide-contract-break"></a>
### Mocks pass while the real API changed

*Pipeline console.* GitHub Actions, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.264 ##[group]Run npm run smoke -- --env staging
  2 09:12:04.065 npm run smoke -- --env staging
  3 09:12:04.561 shell: /usr/bin/bash -e {0}
  4 09:12:05.390 ##[endgroup]
  5 09:12:05.462 ✗ order confirmation shows customer name
  6 09:12:06.311   TypeError: Cannot read properties of undefined (reading 'split')
  7 09:12:06.851     at formatName (src/clients/customer.ts:31:24)
  8 09:12:07.353 GET https://customer.staging.internal/v2/customers/812 -> {"id":812,"displayName":"Ada L"}
  9 09:12:08.152 unit tests: 214 passed (customer client mocked with fixtures/customer.json containing "fullName")
 10 09:12:08.358 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The customer API renamed fullName to displayName and the unit test mock still uses the old field. The real response has displayName while fixtures use fullName.
- Wrong: Staging data is missing names. The response contains a name under a different key.
- Wrong: formatName has a new bug. The code is unchanged and expects fullName.
- Wrong: The staging deploy failed. The service ran and called the API.

**Fix.**

- **Right:** Update the client to displayName and add a consumer contract that the customer team verifies. Today's break is fixed and the next one fails in their pipeline.
- Wrong: Update the mock fixture only. Unit tests break correctly but no process stops it next time.
- Wrong: Skip the smoke test. The bug goes to prod.
- Wrong: Ask the customer team to rename it back. It may help today but nothing prevents the next change.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The provider renamed a field in a minor release. | Nothing tested the consumer's expectations against the real provider. | A mock is a promise nobody else signed. |

**In plain words.** When your code calls another service, tests often use a fake version that answers the way you expect. If the real service changes its answers, your fake does not, so tests keep passing while the real thing breaks.

**Step by step.**

1. The orders service mocks the customer API
2. The customer team renames fullName to displayName
3. Their release ships to staging
4. Orders unit tests still pass with the old mock
5. Smoke tests in staging fail on the missing field

**Key terms.** Mock: A fake dependency used in tests Contract test: A test that checks two services agree on the shape of requests and responses

**What you see.** All tests are green but the service fails in staging calling another team's API. The response field was renamed.

**Why it happens.** Unit tests mock the other service with a hand-written response. The provider renamed a field. Mocks still return the old shape, so nothing in your pipeline notices.

**How to confirm it.** Staging errors show a missing field. Compare the provider's current schema with your mock data.

**Going deeper (advanced).** Pact stores consumer expectations as pacts that the provider verifies in its own pipeline, and can-i-deploy checks compatibility before release. Schema registries and OpenAPI diff tools catch breaking changes at the provider. Version APIs and deprecate fields before removing them.

**Fix now.** Update the client to the new field and coordinate with the provider about the change.

**Fix for good.** Use consumer-driven contract tests so the provider's pipeline fails when it breaks a consumer's expectations.

**Trade-offs.** Contract testing needs both teams to adopt it. It replaces late staging surprises with early, specific failures.

> **Say it in an interview.** Mocks encode your assumptions, so they never notice when the provider changes. Contract tests make the provider check those assumptions on every build.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20mocks-hide-contract-break).

<a id="wait-for-dependency"></a>
### Integration tests start before the database is ready

*Pipeline console.* GitHub Actions, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.640 ##[group]Run go test ./integration/...
  2 09:12:04.554 go test ./integration/...
  3 09:12:05.252 shell: /usr/bin/bash -e {0}
  4 09:12:05.413 ##[endgroup]
  5 09:12:06.066 Starting postgres service container
  6 09:12:06.322 /usr/bin/docker create --name postgres_5a1c --network github_network -p 5432:5432 postgres:16
  7 09:12:06.558 --- FAIL: TestCreateOrder (0.01s)
  8 09:12:07.129     db_test.go:22: dial tcp 127.0.0.1:5432: connect: connection refused
  9 09:12:07.244 --- FAIL: TestListOrders (0.01s)
 10 09:12:07.371 --- PASS: TestRefundOrder (0.08s)
 11 09:12:07.817 postgres log: 09:12:11.902 database system is ready to accept connections (3.1s after tests started)
 12 09:12:08.527 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Tests started before Postgres finished starting because there is no health check. Early tests are refused and Postgres reports ready seconds later.
- Wrong: Postgres crashed. Later tests pass against the same database.
- Wrong: The test uses the wrong port. Later tests connect on the same port.
- Wrong: The orders code leaks connections. The failures are at startup, not exhaustion.

**Fix.**

- **Right:** Add a pg_isready health check to the service so the job waits. Tests start only when the database accepts connections.
- Wrong: Add sleep 30 before tests. Wastes time on fast runners and may still be short.
- Wrong: Retry each test on connection errors. Hides real connection bugs.
- Wrong: Run tests twice. Doubles time and does not fix the order.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cold runner pulling and initialising the database image. | The pipeline treated container started as dependency ready. | Wait on readiness, not on start. |

**In plain words.** Starting a database takes a few seconds after its container starts. If tests begin immediately, they knock on a door that is not open yet. Waiting until the database says it is ready avoids this.

**Step by step.**

1. The job starts a Postgres service container
2. Tests begin as soon as the container is running
3. Postgres is still running init scripts
4. The first connections are refused
5. The team adds a health check with pg_isready

**Key terms.** Health check: A command that tells whether a service is ready Service container: A container started next to the job for tests to use

**What you see.** The first integration tests fail with connection refused and later ones pass. It happens on cold runners.

**Why it happens.** The pipeline starts a database container and immediately runs tests. The container is running but the database inside is still initialising, so early connections are refused.

**How to confirm it.** Connection refused errors at the start only. Container logs show the database ready message after the first failures.

**Going deeper (advanced).** GitHub Actions service containers support health check options so the job waits. Docker compose depends_on with condition service_healthy does the same. Testcontainers has wait strategies for log lines or ports.

**Fix now.** Add a health check or wait-for step that blocks until the database accepts connections.

**Fix for good.** Use service containers with health checks, or testcontainers wait strategies, so tests start only when dependencies are ready.

**Trade-offs.** A fixed sleep is simpler but either wastes time or is too short.

> **Say it in an interview.** Running is not ready. I wait on a real readiness check for test dependencies.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20wait-for-dependency).

<a id="brittle-e2e-selectors"></a>
### End-to-end tests break on every UI tweak

*Pipeline console.* GitLab CI, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.375 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.401 Preparing the "docker" executor
  3 09:12:03.866 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.395 Executing "step_script" stage of the job script
  5 09:12:04.741 $ npx playwright test
  6 09:12:05.652 ✘ checkout › can place an order (30.1s)
  7 09:12:06.471   TimeoutError: locator.click: Timeout 30000ms exceeded.
  8 09:12:06.615   waiting for locator('text=Place order')
  9 09:12:06.788 screenshot: checkout-page.png shows a button labelled "Buy now"
 10 09:12:07.654 + git log -1 --format=%s
 11 09:12:08.008 copy: rename Place order to Buy now
 12 09:12:08.900 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The test selects the button by its old text and the label changed. The screenshot shows the button with the new label.
- Wrong: The checkout page is broken. The button is visible and enabled in the screenshot.
- Wrong: The timeout is too short. The element with that text will never appear.
- Wrong: Playwright browsers are outdated. The page rendered fine.

**Fix.**

- **Right:** Select the button by role and test id instead of text. Copy changes no longer break tests.
- Wrong: Change the selector to text=Buy now. It breaks again on the next copy change.
- Wrong: Raise the timeout to 60 seconds. Waits longer for text that will not appear.
- Wrong: Delete the checkout test. The most important user flow loses coverage.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A copy change from Place order to Buy now. | Selectors were coupled to presentation details. | Tie tests to intent, not to looks. |

**In plain words.** End-to-end tests click through the app like a user. They need a way to find buttons. If they find a button by its exact words or colour class, any small design change breaks them even though the app still works.

**Step by step.**

1. Tests find the checkout button by its text Place order
2. Marketing changes the label to Buy now
3. The app works and users are happy
4. Ten tests fail with element not found
5. The team switches to role and test id selectors

**Key terms.** Selector: The rule a test uses to find an element Test id: An attribute added only so tests can find an element

**What you see.** A copy change to a button label breaks ten Playwright tests. The feature works fine.

**Why it happens.** The tests find elements by text, CSS classes or deep DOM paths. Harmless UI changes move or rename those, so tests fail without a real regression.

**How to confirm it.** The failure is element not found, and a screenshot shows the element is present with different text or classes.

**Going deeper (advanced).** Playwright and Testing Library recommend getByRole with an accessible name, which also nudges the UI toward accessibility. Trace viewers and screenshots on failure make diagnosis fast. Avoid nth-child and long CSS chains completely.

**Fix now.** Update the selectors to stable roles or test ids.

**Fix for good.** Select by accessible role and name or by dedicated test ids. Keep end-to-end tests few and focused on key user flows.

**Trade-offs.** Test ids add attributes to markup. They make intent explicit and stop churn.

> **Say it in an interview.** E2E tests should break when behaviour breaks, not when styling changes. I use roles and test ids and keep the suite small.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20brittle-e2e-selectors).

<a id="ci-only-secret-test"></a>
### Test passes locally and fails in CI: missing secret on fork PRs

*Pipeline console.* GitHub Actions, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.618 ##[group]Run npm run test:integration
  2 09:12:04.076 npm run test:integration
  3 09:12:04.246 shell: /usr/bin/bash -e {0}
  4 09:12:04.828 ##[endgroup]
  5 09:12:04.891 Secret source: None
  6 09:12:05.250 GITHUB_TOKEN Permissions: Contents: read, Metadata: read
  7 09:12:05.503 ● geocoder › resolves an address
  8 09:12:06.100   Error: MAPS_API_KEY is empty
  9 09:12:06.427 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Fork pull requests do not receive secrets, so MAPS_API_KEY is empty. Secret source is None, which is what GitHub shows for pull requests from forks, and the key is empty.
- Wrong: The maps key was revoked. A revoked key gives a 401 from the maps API, not an empty variable.
- Wrong: The contributor broke the geocoder. The test fails before any geocoding happens.
- Wrong: The CI runner has no internet. The error is an empty key, not a network error.

**Fix.**

- **Right:** Stub the maps client in pull request tests and run the real call in a trusted post-merge job. Fork pull requests pass and secrets stay safe.
- Wrong: Switch the workflow to pull_request_target and check out the fork. Untrusted code then runs with your secrets.
- Wrong: Hardcode a key in the test. The key leaks to the public.
- Wrong: Ask contributors to add their own key. They cannot set secrets in your repository.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An outside contributor's pull request. | Pull request tests depended on secrets that forks never receive. | Untrusted code must never see secrets. Design tests around that. |

**In plain words.** Open source projects get changes from strangers. CI does not hand passwords to a stranger's code, or they could steal them. If a test needs a password, it fails for strangers' changes.

**Step by step.**

1. A test calls a maps API with a key from CI secrets
2. A contributor opens a pull request from a fork
3. CI runs without secrets for safety
4. The key is empty and the test fails
5. Maintainers move that test to a trusted job

**Key terms.** Fork: A copy of a repository under another account Trusted workflow: A workflow that only runs code already approved by maintainers

**What you see.** Tests pass on branches in the main repository and fail on pull requests from forks with an empty API key error.

**Why it happens.** CI platforms do not give secrets to workflows triggered by pull requests from forks, to stop secret theft. Tests that need a secret fail there.

**How to confirm it.** Failures only on fork pull requests. The variable is empty in those runs.

**Going deeper (advanced).** On GitHub, pull_request from forks gets no secrets and a read-only token. pull_request_target runs with secrets in the base repository context, which is dangerous if it checks out and runs the fork's code. Use labels or environments with required reviewers to gate trusted runs.

**Fix now.** Skip or stub secret-dependent tests on fork pull requests with a clear message.

**Fix for good.** Design unit tests to need no secrets. Run secret-dependent integration tests after merge or with a maintainer-approved trusted workflow.

**Trade-offs.** Giving secrets to forks would make tests pass and let anyone steal them.

> **Say it in an interview.** Forks never get secrets, by design. Tests that need them belong in a trusted post-merge or approved job.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ci-only-secret-test).

<a id="random-seed-test"></a>
### A test fails only with some random seeds

*Pipeline console.* GitHub Actions, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.755 ##[group]Run pytest tests/test_slugs.py
  2 09:12:04.282 pytest tests/test_slugs.py
  3 09:12:04.630 shell: /usr/bin/bash -e {0}
  4 09:12:05.300 ##[endgroup]
  5 09:12:05.433 FAILED tests/test_slugs.py::test_slug_is_never_empty
  6 09:12:05.612 AssertionError: assert '' != ''
  7 09:12:06.282  where '' = slugify('🎉🎉')
  8 09:12:06.552 Falsifying example: test_slug_is_never_empty(name='🎉🎉')
  9 09:12:06.930 You can reproduce this example by temporarily adding @reproduce_failure('6.112.0', b'AXicY2BgYAAAAAQAAQ==')
 10 09:12:07.267 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Random input found a real bug: slugify returns an empty string for emoji-only names. The falsifying example is emoji only and the slug is empty.
- Wrong: The test is flaky and should be retried. The failing input is recorded and fails every time.
- Wrong: Hypothesis is broken. It produced a valid input and a reproduction blob.
- Wrong: The runner locale is wrong. The bug is in handling non-letter characters.

**Fix.**

- **Right:** Make slugify fall back to a safe value for names with no letters and keep the generated test. The real bug is fixed and the test keeps hunting.
- Wrong: Pin a seed so the emoji case never comes up. The bug stays for real users with emoji names.
- Wrong: Filter emoji out of generated names. The test stops exploring the case that found the bug.
- Wrong: Mark the test as flaky. A real bug gets labelled as noise.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A random input that hit an untested edge case. | The test used randomness without logging a seed to reproduce it. | Random is fine. Unrepeatable is not. |

**In plain words.** Some tests try random inputs to find surprises. That is useful. But if the test does not record which random numbers it used, when it fails nobody can rerun the same case to see the bug.

**Step by step.**

1. A slug generator test uses random names
2. One run gets a name made only of emoji
3. The slug becomes empty and the test fails
4. Nobody can reproduce it because the seed was not logged
5. The team logs seeds and fixes the empty slug case

**Key terms.** Seed: The starting value that makes a random sequence repeatable Property-based test: A test that checks a rule over many generated inputs

**What you see.** A property or data-generation test fails once in a while with different inputs each time. Nobody can reproduce it locally.

**Why it happens.** The test uses random data without a fixed or recorded seed. Most inputs pass. Rare inputs, such as an empty string or a leap day, hit a real bug. Without the seed nobody can replay it.

**How to confirm it.** Look for random generators in tests. Check whether the framework prints the seed. Run many iterations locally.

**Going deeper (advanced).** Hypothesis and fast-check record failing examples and shrink them to the smallest failing input. Jest and pytest plugins can set a global seed per run and print it. Treat a seed failure as a real bug report, not as flakiness.

**Fix now.** Print and record the seed, reproduce with it and fix the edge case it found.

**Fix for good.** Always log the seed and allow passing it in. Keep randomized tests, they find real bugs, but make them reproducible.

**Trade-offs.** Fixing the seed forever makes tests stable and stops them from finding new cases. Log seeds instead.

> **Say it in an interview.** Random tests are great at finding edge cases if the seed is logged. I make every failure replayable.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20random-seed-test).

<a id="float-compare-test"></a>
### Floating point comparison fails on another CPU

*Pipeline console.* GitLab CI, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.861 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.450 Preparing the "docker" executor
  3 09:12:04.629 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:05.348 Executing "step_script" stage of the job script
  5 09:12:06.103 $ npm test
  6 09:12:06.773 matrix: { arch: arm64 }
  7 09:12:07.238 ● discounts › applies 10 percent to 3.00
  8 09:12:07.520   expect(received).toBe(expected) // Object.is equality
  9 09:12:07.761   Expected: 0.3
 10 09:12:07.995   Received: 0.30000000000000004
 11 09:12:08.847 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The test compares floats exactly and money is stored as floats. The values differ only in the last digit.
- Wrong: The discount rule is wrong. The result is correct within float precision.
- Wrong: The ARM runner is faulty. Float differences across platforms are expected behaviour.
- Wrong: Jest changed toBe. toBe uses exact equality as always.

**Fix.**

- **Right:** Store money as integer cents and compare exactly, or use toBeCloseTo for real numbers. The comparison matches the meaning of the value.
- Wrong: Drop ARM from the matrix. The bug stays for ARM users.
- Wrong: Round to 2 digits in the test only. The code still accumulates float errors.
- Wrong: Use toEqual instead of toBe. It is still exact equality.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Adding ARM runners to the matrix. | Money represented as binary floating point and compared exactly. | Pick number types that match the meaning of the number. |

**In plain words.** Computers store most decimal fractions approximately. 0.1 plus 0.2 is not exactly 0.3 inside the machine. Tiny differences depend on the CPU. A test that demands an exact match fails on some machines.

**Step by step.**

1. Prices are stored as floats
2. A test checks a discount equals exactly 0.3
3. ARM runners join the matrix
4. A slightly different result appears in the last digit
5. The team switches money to integer cents

**Key terms.** Floating point: A way to store approximate real numbers Decimal type: A number type that stores base 10 fractions exactly

**What you see.** A pricing test fails on ARM runners with 0.30000000000000004 not equal to 0.3. It passes on x86 laptops.

**Why it happens.** Floating point math is approximate. Small differences in operation order or CPU instructions change the last digits. Exact equality on floats is fragile, and money should not be floats at all.

**How to confirm it.** The values differ only in the last digits. The code adds or multiplies floats for money.

**Going deeper (advanced).** Fused multiply-add instructions and compiler optimisation can change float results across platforms. pytest.approx and toBeCloseTo compare with tolerances. For money, store minor units as integers or use Decimal with explicit rounding rules.

**Fix now.** Compare with a tolerance in the test.

**Fix for good.** Use integer cents or a decimal type for money. Use approximate comparisons for real numbers.

**Trade-offs.** Changing money handling touches more code. It removes a class of rounding bugs for good.

> **Say it in an interview.** Never use exact equality on floats, and never use floats for money. Decimal or integer cents, and approx in tests.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20float-compare-test).

<a id="env-var-pollution"></a>
### A test sets an environment variable and breaks later tests

*Pipeline console.* GitHub Actions, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.525 ##[group]Run npm test
  2 09:12:03.629 npm test
  3 09:12:03.743 shell: /usr/bin/bash -e {0}
  4 09:12:04.608 ##[endgroup]
  5 09:12:05.386 ● api client › uses the staging URL in tests
  6 09:12:05.955   Expected: "http://localhost:4010"
  7 09:12:06.634   Received: "https://api.example.com"
  8 09:12:07.264 src/config.prod.test.ts:8: process.env.API_URL = "https://api.example.com"  (no afterEach restore)
  9 09:12:07.728 passes alone: npx jest src/api/client.test.ts
 10 09:12:08.294 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** config.prod.test.ts sets API_URL and never restores it. The leaked value shows up in a later test and the test passes alone.
- Wrong: The staging mock server is down. The client never tried localhost.
- Wrong: The client defaults to prod. It reads API_URL, which was changed by another test.
- Wrong: Jest caches modules incorrectly. The value comes from process.env.

**Fix.**

- **Right:** Restore process.env after each test and inject config into the client. No test sees another test's settings.
- Wrong: Run config.prod.test.ts last. Order coupling remains.
- Wrong: Hardcode localhost in the client. Breaks the real config.
- Wrong: Set API_URL again at the top of every test. Fragile and easy to forget.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A test that changed NODE_ENV and API_URL. | Tests mutated process-wide environment without cleanup. | Global state in tests always leaks eventually. |

**In plain words.** Environment variables are settings shared by the whole running program. If one test changes them to pretend it is in production and forgets to change them back, every later test thinks it is in production too.

**Step by step.**

1. A test sets API_URL to the prod value
2. It has no cleanup step
3. Later tests read config from the environment
4. They try to call prod URLs and fail
5. The team adds an automatic restore helper

**Key terms.** Environment variable: A process-wide named setting Dependency injection: Passing dependencies in instead of reading globals

**What you see.** Tests that read configuration fail with production URLs in CI. Run alone they pass.

**Why it happens.** One test sets process environment variables to simulate prod and never restores them. Later tests in the same process read prod values.

**How to confirm it.** Print environment at the failing test. Search tests for direct writes to the environment.

**Going deeper (advanced).** pytest monkeypatch.setenv restores automatically. Jest can snapshot process.env in beforeEach and restore it after. Config loaded once at import time is a common trap, because later changes to the environment do not apply.

**Fix now.** Restore the environment after the offending test.

**Fix for good.** Use helpers that set and restore environment automatically. Inject config into code instead of reading globals.

**Trade-offs.** Dependency injection takes a refactor. It makes tests independent of process state.

> **Say it in an interview.** Environment variables are global state. I inject config and use set-and-restore helpers in tests.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20env-var-pollution).

<a id="fixture-mutation"></a>
### A test mutates a shared fixture object

*Pipeline console.* Jenkins, fails at Unit tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.028 [Pipeline] stage
  2 09:12:03.367 [Pipeline] { (Unit tests)
  3 09:12:03.430 [Pipeline] sh
  4 09:12:04.233 + npm test
  5 09:12:04.894 ● cart totals › empty cart has zero total
  6 09:12:05.238   Expected: 0
  7 09:12:05.634   Received: 19.99
  8 09:12:06.546 test/fixtures/cart.ts: export const cart = { items: [] }
  9 09:12:07.181 test/cart.add.test.ts:9: cart.items.push(book)
 10 09:12:07.332 [Pipeline] }
 11 09:12:07.656 ERROR: script returned exit code 1
 12 09:12:08.274 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A test pushes into the shared cart fixture and later tests see the item. The received total equals the book added elsewhere.
- Wrong: The totals function is wrong. An empty cart would total zero, the cart was not empty.
- Wrong: Jest runs files in random order on purpose. Order shows the coupling but is not the cause.
- Wrong: The price data changed. The total equals exactly one leaked item.

**Fix.**

- **Right:** Replace the shared object with a makeCart factory. Each test starts with a fresh empty cart.
- Wrong: Clear cart.items at the start of the empty cart test only. Other tests still share the object.
- Wrong: Run that file in band. Mutation happens within one worker anyway.
- Wrong: Change the expectation to 19.99. The test then asserts the bug.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new test that added items to the shared cart fixture. | Mutable fixture objects were shared by reference between tests. | Give each test its own copy of test data. |

**In plain words.** A fixture is sample data for tests. If all tests share one copy and one test changes it, the others see the change. It is like sharing one notebook and someone writing in it.

**Step by step.**

1. A cart fixture is exported as an object
2. A new test pushes an item into it
3. Later tests expect an empty cart
4. They see one item and fail
5. The team switches to a makeCart factory

**Key terms.** Fixture: Prepared data used by tests Factory function: A function that builds fresh test data each call

**What you see.** Tests in one file fail depending on which ran first. The failing assertion sees a cart with items it never added.

**Why it happens.** Tests import the same fixture object and one test pushes items into it. Since it is the same object in memory, later tests see the change.

**How to confirm it.** The unexpected data matches what another test added. The fixture is a module-level object.

**Going deeper (advanced).** Object.freeze, or deep freeze helpers, turn silent mutation into an immediate error. Libraries like fishery or factory_bot build fresh objects with overrides. Snapshot tests on fixtures can also reveal accidental changes.

**Fix now.** Clone the fixture in the test that modifies it.

**Fix for good.** Use factory functions that return fresh objects, or freeze fixtures so mutation throws.

**Trade-offs.** Factories add a few lines. They make tests independent.

> **Say it in an interview.** Shared fixture objects leak between tests. I use factories that return fresh data.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20fixture-mutation).

<a id="test-sharding-imbalance"></a>
### Test shards are unbalanced and one shard takes forever

*Pipeline console.* GitLab CI, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.626 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.501 Preparing the "docker" executor
  3 09:12:05.056 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:05.080 Executing "step_script" stage of the job script
  5 09:12:05.836 $ npm run test:shard -- --shard=4/4
  6 09:12:06.277 shard 1/4: 142 files, 6m 02s
  7 09:12:06.975 shard 2/4: 142 files, 5m 48s
  8 09:12:07.133 shard 3/4: 142 files, 6m 11s
  9 09:12:07.645 shard 4/4: 141 files, 24m 37s (includes e2e/checkout/*.spec.ts, e2e/admin/*.spec.ts)
 10 09:12:08.396 ERROR: Job failed: execution took longer than 20m0s seconds
 11 09:12:08.761 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Shards are split by file count and all the slow end-to-end files landed in shard 4. Equal file counts with one shard four times slower.
- Wrong: Shard 4 has a hung test. It finished, just slowly, because of its files.
- Wrong: The runner for shard 4 is slower. The files it holds explain the time.
- Wrong: Too few shards. Adding shards keeps the imbalance if splitting stays by count.

**Fix.**

- **Right:** Split shards by recorded test durations. Each shard gets a similar total time.
- Wrong: Raise the job timeout to 30 minutes. Pipeline stays slow.
- Wrong: Add 4 more shards split by file. The slow files may still cluster.
- Wrong: Delete the slow e2e tests. The main user flows lose coverage.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Adding slow end-to-end files to the same folder. | Sharding ignored how long each test takes. | Parallel work is only as fast as its slowest lane. |

**In plain words.** Sharding splits tests into groups that run at the same time. If one group gets all the slow tests, everyone waits for it. Splitting by time, not by the number of files, keeps groups even.

**Step by step.**

1. The team splits tests into 4 shards by file
2. Slow browser tests sit in one folder
3. They all land in shard 4
4. Shard 4 takes four times longer
5. The team switches to timing-based splitting

**Key terms.** Shard: One slice of a test suite run in parallel Critical path: The longest chain that decides total time

**What you see.** The suite is split into 4 shards. Three finish in 6 minutes, one takes 24. Total pipeline time barely improved.

**Why it happens.** Shards were split by file count. All slow browser tests live in a few files that ended up in one shard.

**How to confirm it.** Compare shard durations. Look at the slowest files and where they landed.

**Going deeper (advanced).** Playwright, Jest, pytest-split and CI platforms like CircleCI support timing-based splits. Each shard pays fixed setup cost, so more shards is not always faster. Measure and pick a shard count where setup cost and test time balance.

**Fix now.** Move the slowest files across shards by hand.

**Fix for good.** Split shards by recorded test durations and refresh the timing data regularly.

**Trade-offs.** Timing-based splits need stored timing data. Most CI tools and test runners support it.

> **Say it in an interview.** Shard by time, not by file count. The slowest shard sets the pipeline time.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20test-sharding-imbalance).

<a id="flaky-tests"></a>
### Flaky tests teach everyone to press rerun

*Delivery metrics.* Failure: A set of tests fails at random a share of the time. Fix: Quarantine flaky tests and track them.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A test with a timing or shared-state bug starts failing at random. | No measurement of flakiness and no policy for it, so the team copes by rerunning instead of fixing. | A test you do not trust is worse than no test, because it teaches people to ignore red. |

**In plain words.** A test should give the same answer every time for the same code. A flaky test sometimes passes and sometimes fails even though nothing changed. After a while people stop believing the test. They press rerun until it goes green. Then one day the failure is real, and they rerun past it anyway.

**Step by step.**

1. A new test depends on how fast a background job finishes.
2. On a busy runner the job is slow and the test fails.
3. Developers rerun the pipeline and it passes.
4. More flaky tests appear and reruns become normal.
5. A real regression fails the same way and gets rerun.
6. A lucky green run lets the bug into production.
7. The team starts tracking flakes and quarantines them.

**Key terms.** Flaky test: A test that passes and fails on the same code. Quarantine: Moving a test to a non-blocking suite until it is fixed. Change failure rate: The share of deploys that cause a failure in production.

**What you see.** The pipeline fails about a third of the time for no reason. Rerunning usually makes it green. People stop reading failures and rerun by reflex, and real bugs start reaching prod.

**Why it happens.** A flaky test passes or fails without any change to the code, often because of timing, shared state, order dependence or network calls. Each flaky failure costs a rerun and runner time. Worse, it trains people that red does not mean broken. When a real failure appears, it gets rerun until it passes by luck or is ignored, and the change failure rate climbs.

**How to confirm it.** Track test results per test over many runs. A test that fails and then passes on the same commit is flaky. Count reruns per pipeline. A rising rerun rate with a rising change failure rate is the pattern.

**Going deeper (advanced).** Common causes are fixed sleeps instead of waiting for a condition, tests that share a database or files, reliance on test order, real time and time zones, and calls to real external services. Running the suite in random order and in parallel flushes out order dependence. Some CI systems compute a flakiness score per test. Automatic retry is fine if each retry is recorded and counted, so the data still shows the problem. Alert blindness is the cultural side: once red is normal, nobody looks.

**Fix now.** Move the worst offenders out of the blocking path today and open a ticket for each one.

**Fix for good.** Detect flakiness automatically from history. Quarantine flaky tests into a non-blocking suite with an owner and a deadline. Fix the causes: shared state, sleeps, real network calls and order dependence. Never let automatic retries hide flakiness without recording it.

**Trade-offs.** A quarantined test is not protecting you. Keep the quarantine small and time boxed, or it becomes a place where tests go to die.

> **Say it in an interview.** Flaky tests cost more than runner time. They destroy trust in red builds, and then real failures get rerun into prod. I detect flakes from history, quarantine them with an owner and fix the root causes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20flaky-tests).

<a id="slow-test-suite"></a>
### The test suite takes over an hour

*Delivery metrics.* Failure: The full test suite runs serially and takes over an hour. Fix: Split tests into parallel shards and move slow ones off the critical path.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Test count grows steadily until a run takes over an hour. | No time budget for the pipeline, so slow tests were added for years without anyone owning the total. | Treat pipeline duration as a product metric with a budget. |

**In plain words.** Every change waits for the tests before it can ship. If the tests take an hour, every change waits an hour, and changes that arrive meanwhile wait in line. Running tests side by side on several machines turns one long wait into several short ones.

**Step by step.**

1. The test suite grows by a few tests every week.
2. One run crosses an hour, all on a single runner.
3. Commits arrive faster than runs finish.
4. A queue forms and lead time climbs through the day.
5. Developers batch changes to avoid waiting.
6. Bigger batches fail more often and are harder to debug.
7. The team shards the suite and runs it in parallel.

**Key terms.** Test shard: One slice of a test suite that runs on its own runner. Test pyramid: Many fast unit tests, fewer integration tests, very few end-to-end tests. Queue time: Time a job waits for a free runner.

**What you see.** A pull request takes over an hour to get a result. Developers start other work, lose context and batch several changes together. The queue of waiting builds grows during the day.

**Why it happens.** If one run takes longer than the time between commits for the runners you have, work queues. Lead time becomes queue wait plus run time. Slow feedback also changes behaviour. People batch changes to avoid waiting, and bigger batches fail more and are harder to debug.

**How to confirm it.** Plot pipeline duration and queue time over the day. Find the slowest tests and stages with timing reports. Watch for rising pull request size, which is how people adapt to slow CI.

**Going deeper (advanced).** Shard by recorded duration, not by file count, or one shard ends up holding all the slow tests. Test impact analysis picks tests related to the changed code, which helps large suites. Watch the setup cost per shard, because each shard repeats checkout, dependency install and database start. Caching and prebuilt images cut that cost. The fixed cost per shard sets a lower bound on how fast parallelism can make the pipeline.

**Fix now.** Run tests in parallel across more runners. Move slow end-to-end tests to a later stage that does not block merge.

**Fix for good.** Shard the suite and balance shards by timing data. Keep a fast unit layer that gives a result in minutes. Use the test pyramid. Delete or rewrite tests that are slow and catch little. Set a pipeline time budget and alert when it is broken.

**Trade-offs.** Parallel shards cost more runners. Moving tests later means some bugs are found after merge. Keep the post-merge stage before any deploy.

> **Say it in an interview.** Feedback time drives behaviour. Over about ten minutes people batch and context switch. I shard tests by timing, keep a fast blocking layer and push slow end-to-end tests later in the pipeline.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20slow-test-suite).

---

## Pipeline design

<a id="pull-request-target-pwn"></a>
### pull_request_target runs fork code with secrets

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.102 ##[group]Run zizmor .github/workflows
  2 09:12:03.712 zizmor .github/workflows
  3 09:12:04.357 shell: /usr/bin/bash -e {0}
  4 09:12:04.877 ##[endgroup]
  5 09:12:05.116 workflow: preview.yml  on: pull_request_target
  6 09:12:05.878 steps: actions/checkout@v4 with ref: ${{ github.event.pull_request.head.sha }}
  7 09:12:06.509 steps: npm ci && npm run build  env: DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
  8 09:12:07.148 error[dangerous-triggers]: use of fundamentally insecure workflow trigger
  9 09:12:07.584 error[unsafe-checkout]: pull_request_target checks out untrusted PR head and executes it with secrets in scope
 10 09:12:07.719 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The workflow runs fork code with repository secrets because it checks out the PR head under pull_request_target. The linter flags the trigger and the head checkout with secrets in scope.
- Wrong: The DEPLOY_TOKEN has too many scopes. Scope matters, but any secret is exposed here.
- Wrong: actions/checkout v4 is vulnerable. The checkout action does what it is told.
- Wrong: npm ci is unsafe. Installing is fine in an unprivileged context.

**Fix.**

- **Right:** Build fork code under pull_request with no secrets and move privileged steps to a workflow that only reads artifacts. Untrusted code never meets secrets.
- Wrong: Pin actions/checkout to a SHA. The trigger and checkout are still dangerous.
- Wrong: Mask DEPLOY_TOKEN in logs. The attacker's code can send it anywhere without printing it.
- Wrong: Only run the workflow on weekdays. Attackers work weekdays too.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A workflow written to post preview links on fork pull requests. | A privileged trigger was combined with running untrusted code. | Never run untrusted code in a context that holds secrets. |

**In plain words.** GitHub has two kinds of pull request triggers. One is safe for strangers' code and has no secrets. The other has secrets so it can do privileged things. If you run a stranger's code in the second kind, they can read your secrets.

**Step by step.**

1. A maintainer wants preview builds for fork pull requests
2. They switch the trigger to pull_request_target for secret access
3. The workflow checks out the fork head and runs install
4. A malicious fork adds a postinstall script
5. The script reads the secrets and sends them out

**Key terms.** pull_request_target: A trigger that runs with base repository permissions and secrets Untrusted code: Code from someone outside your trust boundary

**What you see.** A security review finds that a workflow on pull_request_target checks out the pull request head and runs npm install. Any fork can run code with repository secrets.

**Why it happens.** pull_request_target runs in the context of the base repository, with secrets and a write token, so it can label or comment on fork pull requests. If it also checks out and builds the fork's code, that untrusted code runs with those secrets.

**How to confirm it.** Search workflows for pull_request_target combined with a checkout of the pull request head ref and any build or install step.

**Going deeper (advanced).** This pattern is well documented by GitHub Security Lab as a pwn request. Safer designs split work in two: an unprivileged pull_request workflow builds and uploads an artifact, and a privileged workflow_run workflow reads that artifact as data, never executing it.

**Fix now.** Disable the workflow and rotate secrets it could read.

**Fix for good.** Use pull_request for building untrusted code. Use pull_request_target only for metadata tasks that never run fork code, or gate it with a maintainer label and an environment approval.

**Trade-offs.** Contributors lose some automation on their pull requests. That is the price of not handing strangers your secrets.

> **Say it in an interview.** pull_request_target plus a checkout of the fork's head is the classic way to hand your secrets to a stranger. Untrusted code gets built under pull_request with no secrets. Anything privileged reads the results as data and never runs them.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pull-request-target-pwn).

<a id="secret-leak-base64"></a>
### Secret masked in logs but leaked through base64

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.034 ##[group]Run scan-logs --job deploy-staging
  2 09:12:03.147 scan-logs --job deploy-staging
  3 09:12:03.916 shell: /usr/bin/bash -e {0}
  4 09:12:04.581 ##[endgroup]
  5 09:12:05.455 step "debug config": cat deploy.json | base64 -w0
  6 09:12:06.053 ewogICJyZWdpb24iOiAiZXUtd2VzdC0xIiwKICAiYXdzX3NlY3JldF9hY2Nlc3Nfa2V5IjogIndKYWxyWFV0bkZFTUkvSzdNREVORy9iUHhSZmlDWUVYQU1QTEVLRVkiCn0=
  7 09:12:06.483 secret-scanner: decoded base64 at line 2 contains aws_secret_access_key
  8 09:12:07.122 policy: job blocked, secret exposed in logs
  9 09:12:07.613 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A debug step printed the config in base64 and masking does not recognise encoded secrets. The scanner decoded line 2 and found the key.
- Wrong: The secret was never registered as a secret. Even registered secrets are not masked after encoding.
- Wrong: The scanner is producing a false positive. The decoded content holds a real key field.
- Wrong: The deploy target is wrong. The job was blocked for leaking a secret.

**Fix.**

- **Right:** Remove the debug step, rotate the key and delete the logs. The leaked key stops working and no step prints secrets.
- Wrong: Base64 encode it twice. Still trivially decodable.
- Wrong: Make the repository private. Everyone with access can still read logs, and the key stays exposed.
- Wrong: Disable the scanner. The leak continues unseen.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A debug step that printed a config file encoded in base64. | Log masking was treated as a guarantee instead of a last resort. | Masking is a last line of defence, not a license to print. |

**In plain words.** CI hides passwords in logs by swapping the exact text for stars. If the password is turned into another form first, like base64, the CI does not recognise it and prints it in full.

**Step by step.**

1. A developer adds a step to debug a config issue
2. It prints the config file in base64
3. The file contains a cloud key
4. Masking does not catch the encoded form
5. Anyone with log access can decode the key

**Key terms.** Masking: Hiding known secret values in logs base64: A text encoding that anyone can decode

**What you see.** A log shows a long base64 string printed by a debug step. Decoding it reveals a cloud key, even though the platform masks secrets.

**Why it happens.** Masking replaces the exact secret string. Any transformation, such as base64, reversing or splitting, produces text the masker does not know.

**How to confirm it.** Search logs for encoded blobs and for steps that print environment or config.

**Going deeper (advanced).** GitHub supports add-mask at runtime for derived values. Public repositories have public logs, so a leak is a public leak. Attackers in supply chain compromises deliberately double encode secrets to bypass masking.

**Fix now.** Rotate the key and delete the logs.

**Fix for good.** Never print secrets in any form. Register derived values with the masker. Limit secret scope to the steps that need them.

**Trade-offs.** Less debug output makes troubleshooting harder. Log non-secret context instead.

> **Say it in an interview.** Masking only matches the exact string. Encoded or split secrets are visible. I treat any printing of secrets as a leak.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20secret-leak-base64).

<a id="github-token-403"></a>
### Release job gets 403 pushing a tag with GITHUB_TOKEN

*Pipeline console.* GitHub Actions, fails at Push image.

<details><summary>Failing log</summary>

```text
  1 09:12:03.301 ##[group]Run git push origin v2.8.0
  2 09:12:03.654 git push origin v2.8.0
  3 09:12:04.419 shell: /usr/bin/bash -e {0}
  4 09:12:04.647 ##[endgroup]
  5 09:12:05.207 GITHUB_TOKEN Permissions: Contents: read, Metadata: read
  6 09:12:05.298 remote: Permission to acme/web-app.git denied to github-actions[bot].
  7 09:12:05.789 fatal: unable to access 'https://github.com/acme/web-app/': The requested URL returned error: 403
  8 09:12:06.512 ##[error]Process completed with exit code 128.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The release job's token is read-only and needs contents write to push a tag. Permissions show contents read and the bot gets 403.
- Wrong: The token expired. An expired token gives 401, not a permission denial.
- Wrong: The tag already exists. That gives a rejected non-fast-forward or already exists message.
- Wrong: GitHub is down. GitHub answered with a precise permission error.

**Fix.**

- **Right:** Add permissions: contents: write to the release job only. The bot can push the tag and other jobs stay read-only.
- Wrong: Set the org default back to read and write. Every job in every repository gets write.
- Wrong: Use a personal access token of a maintainer. A long-lived human token in CI is a bigger risk.
- Wrong: Retry the push. The permissions do not change.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An organisation switched the default token to read-only. | The job relied on a permissive default instead of declaring its permissions. | Declare the permissions each job needs. |

**In plain words.** Each CI run gets a token that lets it act on the repository. Safe setups give it read rights only. A job that creates tags needs write rights and must ask for them. Without them, GitHub says 403, forbidden.

**Step by step.**

1. The org sets the workflow token to read-only by default
2. The release job tries to push a tag
3. GitHub rejects with 403
4. The team adds contents write to that job
5. Other jobs stay read-only

**Key terms.** GITHUB_TOKEN: A short-lived token GitHub creates for each workflow run permissions: A workflow setting that scopes the token

**What you see.** The release step fails with 'Permission to acme/web-app.git denied to github-actions[bot]' and a 403. It worked before the organisation changed defaults.

**Why it happens.** The workflow token now defaults to read-only. The release job pushes a tag and creates a release, which needs contents write. The job does not request it.

**How to confirm it.** The error is 403 for the bot user. The job log shows token permissions with contents read.

**Going deeper (advanced).** 401 means no valid credential, 403 means a valid one without rights. Tag protection rules can still block the bot even with contents write. Some actions need extra scopes such as id-token write for OIDC or packages write for registry pushes.

**Fix now.** Add permissions contents write to the release job only.

**Fix for good.** Keep read-only defaults and grant write per job. Protect tags and releases with rules.

**Trade-offs.** Granting write at the workflow level fixes it and over-privileges every job.

> **Say it in an interview.** Read-only by default, write only for the job that needs it. A 403 for github-actions[bot] usually means the job never asked.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20github-token-403).

<a id="concurrency-cancels-deploy"></a>
### Concurrency group cancels a deploy halfway

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.219 ##[group]Run kubectl rollout status deploy/orders -n prod
  2 09:12:03.377 kubectl rollout status deploy/orders -n prod
  3 09:12:03.765 shell: /usr/bin/bash -e {0}
  4 09:12:03.963 ##[endgroup]
  5 09:12:04.809 Waiting for deployment "orders" rollout to finish: 4 out of 10 new replicas have been updated...
  6 09:12:05.320 Canceling since a higher priority waiting request for 'deploy-main' exists
  7 09:12:05.432 ##[error]The operation was canceled.
  8 09:12:06.272 concurrency: { group: deploy-main, cancel-in-progress: true }
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The deploy job shares a cancel-in-progress concurrency group and a newer run cancelled it mid-rollout. The cancel message names the deploy-main group.
- Wrong: The rollout failed health checks. Health checks did not fail, the job was cancelled.
- Wrong: kubectl lost connection. The platform cancelled the step on purpose.
- Wrong: The runner ran out of time. Timeouts give a different message.

**Fix.**

- **Right:** Set cancel-in-progress false for the deploy job and keep it true for tests. Deploys queue and finish.
- Wrong: Remove concurrency entirely. Two deploys may then run at the same time.
- Wrong: Rerun the cancelled deploy. Same rule cancels it again on the next merge.
- Wrong: Merge less often. Slows the whole team.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Two merges close together. | One concurrency rule applied to tests and deploys alike. | Different jobs need different concurrency rules. |

**In plain words.** Concurrency settings stop many runs from piling up by cancelling older ones. For tests that is fine. For a deploy, stopping halfway leaves production in a mixed state, like leaving a house move half done.

**Step by step.**

1. The workflow cancels in-progress runs in one group
2. Merge A starts a prod deploy
3. Merge B starts a new run a minute later
4. A's deploy is cancelled mid-rollout
5. Prod runs a mix of versions until B finishes

**Key terms.** Concurrency group: A key that limits how many runs execute at once cancel-in-progress: Cancel running jobs when a new one joins the group

**What you see.** Two merges land a minute apart. The first deploy to prod is cancelled mid-rollout and the cluster is left with half the pods on each version.

**Why it happens.** The workflow uses a concurrency group with cancel-in-progress true for every job. That is good for test runs on branches and dangerous for deploys, which must finish or roll back cleanly.

**How to confirm it.** Look for a cancelled deploy run with a message that a higher priority run was queued.

**Going deeper (advanced).** Set concurrency at the job level so tests and deploys differ. Deploy tools like Argo Rollouts or kubectl rollout keep a declared target, so a cancelled CI job may not stop the cluster rollout, but steps after it like smoke tests or migrations will be skipped.

**Fix now.** Let the second deploy finish, then check the rollout state.

**Fix for good.** Use cancel-in-progress for build and test jobs and queue deploy jobs instead, with cancel-in-progress false.

**Trade-offs.** Queued deploys take longer when merges are frequent. Interrupted deploys leave unknown states.

> **Say it in an interview.** Cancel stale test runs. Never cancel a deploy halfway.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20concurrency-cancels-deploy).

<a id="needs-wrong-dependency"></a>
### Deploy job runs before tests finish

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.028 ##[group]Run deploy-guard check --run 8812
  2 09:12:03.188 deploy-guard check --run 8812
  3 09:12:03.588 shell: /usr/bin/bash -e {0}
  4 09:12:03.614 ##[endgroup]
  5 09:12:04.295 job graph: build -> deploy-staging, build -> unit-tests (parallel)
  6 09:12:04.676 build: success (2m 10s)
  7 09:12:05.423 deploy-staging: success (1m 40s)
  8 09:12:05.753 unit-tests: failure (3m 05s) 7 failed
  9 09:12:06.378 deploy-guard: staging received commit 4c1e9a2 which failed unit-tests
 10 09:12:07.120 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** deploy-staging needs only build so it ran while unit tests were still going. The graph shows deploy and tests in parallel after build.
- Wrong: Unit tests are flaky. They failed on real errors and the deploy did not wait for them anyway.
- Wrong: Staging deployed the wrong commit. It deployed the commit under test.
- Wrong: The guard tool is wrong. The guard correctly found a deploy of a failing commit.

**Fix.**

- **Right:** Add unit-tests and every other gate to deploy-staging needs. Deploy waits for all checks.
- Wrong: Make tests faster so they finish first. A race is still a race.
- Wrong: Deploy only on Fridays. Ordering problems do not depend on the day.
- Wrong: Roll back staging after each failure. Fixes the symptom each time.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A workflow refactor that split tests into a separate job. | The deploy job's dependencies did not include the new test job. | Draw your pipeline graph. Check that every arrow you assume exists. |

**In plain words.** A pipeline is a set of jobs with arrows between them. A job only waits for the jobs it points to. If the deploy job only waits for the build, it does not wait for tests, and broken code can go out.

**Step by step.**

1. Tests move from the build job into their own job
2. The deploy job still says needs build
3. Build passes and deploy starts
4. Tests fail a minute later
5. The broken version is already on staging

**Key terms.** needs: The list of jobs a job waits for Critical path: The longest chain of dependent jobs

**What you see.** A broken build reached staging. The deploy job started in parallel with unit tests because its needs list only had build.

**Why it happens.** Jobs run in parallel unless you declare dependencies. The deploy job needed build but not test, so it ran as soon as the build passed.

**How to confirm it.** Look at the run graph. Deploy and test run side by side.

**Going deeper (advanced).** GitLab uses stages and needs, Jenkins uses sequential stages or parallel blocks. Branch protection should require the test jobs too, but that does not stop a post-merge deploy job from starting early. Visualising the graph in review catches most of these.

**Fix now.** Add the test jobs to the deploy job's needs.

**Fix for good.** Review the job graph in pull requests that change workflows. Make deploy depend on every quality gate.

**Trade-offs.** Strict dependencies lengthen the critical path. Run independent checks in parallel and join them before deploy.

> **Say it in an interview.** Deploys must depend on every gate. Jobs without needs run in parallel by default.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20needs-wrong-dependency).

<a id="artifacts-not-passed"></a>
### Deploy job cannot find the build output

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.687 ##[group]Run aws s3 sync dist/ s3://web-staging/
  2 09:12:03.782 aws s3 sync dist/ s3://web-staging/
  3 09:12:04.446 shell: /usr/bin/bash -e {0}
  4 09:12:04.608 ##[endgroup]
  5 09:12:05.516 Job: deploy-staging
  6 09:12:06.338 The user-provided path dist/ does not exist.
  7 09:12:06.873 + ls
  8 09:12:07.792 README.md  package.json  src  vite.config.ts
  9 09:12:08.673 + grep -c upload-artifact .github/workflows/ci.yml
 10 09:12:09.117 0
 11 09:12:09.191 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** dist was built in another job and never uploaded as an artifact. The deploy workspace has no dist and build had no upload step.
- Wrong: The build failed silently. It produced dist on its own runner.
- Wrong: The S3 bucket does not exist. The command failed on the local path first.
- Wrong: The AWS credentials are missing. The error is about a local folder.

**Fix.**

- **Right:** Upload dist in the build job and download it in deploy-staging. Deploy ships the exact build output.
- Wrong: Run npm run build again in the deploy job. It works but ships a different build than the one tested.
- Wrong: Merge the jobs back into one. Loses the separation and parallelism.
- Wrong: Use a cache to pass dist. Caches are best effort and can miss or be stale.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Splitting one big job into build and deploy jobs. | The pipeline assumed a shared file system between jobs. | Each job starts clean. Hand over what it needs. |

**In plain words.** In most CI systems every job gets its own new machine. Files made in one job vanish when it ends. To use them later you must save them as an artifact and fetch them in the next job.

**Step by step.**

1. A team splits a pipeline into build and deploy jobs
2. Build writes the dist folder
3. Deploy runs on a fresh runner
4. dist does not exist there
5. The team adds upload and download artifact steps

**Key terms.** Artifact: A file saved from a job for later jobs or download Fresh runner: A clean machine with no files from earlier jobs

**What you see.** The deploy job fails with dist not found. The build job passed a minute earlier.

**Why it happens.** Each job runs on a fresh runner. Files from the build job do not exist in the deploy job unless they are uploaded as an artifact and downloaded again.

**How to confirm it.** The missing path was created in a different job. No upload or download artifact steps exist.

**Going deeper (advanced).** Artifacts have retention periods and size limits. For container images, the registry is the artifact store and later jobs reference the digest. Rebuilding in deploy jobs causes the classic tested one thing, shipped another problem.

**Fix now.** Upload the build output in the build job and download it in the deploy job.

**Fix for good.** Pass artifacts explicitly between jobs. Build once and deploy that exact artifact.

**Trade-offs.** Rebuilding in the deploy job seems simpler and breaks build once, deploy many.

> **Say it in an interview.** Jobs do not share disks. I pass the build output as an artifact so deploy ships what was tested.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20artifacts-not-passed).

<a id="if-skips-deploy"></a>
### An if condition silently skips the deploy

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.589 ##[group]Run deploy prod
  2 09:12:04.314 deploy prod
  3 09:12:05.147 shell: /usr/bin/bash -e {0}
  4 09:12:05.562 ##[endgroup]
  5 09:12:06.378 job deploy-prod: if: github.ref == 'refs/heads/master'
  6 09:12:07.009 github.ref = refs/heads/main
  7 09:12:07.559 deploy-prod was skipped
  8 09:12:08.323 workflow conclusion: success  (no deployment created)
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The condition checks master but the branch is now main, so the deploy is always skipped. github.ref is main while the condition expects master.
- Wrong: Deploys are paused by an environment rule. The job did not wait, it was skipped by its own condition.
- Wrong: The deploy script failed. It never ran because the job was skipped.
- Wrong: The pipeline is broken and should be red. Skipped jobs count as success, that is the trap.

**Fix.**

- **Right:** Change the condition to the default branch and alert when a release run creates no deployment. Deploys run and silent skips are caught.
- Wrong: Rename main back to master. Undoes a deliberate change.
- Wrong: Remove the condition. Feature branches would deploy to prod.
- Wrong: Rerun the workflow. The condition is still false.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Renaming the default branch from master to main. | A hardcoded branch name in a deploy condition. | Green does not mean deployed. Watch for silent skips. |

**In plain words.** Jobs can have conditions, like only run on the main branch. If the condition has the wrong name, the job never runs. CI shows skipped, and skipped usually counts as fine, so nobody notices nothing was deployed.

**Step by step.**

1. The repository renames master to main
2. The deploy condition still says master
3. Merges run the pipeline
4. The deploy job is skipped every time
5. A customer asks why the fix is not live

**Key terms.** Conditional job: A job that runs only when an if expression is true Skipped: A job that did not run because its condition was false

**What you see.** The pipeline is green but nothing deployed. The prod deploy job shows as skipped.

**Why it happens.** The deploy job has if github.ref equals refs/heads/master. The default branch was renamed to main, so the condition is never true and the job is skipped, which counts as success.

**How to confirm it.** Look for skipped jobs and read their conditions. Compare branch names.

**Going deeper (advanced).** Use github.event.repository.default_branch or a protected environment with deployment branch rules. A deployment record or DORA dashboard shows the gap immediately. In GitLab, rules with when never create the same effect.

**Fix now.** Fix the condition to the current branch name.

**Fix for good.** Reference the default branch variable, and alert when a release pipeline finishes without a deploy.

**Trade-offs.** Skipped is often green on purpose. Monitor deploys separately so green without deploy is visible.

> **Say it in an interview.** Skipped looks green. After any branch rename I grep the workflows for the old name, and I want an alert when a release run finishes without creating a deployment.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20if-skips-deploy).

<a id="path-filter-required-check"></a>
### Path filters leave a required check stuck on Expected

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.564 ##[group]Run branch protection
  2 09:12:03.813 branch protection
  3 09:12:04.238 shell: /usr/bin/bash -e {0}
  4 09:12:04.309 ##[endgroup]
  5 09:12:04.639 PR #2401 changes: README.md, docs/setup.md
  6 09:12:05.279 required checks: build, test
  7 09:12:05.929 build: success
  8 09:12:06.117 test: Expected — Waiting for status to be reported
  9 09:12:06.968 .github/workflows/test.yml: on: pull_request: paths: ['src/**', 'package*.json']
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The test workflow is path filtered so it never runs for docs, and its required check never reports. The PR touches only docs and test.yml only triggers on src.
- Wrong: GitHub Actions is down. The build check ran and reported.
- Wrong: The test job is queued behind other runs. No run was ever created.
- Wrong: The reviewer has not approved. The block shown is a missing status, not a review.

**Fix.**

- **Right:** Always trigger the workflow and skip work inside, or require a single gate job that always runs. The required check always reports.
- Wrong: Remove test from required checks. Code pull requests could then merge with failing tests.
- Wrong: Ask an admin to bypass every docs pull request. Bypass becomes routine.
- Wrong: Add a dummy commit to src. Pollutes the change.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A docs-only pull request in a repository with path-filtered required checks. | Trigger-level filters prevented a required status from ever being reported. | Required checks must always run, even when they have nothing to do. |

**In plain words.** Branch rules can require a check to pass before merging. If the check is set to run only when code changes, a docs change never starts it. The rule keeps waiting for a result that will never come.

**Step by step.**

1. Tests run only when src changes
2. The tests check is required to merge
3. A pull request changes only README
4. The tests workflow never starts
5. The merge button waits on Expected forever

**Key terms.** Required check: A status that must succeed before merging Path filter: A trigger rule that starts a workflow only for certain changed files

**What you see.** A docs-only pull request cannot merge. Branch protection waits for the test check, which shows Expected, waiting for status to be reported.

**Why it happens.** The test workflow has a path filter so it does not run for docs. The check is required by branch protection. A workflow that never starts never reports, so the required check waits forever.

**How to confirm it.** The required check shows 'Expected' and no run exists for the pull request.

**Going deeper (advanced).** Rulesets and merge queues have the same issue. Tools like dorny/paths-filter run inside a job and set outputs so later jobs can skip while the workflow still reports. Some teams add a tiny no-op workflow with the same check name for excluded paths, which is easy to get wrong.

**Fix now.** Let the workflow run and skip work inside a job instead of filtering the trigger.

**Fix for good.** Use a single always-running gate job that depends on conditional jobs, and require only that gate.

**Trade-offs.** An always-running gate costs a few seconds per pull request. A stuck required check costs reviewers and admins time.

> **Say it in an interview.** A required check must always report. I filter inside jobs or use an always-on gate job instead of trigger path filters.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20path-filter-required-check).

<a id="dirty-self-hosted-workspace"></a>
### Self-hosted runner workspace has files from an old job

*Pipeline console.* Jenkins, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.091 [Pipeline] stage
  2 09:12:03.720 [Pipeline] { (Smoke tests)
  3 09:12:04.369 [Pipeline] sh
  4 09:12:05.248 + npm run smoke
  5 09:12:05.634 ✗ feature flags load from flags.json
  6 09:12:06.089   Expected flag "newCheckout" to be defined
  7 09:12:06.204 + git status --porcelain
  8 09:12:06.436 ?? config/legacy-flags.json
  9 09:12:07.198 + git log -1 --diff-filter=D --format='%h %ar' -- config/legacy-flags.json
 10 09:12:07.907 9e1a2f0 3 weeks ago
 11 09:12:08.600 [Pipeline] }
 12 09:12:09.094 ERROR: script returned exit code 1
 13 09:12:09.997 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A deleted file remained in the reused workspace and was bundled into the build. git status shows the untracked legacy file.
- Wrong: The feature flag service is down. Flags were loaded from a stale file in the bundle.
- Wrong: The commit is wrong. The commit does not contain the legacy file.
- Wrong: Smoke tests are flaky. The stale file causes the same failure each time.

**Fix.**

- **Right:** Clean the workspace at job start and move to ephemeral agents. The build contains only the commit's files.
- Wrong: Delete the file by hand on that agent. Other agents may have their own leftovers.
- Wrong: Add legacy-flags.json to .gitignore. It still sits on disk and gets bundled.
- Wrong: Retry on another agent. Works only by luck and leaves the dirty agent in the pool.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A file deleted from git but left on disk on the runner. | Workspaces persisted between jobs without cleaning. | A build should see exactly the commit, nothing more. |

**In plain words.** A self-hosted runner is a machine you keep. If it reuses the same folder for every build and never cleans it, old files stay around. A build can then accidentally include a file that no longer exists in the code.

**Step by step.**

1. A legacy config file is deleted from the repository
2. The self-hosted runner still has it in its workspace
3. Checkout does not remove untracked files
4. The build bundles the old config
5. The app loads stale settings in staging

**Key terms.** Workspace: The folder where a CI job checks out and builds code Untracked file: A file on disk that git does not know about

**What you see.** A build on a self-hosted runner includes a file that was deleted from the repository weeks ago. Hosted runners do not show it.

**Why it happens.** Persistent runners reuse the workspace folder. The checkout updated tracked files but did not remove untracked leftovers from older builds, and the build picked them up.

**How to confirm it.** git status in the workspace shows untracked files. The artifact contains files not in the commit.

**Going deeper (advanced).** actions/checkout has a clean option that runs git clean and reset, enabled by default, but custom checkout scripts or Jenkins without a clean step skip it. Ephemeral runners remove the whole category, including leftover processes and credentials.

**Fix now.** Clean the workspace with git clean and rerun.

**Fix for good.** Use ephemeral runners or clean the workspace at the start of every job.

**Trade-offs.** Clean workspaces lose some warm build state. Use explicit caches for that.

> **Say it in an interview.** Persistent runners carry leftovers between jobs. I clean or use ephemeral runners so builds see only the commit.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20dirty-self-hosted-workspace).

<a id="runner-image-update"></a>
### Runner image update removes a tool the pipeline used

*Pipeline console.* GitHub Actions, fails at Lint.

<details><summary>Failing log</summary>

```text
  1 09:12:03.334 ##[group]Run yq '.version' chart/Chart.yaml
  2 09:12:03.434 yq '.version' chart/Chart.yaml
  3 09:12:04.125 shell: /usr/bin/bash -e {0}
  4 09:12:04.605 ##[endgroup]
  5 09:12:05.356 Runner Image: ubuntu-24.04 Version: 20260112.1.0 (last green run: ubuntu-22.04 20251218.2.0)
  6 09:12:05.476 /home/runner/work/_temp/9c1e.sh: line 1: yq: command not found
  7 09:12:06.104 no setup step installs yq in this workflow
  8 09:12:06.789 ##[error]Process completed with exit code 127.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** ubuntu-latest moved to a new image that does not include yq and the workflow never installs it. The image version changed and yq is not found.
- Wrong: Chart.yaml is malformed. yq never ran, so the file was never read.
- Wrong: The PATH is broken by a previous step. This is the first step using a tool missing from the new image.
- Wrong: Network is down. command not found is a local error.

**Fix.**

- **Right:** Install yq explicitly at a pinned version in the workflow. The pipeline no longer depends on image contents.
- Wrong: Rerun until a runner with the old image picks it up. The old image is gone.
- Wrong: Replace yq with grep and sed. Fragile YAML parsing.
- Wrong: Switch to ubuntu-latest again. It already is latest, which is the problem.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The latest label moved to a new image. | The pipeline depended on whatever tools the runner image happened to include. | If you need a tool, install it on purpose. |

**In plain words.** Hosted CI machines come with many tools already installed. The provider updates that list over time. If your pipeline quietly uses one of those tools, a provider update can remove it and break your build overnight.

**Step by step.**

1. The workflow calls a preinstalled CLI with no setup step
2. The provider moves ubuntu-latest to a new image
3. The new image no longer includes that CLI
4. Every pipeline fails with command not found
5. The team adds an explicit install step

**Key terms.** Runner image: The machine image a hosted runner boots from latest label: A label that points to the newest image and moves over time

**What you see.** All pipelines fail the same morning with command not found for a tool. No commits changed the workflow.

**Why it happens.** Hosted runner images are updated regularly and labels like ubuntu-latest move to new versions. A preinstalled tool the pipeline used was removed or upgraded to an incompatible version.

**How to confirm it.** The runner image version in the job log changed between the last green and first red run. The tool is missing or a different version.

**Going deeper (advanced).** Runner images publish a list of installed software and planned changes. Job logs print the image version, which makes diffing easy. Container jobs pin the whole environment and are the most reproducible option.

**Fix now.** Install the tool explicitly with a setup step at a pinned version.

**Fix for good.** Install every tool you rely on explicitly. Pin runner image versions for sensitive pipelines and upgrade on purpose. Read runner image announcements.

**Trade-offs.** Pinned images miss updates and security fixes. Explicit tool installs keep you independent of image contents.

> **Say it in an interview.** ubuntu-latest is a moving target. I install the tools I need explicitly and treat image upgrades as changes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20runner-image-update).

<a id="api-rate-limit-ci"></a>
### CI hits the API rate limit downloading releases

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.804 ##[group]Run setup-tool --name helm --version latest
  2 09:12:04.011 setup-tool --name helm --version latest
  3 09:12:04.860 shell: /usr/bin/bash -e {0}
  4 09:12:05.032 ##[endgroup]
  5 09:12:05.683 GET https://api.github.com/repos/helm/helm/releases/latest
  6 09:12:06.426 HTTP 403: API rate limit exceeded for 203.0.113.24. (But here's the good news: Authenticated requests get a higher rate limit.)
  7 09:12:07.075 X-RateLimit-Limit: 60  X-RateLimit-Remaining: 0  X-RateLimit-Reset: 1736848800
  8 09:12:07.785 runner pool egress IP 203.0.113.24 shared by 40 runners
  9 09:12:08.276 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Unauthenticated release API calls from 40 runners sharing one IP used up the 60 per hour limit. Limit 60, remaining 0 and a shared egress IP.
- Wrong: The token lacks permissions. No token was sent.
- Wrong: Helm removed the latest release. The API refused before returning any release.
- Wrong: The runner has no internet. It reached the API and got an answer.

**Fix.**

- **Right:** Pass a token to the setup step and cache or pin the tool version. Calls are authenticated and fewer are needed.
- Wrong: Retry with backoff for an hour. Jobs wait an hour.
- Wrong: Add more runners. They share the same IP and allowance.
- Wrong: Use version latest everywhere. That still calls the API, and adds drift.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Many parallel jobs behind one NAT address. | Unauthenticated calls to a rate limited API from shared IPs. | Every external call from CI has a quota. Know it. |

**In plain words.** Some services limit how many requests one address can make per hour. All your CI machines share one address on the internet, so they share one allowance. When it runs out, downloads fail until the next hour.

**Step by step.**

1. A setup step downloads a CLI from release pages
2. It calls the API without a token
3. 40 runners share one public IP
4. The hourly allowance is used up
5. Jobs fail until the limit resets

**Key terms.** Rate limit: A cap on requests per period NAT: Network address translation, sharing one public IP among many machines

**What you see.** Jobs fail with API rate limit exceeded when a setup step downloads a tool from GitHub releases. Busy hours are worse.

**Why it happens.** Unauthenticated API calls are limited per IP address. Self-hosted runners share one outbound IP, so many jobs share one small allowance.

**How to confirm it.** Errors mention rate limit and the reset time. The request is unauthenticated.

**Going deeper (advanced).** Many setup actions accept a token input for exactly this reason. Check X-RateLimit-Remaining headers in debug logs. Caching the tool in a tool cache directory or container image removes the download entirely.

**Fix now.** Pass a token to the setup step so requests are authenticated.

**Fix for good.** Cache or mirror tool downloads. Authenticate every API call from CI.

**Trade-offs.** Mirrors need maintenance. Authenticated calls have higher but still finite limits.

> **Say it in an interview.** Anonymous API calls share a tiny per-IP allowance behind NAT. I authenticate and cache tool downloads.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20api-rate-limit-ci).

<a id="cron-utc-surprise"></a>
### Nightly job runs at the wrong time: cron is in UTC

*Pipeline console.* GitHub Actions, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.220 ##[group]Run nightly-export --check-window
  2 09:12:04.031 nightly-export --check-window
  3 09:12:04.076 shell: /usr/bin/bash -e {0}
  4 09:12:04.555 ##[endgroup]
  5 09:12:04.703 on: schedule: - cron: '0 2 * * *'
  6 09:12:05.499 run started 2026-01-14T02:00:41Z (18:00:41 America/Los_Angeles)
  7 09:12:06.281 export guard: refusing to run during business hours (local 18:00, window is 00:00-05:00)
  8 09:12:07.188 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The cron is evaluated in UTC so 2 AM UTC is 6 PM local, outside the window. The run started at 02:00Z which is 18:00 local.
- Wrong: The guard window is misconfigured. The guard is right, the job ran at the wrong local time.
- Wrong: The runner clock is wrong. Timestamps are consistent UTC.
- Wrong: GitHub delayed the schedule. It ran on time, in UTC.

**Fix.**

- **Right:** Rewrite the cron for 10:00 UTC with a comment for the local time, and decide how DST should behave. The job runs in the intended window.
- Wrong: Remove the guard. The heavy export runs during peak hours.
- Wrong: Change the runner time zone. Schedules are evaluated by the platform in UTC regardless.
- Wrong: Run the job by hand every night. Daily toil that someone will forget.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A schedule written in local time. | The author assumed the CI cron schedule used local time. | Always ask which clock a schedule follows. |

**In plain words.** Cron is a way to say run this every night at 2. CI systems read that time as UTC, not your local time. So 2 means 2 in London in winter, which might be the afternoon somewhere else.

**Step by step.**

1. An engineer in a UTC minus 8 zone writes cron 0 2 star star star
2. CI runs it at 02:00 UTC
3. That is 18:00 local, during peak usage
4. In March DST moves it to 19:00 local
5. The team rewrites the schedule in UTC with a comment

**Key terms.** Cron expression: Five fields that describe minute, hour, day, month and weekday UTC: Coordinated Universal Time

**What you see.** The nightly data job was set for 2 AM and runs in the middle of the business day for one office. In March it shifted by an hour.

**Why it happens.** CI cron schedules are evaluated in UTC. The schedule was written in local time. Daylight saving changes local time but not UTC, so the job also moves relative to local time twice a year.

**How to confirm it.** Compare the cron expression with the run times in UTC.

**Going deeper (advanced).** Scheduled workflows can also be delayed or dropped at busy times on shared platforms, and GitHub disables schedules on repositories with no activity for a while. For critical jobs, add monitoring that alerts if a run did not happen.

**Fix now.** Rewrite the cron in UTC for the intended local time.

**Fix for good.** Document schedules with time zone. For jobs that must follow local time, schedule more often and check local time inside the job, or use a scheduler with time zone support.

**Trade-offs.** UTC schedules drift against local time with DST. Decide which one the job should follow.

> **Say it in an interview.** CI cron is UTC. I write schedules in UTC and handle local time on purpose when the business needs it.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20cron-utc-surprise).

<a id="manual-approval-bottleneck"></a>
### Manual approval gate waits all weekend

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.356 ##[group]Run deploy prod
  2 09:12:03.746 deploy prod
  3 09:12:04.422 shell: /usr/bin/bash -e {0}
  4 09:12:05.075 ##[endgroup]
  5 09:12:05.425 all checks passed for hotfix v2.7.4 (Fri 19:42)
  6 09:12:05.630 deploy-prod is waiting for review: required reviewers @alice, @bob
  7 09:12:05.875 waiting: 61h 18m
  8 09:12:06.683 @alice status: away, @bob status: away
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The prod environment needs one of two named people and both are away. The job is waiting on reviewers who are both away.
- Wrong: The deploy failed. It never started, it is waiting.
- Wrong: Checks are still running. All checks passed on Friday.
- Wrong: The runner pool is empty. Waiting for review happens before a runner is used.

**Fix.**

- **Right:** Make an on-call team the approver and automate approval for standard changes. Someone can always approve and routine changes do not wait.
- Wrong: Remove protection from prod. Anything can deploy anytime.
- Wrong: Share alice's login. Breaks accountability and security.
- Wrong: Wait until Monday. The hotfix stays waiting.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A hotfix outside working hours. | Approvals depended on two individuals with no fallback. | If a human must approve, make sure a human is available. |

**In plain words.** Some pipelines pause until a person clicks approve. If only two people can click and both are away, the change waits, even if it is an urgent fix. The checks already passed, so the only thing missing is a human who happens to be online.

**Step by step.**

1. Prod requires approval from two named engineers
2. A hotfix is ready on Friday night
3. Both approvers are offline
4. The deploy waits until Monday
5. The team switches to team approvers and an on-call path

**Key terms.** Environment protection: Rules that must pass before a job can deploy to an environment Approver: A person allowed to release a waiting deploy

**What you see.** A hotfix passed every check on Friday evening and waited for approval until Monday. The approver list has two people, both offline.

**Why it happens.** Environment protection requires one of two named people. Approvals are a queue with tiny capacity, and the queue has no backup or escalation.

**How to confirm it.** Time waiting for approval in deployment history. Count approvers per environment.

**Going deeper (advanced).** Approval wait time is part of lead time and should be measured. Combine required reviewers with automated checks like policy as code. Some platforms support a wait timer and deployment branch rules, which give safety without a person.

**Fix now.** Add backup approvers for urgent changes.

**Fix for good.** Use teams as approvers, keep approvals for high-risk changes only and rely on automated gates for the rest. Track approval wait time.

**Trade-offs.** Fewer human gates need stronger automated checks and fast rollback.

> **Say it in an interview.** A manual gate with two named people is a single point of failure for delivery. I use team approvers and automate standard changes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20manual-approval-bottleneck).

<a id="reusable-workflow-unpinned"></a>
### Shared reusable workflow changed and broke every repo

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.191 ##[group]Run uses: acme/ci-templates/.github/workflows/node.yml@main
  2 09:12:03.781 uses: acme/ci-templates/.github/workflows/node.yml@main
  3 09:12:04.338 shell: /usr/bin/bash -e {0}
  4 09:12:04.922 ##[endgroup]
  5 09:12:05.056 Invalid workflow file: .github/workflows/ci.yml
  6 09:12:05.349 The workflow is not valid. acme/ci-templates/.github/workflows/node.yml@main (Line: 12, Col: 9): Input node-version is required, but not provided
  7 09:12:06.166 acme/ci-templates main updated 23 minutes ago: "rename version to node-version"
  8 09:12:06.972 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The shared workflow at main renamed a required input and every caller uses main. The error names the new input and main changed minutes ago.
- Wrong: Each repository's ci.yml is broken. They were unchanged.
- Wrong: GitHub Actions rejected valid YAML. The validation names a real missing input.
- Wrong: Node 22 is not supported. The error is about a workflow input.

**Fix.**

- **Right:** Revert the change, tag reusable workflow versions and pin consumers to a major tag. Consumers upgrade deliberately.
- Wrong: Edit all fifty repositories today. Lots of churn and still unpinned.
- Wrong: Make every input optional forever. Hides mistakes and grows the interface.
- Wrong: Rerun failed jobs. The workflow is still invalid.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A breaking input change merged to the shared workflow's main. | Consumers referenced the shared workflow on a moving branch. | Shared pipeline code needs versions like any library. |

**In plain words.** A reusable workflow is pipeline code many repositories share. If they all use the latest version, one change by the platform team changes every pipeline at once, including mistakes.

**Step by step.**

1. Fifty repositories call ci.yml at main
2. The platform team renames an input
3. The change merges to main
4. Every repository's next run fails
5. The team reverts and starts tagging versions

**Key terms.** Reusable workflow: A workflow other workflows call like a function Pin: Reference a fixed version instead of a moving branch

**What you see.** Fifty repositories fail on the same step after the platform team merged a change to the shared CI workflow. Nobody in those repositories changed anything.

**Why it happens.** Repositories call the shared workflow at @main. Any change to main is instantly used by everyone, including breaking input changes.

**How to confirm it.** All failures reference the reusable workflow at main and started after its last commit.

**Going deeper (advanced).** Semantic version tags with a moving major tag, like v2, give consumers fixes without breaking changes. Test new versions with a canary set of consumer repositories. Organisation rulesets can require approved workflow versions.

**Fix now.** Revert the shared workflow change.

**Fix for good.** Version reusable workflows with tags and have consumers pin a major version. Test changes against a few consumer repositories before release.

**Trade-offs.** Pinning slows the spread of fixes. A bot can raise upgrade pull requests.

> **Say it in an interview.** Reusable workflows are a shared library. I version them and pin consumers so one change cannot break everyone at once.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20reusable-workflow-unpinned).

<a id="merge-queue-required-check"></a>
### Merge queue stalls because checks do not run on queue branches

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.826 ##[group]Run merge queue
  2 09:12:03.894 merge queue
  3 09:12:04.212 shell: /usr/bin/bash -e {0}
  4 09:12:05.120 ##[endgroup]
  5 09:12:05.369 queue entry: gh-readonly-queue/main/pr-2410-5f1c2e
  6 09:12:06.011 required check "test" — Expected — Waiting for status to be reported
  7 09:12:06.863 merge queue: entry removed after 60m timeout
  8 09:12:06.996 .github/workflows/test.yml triggers: [pull_request, push(main)]
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The test workflow does not trigger on merge_group so queue branches never get the required check. Triggers list lacks merge_group and the queue waits on test.
- Wrong: Tests are slow. No run exists at all.
- Wrong: The pull request has conflicts. The queue created a branch successfully.
- Wrong: Runners are offline. No job was ever queued.

**Fix.**

- **Right:** Add merge_group to the required workflows' triggers. Checks run for queue entries and the queue merges.
- Wrong: Disable the merge queue. Back to untested merge results.
- Wrong: Make test not required. The queue merges untested.
- Wrong: Increase the queue timeout. It still waits for a check that never runs.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Enabling the merge queue without updating workflow triggers. | Workflows did not listen to the queue's event. | A new gate needs its inputs wired up. |

**In plain words.** A merge queue tests each change together with the ones ahead of it before merging. It creates a temporary branch and waits for checks. If your checks are not set to run for that kind of branch, the queue waits and gives up.

**Step by step.**

1. The team enables a merge queue on main
2. Pull requests are added to the queue
3. The queue creates temporary branches
4. The CI workflow does not trigger on merge_group
5. Entries time out and nothing merges

**Key terms.** Merge queue: A system that tests and merges changes in order merge_group: The GitHub event fired for merge queue branches

**What you see.** Pull requests enter the merge queue and time out. Required checks never start for the queue's temporary branches.

**Why it happens.** The merge queue tests a temporary branch and waits for required checks. The workflow only triggers on pull_request and push to main, not on the merge_group event, so checks never run for queue entries.

**How to confirm it.** Queue entries show checks waiting. The workflow file has no merge_group trigger.

**Going deeper (advanced).** GitLab merge trains and other queues have their own trigger conditions. Keep check names identical across triggers, because branch protection matches by name. A small smoke workflow on merge_group can be enough if full suites already ran on the pull request.

**Fix now.** Add the merge_group trigger to the required workflows.

**Fix for good.** Test any change to required checks with the merge queue. Document the triggers required checks need.

**Trade-offs.** Running checks in the queue duplicates some pull request runs. That is the point of testing the merged result.

> **Say it in an interview.** Merge queues need the checks to trigger on the queue event. Otherwise the queue waits forever.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20merge-queue-required-check).

<a id="build-vs-deploy-rebuild"></a>
### Prod deploy rebuilds the app instead of promoting the tested artifact

*Pipeline console.* GitLab CI, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.635 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.949 Preparing the "docker" executor
  3 09:12:04.517 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:05.142 Executing "step_script" stage of the job script
  5 09:12:05.403 $ kubectl rollout status deploy/api -n prod
  6 09:12:05.634 staging image: registry.example.com/api@sha256:4be1...  (built 09:02)
  7 09:12:06.484 prod job: docker build -t registry.example.com/api:$CI_COMMIT_SHA . -> sha256:9c07... (built 15:40)
  8 09:12:06.786 deployment "api" exceeded its progress deadline
  9 09:12:07.182 api-7f9c pod log: ImportError: libssl.so.3: cannot open shared object file
 10 09:12:07.733 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The prod job rebuilt the image and got a different base than staging tested. Digests differ for the same commit and the new image lacks a library.
- Wrong: The prod cluster is misconfigured. The image itself crashes on a missing library.
- Wrong: The code commit is broken. Staging passed with the same commit.
- Wrong: The registry corrupted the image. The rebuild produced a valid but different image.

**Fix.**

- **Right:** Promote the staging digest to prod and pin base images by digest. Prod runs exactly what passed staging.
- Wrong: Add libssl to the Dockerfile and rebuild. Prod still runs a different untested image.
- Wrong: Retry the prod build. It rebuilds again.
- Wrong: Disable the progress deadline. The pods still crash.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A base image update between staging and prod builds. | The pipeline rebuilt the image for each environment. | Ship what you tested, byte for byte. |

**In plain words.** The safe pattern is to build one package, test it in staging, then move that same package to production. If production builds a fresh package, it might differ, and those differences were never tested.

**Step by step.**

1. The staging job builds and tests image A
2. Hours later the prod job builds again
3. The base image tag now points to a new version
4. Prod gets image B with a breaking library change
5. The team switches to promoting digests

**Key terms.** Promotion: Moving the same artifact to the next environment Digest: The immutable hash that identifies an image

**What you see.** Staging passed, prod broke. The prod job ran docker build again and got a newer base image with a breaking change.

**Why it happens.** The prod job builds from source again. Between the staging and prod builds the base image tag moved. Prod runs an image nobody tested.

**How to confirm it.** Different image digests in staging and prod for the same commit.

**Going deeper (advanced).** Record digests as build outputs and pass them as job outputs. Admission policies can require prod images to have a staging attestation. Tags in GitOps repositories should be resolved to digests in commits.

**Fix now.** Deploy the staging image digest to prod.

**Fix for good.** Build once, push, record the digest and promote that digest through environments. Pin base images by digest.

**Trade-offs.** Promotion needs config to be injected at deploy time rather than baked into the build.

> **Say it in an interview.** Build once, promote the digest. Rebuilding per environment ships untested artifacts.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20build-vs-deploy-rebuild).

<a id="runner-exhaustion"></a>
### Runner exhaustion: jobs wait for hours

*Delivery metrics.* Failure: Most CI runners are gone while a release push doubles commits. Fix: Autoscale runners on queue length.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release push doubles the commit rate while some runners are offline. | A fixed runner pool with no autoscaling and no alert on queue wait. | Size CI for peaks and measure wait time as well as job time. |

**In plain words.** CI runners are the machines that run your builds. If you have four and each build takes fifteen minutes, you can do sixteen builds an hour. If people push more than that, builds wait in line. If two runners break, the line grows twice as fast.

**Step by step.**

1. The team has a fixed pool of four runners.
2. Three runners go offline after a host failure.
3. It is release week and commits double.
4. Jobs wait in the queue for longer and longer.
5. Lead time climbs from minutes to hours.
6. The team adds autoscaling on queue length and the queue drains.

**Key terms.** Runner: A machine that picks up and runs CI jobs. Autoscaling: Adding or removing machines automatically based on load. Concurrency group: A rule that cancels older runs when a newer one starts.

**What you see.** Jobs sit in 'waiting for a runner' for an hour. Commits pile up before a release. Developers ask in chat whether CI is down.

**Why it happens.** A fixed pool of runners can finish a fixed number of jobs per hour. If commits arrive faster, or some runners die, the queue grows without limit. Lead time becomes almost all queue time. The busiest moments, like a release day, are exactly when capacity is shortest.

**How to confirm it.** Queue length and job wait time in the CI dashboard. Count of online runners versus the expected count. Wait time that grows through the day.

**Going deeper (advanced).** Little's law says average jobs in the system equals arrival rate times time in the system. When utilisation approaches one, wait time explodes, so keep runner utilisation well below full at peak. Autoscalers for Kubernetes based runners or cloud instances can scale on pending jobs. Spot instances are cheap for CI but can disappear mid-job, so make jobs retry safely.

**Fix now.** Bring runners back or add temporary ones. Cancel redundant jobs on superseded commits.

**Fix for good.** Autoscale runners on queue length with a sane maximum. Cancel in-progress runs when a newer commit lands on the same branch. Alert on queue wait time. Keep a minimum warm pool for fast starts.

**Trade-offs.** Autoscaling costs money and can hit cloud quotas. Warm pools cost money when idle. Set a budget and a maximum.

> **Say it in an interview.** CI is a queueing system. If arrival rate beats service rate, wait time grows without bound. I autoscale runners on queue length, cancel superseded jobs and alert on wait time.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20runner-exhaustion).

<a id="ci-queue-spike"></a>
### The team doubles and CI does not

*Delivery metrics.* Failure: Commit volume grows five times on the same runner pool. Fix: Autoscale runners with a budget.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Team growth increases commit volume. | CI capacity was a fixed guess and nobody tracked wait time as the team grew. | Delivery systems need capacity planning too. |

**In plain words.** More people means more changes. More changes means more builds. If the number of build machines stays the same, each build waits longer. It happens slowly, so nobody notices until it is painful.

**Step by step.**

1. The engineering team grows over two quarters.
2. Commit volume grows with it.
3. The runner pool stays the same size.
4. Queue time rises a little each week.
5. Developers lose an hour a day waiting.
6. The platform team adds autoscaling and a wait time alert.

**Key terms.** Utilisation: The share of time a resource is busy. Wait time: Time a job spends queued before it starts. Capacity planning: Sizing resources ahead of expected demand.

**What you see.** After a hiring wave, CI waits grow every month. Nothing is broken, but everything is slower. Developers start running tests locally and skipping CI.

**Why it happens.** Runner capacity was sized for the old team. Commit volume grows with headcount. Once arrivals exceed capacity, the queue grows all day and resets only at night. No single event caused it, so nobody owns it.

**How to confirm it.** Wait time trend per month alongside headcount and commit count. Utilisation of the runner pool near 100 percent during working hours.

**Going deeper (advanced).** Developer wait time is expensive and mostly invisible in cloud bills. A simple model is engineers times waits per day times minutes per wait. Compare that with runner cost to justify capacity. Fair share scheduling stops one team's large batch jobs from starving everyone else. Separate pools for release pipelines keep deploys moving when pull request traffic is high.

**Fix now.** Add runners now. Cancel superseded runs.

**Fix for good.** Autoscale runners. Plan CI capacity with headcount. Track cost per pipeline so the budget grows with value.

**Trade-offs.** More capacity costs money. Faster pipelines also reduce how much capacity you need, so speed work pays twice.

> **Say it in an interview.** CI capacity is a capacity planning problem like any other. I autoscale, track wait time and plan runner budget with headcount.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ci-queue-spike).

<a id="pipeline-config-sprawl"></a>
### Every repository has its own copy of the pipeline

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new service copies an old pipeline file. | No shared, owned pipeline building block, so copying was the only reuse. | Reuse by reference, not by copy. |

**In plain words.** A pipeline is a file that says how to build, test and deploy. If every team copies someone else's file, each copy changes a little over time. When you need to fix something in all of them, you have to find and edit hundreds of slightly different files.

**Step by step.**

1. Team A writes a good pipeline file.
2. Teams B to Z copy it and tweak it.
3. A year later there are many variants.
4. A security issue requires a new step in every pipeline.
5. The change takes weeks and many repositories never get it.
6. The platform team builds a shared template and migrates teams.

**Key terms.** Reusable workflow: A pipeline definition that other pipelines call by reference. Template: A shared starting point that can be versioned and updated. Required check: A check that must pass before merging.

**What you see.** A security fix to the pipeline needs pull requests to two hundred repositories. Half of them never get it. Every team's pipeline is slightly different and nobody knows which are safe.

**Why it happens.** Copying a pipeline file is the fastest way to start a new service. Over time each copy drifts. A fix or a new security step must be applied everywhere by hand. The organization ends up with hundreds of pipelines nobody fully owns.

**How to confirm it.** Search for pipeline files across repositories and diff them. Count how many still use an old action version or lack a required step.

**Going deeper (advanced).** Version shared templates and let consumers pin a major version, so breaking changes are deliberate. Organization-level rulesets can require certain workflows to run on every repository. Inventory tooling that parses pipeline files across the organization turns 'which repositories use this action' into a query. Treat the template as a product with docs, changelog and support.

**Fix now.** Script the urgent change across repositories and track which ones merged.

**Fix for good.** Offer shared pipeline templates or reusable workflows owned by a platform team, versioned and updated centrally. Enforce required steps with organization rules. Make the template the easy path.

**Trade-offs.** Central templates can become rigid and slow to change. Allow extension points and keep the template small.

> **Say it in an interview.** Copy-pasted pipelines drift and hide risk. I prefer versioned shared templates owned by a platform team, with required checks enforced centrally.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pipeline-config-sprawl).

<a id="expired-ci-credentials"></a>
### A long-lived CI credential expires and nothing deploys

*Delivery metrics.* Failure: The deploy key created two years ago reaches its expiry date. Fix: Short-lived OIDC credentials issued per job.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A stored credential reaches its expiry date. | Pipelines depended on a long-lived, untracked credential tied to a person. | Every credential needs an owner, an expiry and an alert. |

**In plain words.** A pipeline needs a key to deploy. If that key was made long ago and has an end date, one day it stops working, and every deploy stops with it. Modern pipelines get a fresh short-lived key for each run, so there is no old key to expire.

**Step by step.**

1. Years ago an engineer created a deploy key and stored it in CI.
2. The engineer leaves and nobody knows about the key.
3. The key reaches its expiry date.
4. Every deploy fails with an authentication error.
5. Urgent fixes cannot ship.
6. The team issues a new key, then moves to OIDC federation.

**Key terms.** Static credential: A long-lived key or password stored for later use. OIDC federation: Getting short-lived cloud credentials from a CI identity token. Service account: An identity for a machine or pipeline, not a person.

**What you see.** Every deploy job fails with an authentication error. The key in the CI secrets was created by someone who left the company.

**Why it happens.** Static credentials stored in CI have an end date or get revoked when their owner leaves. Nobody tracks them. When one expires, every pipeline that uses it stops at once.

**How to confirm it.** Authentication errors in deploy jobs that all started at the same time. The credential's creation date and owner in the identity system.

**Going deeper (advanced).** Personal tokens used by pipelines are a common audit finding, because the pipeline breaks or keeps access when the person leaves. Inventory every CI secret with its owner and expiry. Some platforms show secret age, which helps prioritise. Federation trust policies should be narrow, see the scenario on over-broad OIDC trust.

**Fix now.** Issue a new credential from a service account, store it and rerun the deploys.

**Fix for good.** Replace stored keys with OIDC federation so each job gets short-lived credentials. If you must keep static keys, tie them to service accounts, track expiry and alert well before.

**Trade-offs.** Federation needs trust policies configured carefully. It removes a whole class of expiry and leak problems.

> **Say it in an interview.** Static CI keys expire, leak and outlive their owners. I use per-job federated credentials, and where I cannot, I track expiry and alert early.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20expired-ci-credentials).

<a id="expired-cert-pipeline"></a>
### An expired certificate stops the pipeline

*Delivery metrics.* Failure: The internal artifact server's TLS certificate expires. Fix: Automated renewal with expiry alerts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A certificate reaches its end date. | Manual renewal with no inventory or expiry alerts. | Certain events need certain alerts. Expiry is always certain. |

**In plain words.** Secure connections use certificates, and certificates have end dates. When one expires, computers refuse to connect. If the expired one belongs to a server your pipeline needs, every build stops until someone renews it.

**Step by step.**

1. An internal artifact server uses a certificate renewed by hand.
2. The person who renewed it last year has moved teams.
3. The certificate expires on a weekend.
4. Every build fails to download dependencies.
5. Someone suggests turning off TLS checks.
6. The team renews it properly and automates renewal.

**Key terms.** TLS certificate: A file that proves a server's identity and enables encryption. ACME: A protocol for automatic certificate issuance and renewal. Blackbox probe: A check from outside that tests what clients see.

**What you see.** Builds fail with TLS errors when they download from the internal artifact server. Browsers show a certificate expired warning.

**Why it happens.** Internal services often use certificates renewed by hand. When one expires, every client that checks TLS refuses to connect. In delivery, the artifact server, the registry or the Git server failing TLS stops every build.

**How to confirm it.** TLS errors that mention expiry. The certificate's end date. A blackbox probe of the endpoint.

**Going deeper (advanced).** Turning off TLS verification in CI to get unblocked is a common and dangerous shortcut, because it often stays. Shorter certificate lifetimes push everyone toward automation. Watch for intermediate certificate and root changes too, which break clients with old trust stores.

**Fix now.** Renew and install the certificate. Do not turn off TLS checks in the pipeline.

**Fix for good.** Automate renewal with a tool such as cert-manager or ACME. Alert at thirty, fourteen and seven days. Keep an inventory of certificates used by delivery systems.

**Trade-offs.** Automated renewal can fail silently too. Monitor the expiry date itself. A renewal job can report success and leave the old certificate in place.

> **Say it in an interview.** Certificate expiry is a scheduled outage. I automate renewal, alert on days left from outside and keep an inventory.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20expired-cert-pipeline).

<a id="staging-not-like-prod"></a>
### Staging does not look like prod

*Delivery metrics.* Failure: Staging runs different versions, data and settings from prod. Fix: Build staging from the same code, values and versions.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release that depends on a difference between staging and prod. | Environments drifted and nobody owned parity. | A test environment is only as good as its likeness to prod. |

**In plain words.** Staging is a practice copy of production. If the copy is very different, practice tells you little. It is like rehearsing a play in a small room and then performing on a huge stage with different lights. Things you never saw in rehearsal go wrong on the night.

**Step by step.**

1. Staging was built once and maintained by hand.
2. Prod gets upgrades that staging does not.
3. A release passes all staging tests.
4. In prod it hits a database feature that staging lacks.
5. The release fails in prod.
6. The team rebuilds staging from the same code as prod.

**Key terms.** Environment parity: How closely environments match each other. Staging: A pre-production environment for final testing. Anonymised data: Data with personal details removed.

**What you see.** Every release passes staging and then something breaks in prod. Staging has a different database version, a feature flag set differently and a tenth of the data.

**Why it happens.** Staging is only useful if it predicts prod. When versions, config, data size or topology differ, tests in staging miss exactly the problems those differences cause.

**How to confirm it.** Diff versions, config and flags between environments. Track how many prod incidents passed staging and why.

**Going deeper (advanced).** Parity has dimensions: code, config, dependencies, data, topology and traffic. Pick the ones that caused past incidents and measure them. Production testing techniques such as canaries and dark launches complement staging rather than replace it. Some teams drop shared staging for ephemeral environments plus careful prod rollout.

**Fix now.** Fix the specific difference behind the latest incident.

**Fix for good.** Build every environment from the same code and values with only small, explicit overlays. Keep versions in sync. Use production-like data volumes, anonymised. Test failure modes too.

**Trade-offs.** A full copy of prod is expensive. Match what matters for risk: versions, config, topology and data shape. Scale can be smaller if you test performance separately.

> **Say it in an interview.** Staging is a prediction tool. I keep it built from the same code and versions as prod, with known small differences, and I track which incidents it missed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20staging-not-like-prod).

<a id="shared-staging-contention"></a>
### One shared staging environment for twenty teams

*Delivery metrics.* Failure: Teams queue for one staging and break it for each other. Fix: Ephemeral environments per change.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Team growth beyond what one staging can serve. | Environments were scarce, hand-built resources instead of cheap, automated ones. | If environments are cheap to create, nobody has to wait for one. |

**In plain words.** If everyone shares one test kitchen, people wait their turn, and one person's mess ruins everyone else's cooking. Giving each change its own temporary kitchen means no waiting and no stepping on each other.

**Step by step.**

1. Twenty teams share one staging environment.
2. A team deploys a broken service to staging.
3. Other teams' tests start failing.
4. Teams start booking staging time slots.
5. Releases wait days for a slot.
6. The platform team builds ephemeral environments per pull request.

**Key terms.** Ephemeral environment: A short-lived environment created for one change. Service virtualisation: Simulating a dependency instead of running it. Tear-down: Destroying an environment when it is no longer needed.

**What you see.** Teams book staging in a spreadsheet. Someone's broken deploy blocks everyone else's tests. Releases wait days for a staging slot.

**Why it happens.** A single shared environment is a queue and a shared failure domain. One team's bad change breaks tests for others. Testing must be serialised, so lead time grows with the number of teams.

**How to confirm it.** Time spent waiting for staging. Test failures caused by other teams' changes. A booking system for environments.

**Going deeper (advanced).** Namespaces per pull request in a shared cluster are a cheap form of ephemeral environment. Shared stateful dependencies like databases can be cloned from snapshots. Request routing by header lets one change's services run alongside stable shared ones, which is cheaper than a full copy.

**Fix now.** Split staging by team or service where you can.

**Fix for good.** Create short-lived environments per pull request or branch from the same templates as prod. Use service virtualisation or shared stable dependencies for large parts. Tear them down automatically.

**Trade-offs.** Ephemeral environments cost compute and need good automation. Tear-down policies keep cost under control.

> **Say it in an interview.** A single shared staging is a queue and a blast radius. I give each change its own short-lived environment built from the prod templates.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20shared-staging-contention).

<a id="test-data-problems"></a>
### Tests depend on data that someone else deleted

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cleanup of shared test accounts. | Tests depended on shared mutable data they did not own. | A test should own everything it needs. |

**In plain words.** Tests often need example data, like a test customer. If many tests share one example and someone deletes it, all those tests fail. Each test making its own example data avoids that.

**Step by step.**

1. Many tests use a shared test account.
2. Another team cleans up old accounts.
3. The shared account is deleted.
4. Tests across the company fail.
5. Teams waste hours finding the cause.
6. Tests are changed to create their own data.

**Key terms.** Fixture: Prepared data or state used by a test. Factory: Code that builds test data on demand. Synthetic data: Generated data that looks real but is not.

**What you see.** Integration tests that passed for months fail today. A test account they relied on was cleaned up by another team.

**Why it happens.** Tests that rely on shared, long-lived data break when the data changes. Real production data copied to test has privacy risk. Hand-made fixtures drift from real data shapes.

**How to confirm it.** Test failures mentioning missing records. Tests that only fail in some environments.

**Going deeper (advanced).** Production data in test environments brings privacy and compliance obligations. Masking and subsetting tools can produce smaller anonymised datasets. Contract tests between services reduce the need for big shared integration environments with shared data.

**Fix now.** Recreate the data and make the test create it if missing.

**Fix for good.** Tests create and clean up their own data. Use factories and seed scripts in version control. For realistic data, use anonymised or synthetic copies with known shapes.

**Trade-offs.** Self-contained tests are slower to write and run. They are far more reliable.

> **Say it in an interview.** Shared test data is shared state. I make tests create their own data with factories and use anonymised or synthetic data for realism.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20test-data-problems).

<a id="ephemeral-env-sprawl"></a>
### Ephemeral environments that never die

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Pull requests closed without tear-down. | Lifecycle automation covered creation but not deletion. | Every automated create needs an automated delete. |

**In plain words.** Preview environments are handy, but each one costs money while it runs. If nobody deletes them after the work is done, they keep running and the bill keeps growing.

**Step by step.**

1. Every pull request gets a preview environment.
2. Tear-down runs only on merge, not on close.
3. Some tear-down jobs fail silently.
4. Environments pile up over months.
5. The cloud bill jumps.
6. The team adds a time to live and a nightly reaper.

**Key terms.** Preview environment: A temporary deployment of a pull request for review. Time to live: How long something is allowed to exist. Reaper: A job that deletes expired resources.

**What you see.** The cloud bill doubled. Hundreds of preview environments are still running for pull requests merged months ago.

**Why it happens.** Creating environments was automated, deleting them was not. Failed tear-down jobs, closed pull requests without hooks and manual environments pile up.

**How to confirm it.** Count environments by age and owner. Match them with open pull requests.

**Going deeper (advanced).** Cost allocation tags by environment and pull request make leaks visible in billing. Scale-to-zero for idle previews cuts cost without deleting them. Shared base infrastructure with per-change overlays keeps each environment small.

**Fix now.** Delete environments whose pull requests are closed.

**Fix for good.** Tie environments to pull request lifecycle with tear-down on close. Add a time to live and a nightly reaper. Tag everything with owner and expiry.

**Trade-offs.** Aggressive reaping can delete an environment someone still uses. Let owners extend the time to live.

> **Say it in an interview.** Automating creation without deletion is a cost leak. I tie preview environments to the pull request lifecycle, add a time to live and run a reaper.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ephemeral-env-sprawl).

<a id="ci-cost-explosion"></a>
### The CI bill triples in a quarter

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Team growth and new workflows without cost visibility. | CI spend was shared and invisible, so nobody optimised it. | Costs that nobody sees grow until finance sees them. |

**In plain words.** Every build costs money for the machine time it uses. More people, more tests and more combinations mean more machine time. If nobody sees which builds cost the most, the bill keeps rising quietly.

**Step by step.**

1. Teams add test matrices across many versions.
2. Every push runs the full matrix.
3. Runners are sized large by default.
4. The bill grows month after month.
5. Finance asks for an explanation.
6. The platform team adds cost attribution and removes waste.

**Key terms.** CI minutes: Billed runner time for CI jobs. Build matrix: Running a job across combinations of versions or platforms. Cost attribution: Assigning spend to the teams that cause it.

**What you see.** Finance flags a big jump in CI spend. Nobody can say which pipelines or teams caused it.

**Why it happens.** CI cost grows with commits, test count, matrix size and runner size. Without attribution, nobody sees their share. Matrix builds across many versions, redundant runs on every push and large runners for small jobs add up fast.

**How to confirm it.** Break CI minutes down by repository, workflow and runner type. Find the top consumers.

**Going deeper (advanced).** Concurrency groups that cancel in-progress runs on new pushes often cut a large share of waste. Running the full matrix only on main and a reduced one on pull requests keeps coverage. Spot or preemptible runners are much cheaper for retry-safe jobs.

**Fix now.** Cancel superseded runs, trim the biggest matrix and right-size runners for the top workflows.

**Fix for good.** Attribute CI cost to teams. Set budgets and show trends. Cache dependencies, run only affected tests and use spot capacity for retry-safe jobs.

**Trade-offs.** Cost cuts can slow pipelines and hurt developers. Measure developer wait time alongside cost.

> **Say it in an interview.** CI cost is driven by volume times duration times machine size. I attribute it to teams, remove waste like superseded runs and big matrices, and watch wait time so savings do not slow people down.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ci-cost-explosion).

<a id="runner-autoscaling-cost"></a>
### Runner autoscaling without a ceiling

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A workflow that triggers itself. | Autoscaling with no maximum and no spend alert. | Automation that can spend money needs limits. |

**In plain words.** Autoscaling adds machines when there is more work. If a bug creates endless work, autoscaling adds endless machines and you pay for all of them. A maximum limit and an alarm stop a small bug from becoming a huge bill.

**Step by step.**

1. A workflow commits a file, which triggers the same workflow.
2. Each run starts another run.
3. The autoscaler adds runners to keep up.
4. Hundreds of runners run overnight.
5. The morning billing alert shows a huge spend.
6. The team caps the pool and blocks self-triggering.

**Key terms.** Ceiling: A maximum limit for autoscaling. Quota: A limit on how much a team can use. Runaway job: A job that keeps running or spawning more without stopping.

**What you see.** A bug in a workflow triggers itself in a loop. The autoscaler adds hundreds of runners overnight. The bill for one night equals a normal month.

**Why it happens.** Autoscaling responds to demand, including demand caused by bugs. Without a maximum and alerts, a loop or a runaway job can scale to whatever the cloud quota allows.

**How to confirm it.** Runner count far above normal. One workflow with an unusual number of runs. Billing alerts.

**Going deeper (advanced).** Most CI platforms do not trigger workflows from commits made with the default repository token, to avoid loops, but personal tokens or apps can bypass that. Budget alerts in the cloud account are a backstop. Anomaly detection on CI run counts catches loops faster than cost alerts.

**Fix now.** Disable the looping workflow and cap the runner pool.

**Fix for good.** Set a maximum runner count and per-team quotas. Alert on unusual run counts and spend. Prevent workflows from triggering themselves.

**Trade-offs.** A low ceiling can queue legitimate peaks. Set it above known peaks and alert well before it is reached.

> **Say it in an interview.** Every autoscaler needs a ceiling and an alarm. I cap runner pools, set quotas per team and alert on unusual run counts.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20runner-autoscaling-cost).

<a id="artifact-storage-growth"></a>
### Artifact storage grows forever

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Years of builds with no retention policy. | Storage was cheap per build and nobody owned the total. | Small costs per run become big costs over years. |

**In plain words.** Every build creates files. If you keep every file from every build forever, storage fills up and the bill grows. Most old build files are never used again. Rules that clean up old, unused files keep costs in check.

**Step by step.**

1. Every pipeline run uploads its artifacts.
2. Nobody sets a retention policy.
3. Years of snapshot builds pile up.
4. Storage cost becomes a large line item.
5. The team adds retention rules by artifact type.
6. Release artifacts and in-use images are protected from cleanup.

**Key terms.** Artifact repository: A store for build outputs such as packages and images. Snapshot build: A non-release build, often from a branch. Retention rule: A rule that decides when data is deleted.

**What you see.** The artifact repository holds tens of terabytes. Most of it is snapshot builds from years ago. Storage cost is now a visible line item.

**Why it happens.** Every pipeline run uploads artifacts, images and logs. Without retention rules, nothing is ever deleted. Cost grows with every build.

**How to confirm it.** Storage by repository and age. The share of artifacts never downloaded.

**Going deeper (advanced).** Link retention to deployment inventory so in-use artifacts are never removed, see the scenario on cleanup deleting running images. Move rarely used but required artifacts to cheaper storage tiers. CI logs and test reports often grow faster than artifacts and need their own rules.

**Fix now.** Delete snapshot builds older than a set age that are not deployed anywhere.

**Fix for good.** Set retention per artifact type: short for pull request builds, longer for releases, permanent for what compliance requires. Exclude anything deployed or needed for rollback.

**Trade-offs.** Aggressive cleanup can remove artifacts needed for rollback or audits. Keep release artifacts and in-use digests explicitly.

> **Say it in an interview.** Artifacts need retention by type. I keep releases and in-use digests, expire snapshots and pull request builds and check usage before deleting.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20artifact-storage-growth).

---

## Docker and images

<a id="missing-dockerignore"></a>
### Docker build sends gigabytes of context and copies node_modules

*Pipeline console.* GitHub Actions, fails at Docker build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.317 ##[group]Run docker build -t web:ci .
  2 09:12:03.345 docker build -t web:ci .
  3 09:12:03.380 shell: /usr/bin/bash -e {0}
  4 09:12:03.623 ##[endgroup]
  5 09:12:03.848 #4 [internal] load build context
  6 09:12:04.646 #4 transferring context: 3.82GB 94.1s done
  7 09:12:04.814 #9 [5/6] COPY . .
  8 09:12:05.039 #10 [6/6] RUN npm run build
  9 09:12:05.162 #10 2.11 Error: Cannot find module '@rollup/rollup-linux-x64-gnu'
 10 09:12:05.847 #10 ERROR: process "/bin/sh -c npm run build" did not complete successfully: exit code: 1
 11 09:12:06.209 no .dockerignore in repository root
 12 09:12:06.793 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** There is no .dockerignore so the host node_modules, built for macOS, is copied over the image's own install. Huge context and a missing Linux native module after COPY . .
- Wrong: Rollup is broken. The Linux binary would be installed by npm ci inside the image.
- Wrong: The registry is slow. Context transfer is local, not the registry.
- Wrong: The base image lacks Node. npm ran inside the image.

**Fix.**

- **Right:** Add a .dockerignore excluding node_modules, .git and dist. Small context and the image keeps its own Linux install.
- Wrong: Run npm ci on the host before building. Copies host binaries again.
- Wrong: Install rollup Linux binary manually. Hides the context problem.
- Wrong: Use a bigger runner. Context and binary mismatch remain.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A Dockerfile with COPY . . and no .dockerignore. | The build context included everything in the folder. | Send the builder only what it needs. |

**In plain words.** When you build an image, Docker first packs up the folder and sends it to the builder. Without a list of things to skip, it sends everything, even huge folders you do not need. Then COPY puts that junk into your image.

**Step by step.**

1. A Dockerfile copies the whole folder
2. There is no .dockerignore
3. node_modules and .git are sent as context
4. The image grows by gigabytes
5. The team adds a .dockerignore and rebuilds

**Key terms.** Build context: The files sent to Docker for a build .dockerignore: A file listing paths to exclude from the context

**What you see.** docker build spends minutes on transferring context and the image is huge. Sometimes the build uses the developer's local node_modules for the wrong OS.

**Why it happens.** Without a .dockerignore, the whole folder is sent to the build, including node_modules, .git and build output. COPY . . then puts all of it in the image.

**How to confirm it.** The log shows a large transferring context size. The image layers include .git and node_modules.

**Going deeper (advanced).** Copying a host node_modules into a Linux image can bring native binaries for macOS, which crash at runtime. Secrets in .env files are another risk when the context includes them. BuildKit only sends files that are referenced, but COPY . . references everything.

**Fix now.** Add a .dockerignore that excludes node_modules, .git, dist and local env files.

**Fix for good.** Keep the build context small by design and check image size in CI.

**Trade-offs.** A strict .dockerignore can exclude a file the build needs. Fix that with explicit COPY of what is needed.

> **Say it in an interview.** The build context is everything the daemon can see. I keep it small with .dockerignore and copy only what the image needs.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20missing-dockerignore).

<a id="layer-cache-busted"></a>
### Every code change reinstalls all dependencies in Docker

*Pipeline console.* GitHub Actions, fails at Docker build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.699 ##[group]Run docker buildx build --cache-from type=gha .
  2 09:12:04.387 docker buildx build --cache-from type=gha .
  3 09:12:05.077 shell: /usr/bin/bash -e {0}
  4 09:12:05.528 ##[endgroup]
  5 09:12:06.433 #7 [2/5] COPY . .
  6 09:12:06.687 #8 [3/5] RUN npm ci
  7 09:12:07.369 #8 341.2 added 1412 packages in 5m 40s
  8 09:12:07.836 #9 [4/5] RUN npm run build
  9 09:12:08.749 docker build exceeded the 5 minute budget for this stage (6m 12s)
 10 09:12:09.431 only src/app.ts changed in this commit
 11 09:12:10.153 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** COPY . . comes before npm ci so any source change busts the install layer. The install ran fully although only app.ts changed.
- Wrong: The GHA cache is broken. The cache cannot help a layer whose input changed.
- Wrong: npm is slow today. It runs every time because of layer order.
- Wrong: The base image changed. Step 1 was cached.

**Fix.**

- **Right:** Copy package.json and the lockfile, run npm ci, then copy the source. The install layer is reused when only code changes.
- Wrong: Raise the stage budget. Every build stays slow.
- Wrong: Use a bigger runner. The same install still runs each time.
- Wrong: Skip the docker build on small changes. Ships without a new image.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| COPY . . placed before the dependency install. | Layer ordering ignored how often each input changes. | Put things that change rarely at the top of the Dockerfile. |

**In plain words.** Docker builds images in layers and reuses a layer if nothing it depends on changed. If you copy all your code before installing libraries, every code change forces a fresh install. Copy the library list first and the install can be reused.

**Step by step.**

1. The Dockerfile has COPY . . then RUN npm ci
2. A developer changes one line of code
3. Docker sees a changed layer at COPY
4. npm ci runs again from scratch
5. The team reorders the Dockerfile

**Key terms.** Layer cache: Reuse of image layers whose inputs did not change Cache mount: A BuildKit feature that keeps a folder between builds without putting it in the image

**What you see.** Each docker build takes six minutes even for a one-line change. The npm install layer never comes from cache.

**Why it happens.** The Dockerfile copies all source before installing dependencies. Any source change invalidates that layer and every layer after it, including the install.

**How to confirm it.** The build log shows the install step running instead of CACHED. Check the order of COPY and RUN.

**Going deeper (advanced).** In CI, layer cache also needs a cache backend such as registry cache or the GitHub Actions cache exporter, because runners start empty. RUN --mount=type=cache keeps the npm cache warm even when the layer must rebuild.

**Fix now.** Copy the package files first, install, then copy the rest of the source.

**Fix for good.** Order layers from least to most frequently changing. Use BuildKit cache mounts for package managers.

**Trade-offs.** More COPY lines add a little complexity. The speed gain is large.

> **Say it in an interview.** Layer order decides cache hits. Manifests first, install, then source.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20layer-cache-busted).

<a id="multistage-missing-files"></a>
### Multi-stage build: the final image is missing files

*Pipeline console.* GitHub Actions, fails at Scan.

<details><summary>Failing log</summary>

```text
  1 09:12:03.886 ##[group]Run docker run --rm -d -p 8080:8080 api:ci && curl -sf localhost:8080/health
  2 09:12:04.389 docker run --rm -d -p 8080:8080 api:ci && curl -sf localhost:8080/health
  3 09:12:04.993 shell: /usr/bin/bash -e {0}
  4 09:12:05.083 ##[endgroup]
  5 09:12:05.267 Error: ENOENT: no such file or directory, open '/app/templates/receipt.hbs'
  6 09:12:05.289     at Object.openSync (node:fs:573:18)
  7 09:12:05.580 Dockerfile final stage: COPY --from=build /src/dist ./dist
  8 09:12:06.275 + ls /app
  9 09:12:06.600 dist  node_modules  package.json
 10 09:12:07.337 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The final stage copies only dist and the app reads templates from outside it. ENOENT on /app/templates while only dist was copied.
- Wrong: The template file has a syntax error. The file does not exist in the image.
- Wrong: Port 8080 is blocked. The app crashed before listening.
- Wrong: The base image is wrong. Node started and ran the app.

**Fix.**

- **Right:** Copy templates from the build stage and keep the container smoke test. The file exists and future omissions fail in CI.
- Wrong: Use a single stage image with everything. Bigger image with build tools in prod.
- Wrong: Mount templates as a volume in prod. Adds a deploy dependency to fix a build bug.
- Wrong: Remove the smoke test. The crash moves to staging.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new feature that reads templates at runtime. | The final stage copy list did not match runtime needs and nothing ran the image before push. | Run the image you built before you ship it. |

**In plain words.** A multi-stage build uses one stage to build and a second, small stage to run. You copy only what you need into the second stage. If you forget a folder the app reads, the image looks fine but fails when it starts.

**Step by step.**

1. The app starts rendering email templates from templates folder
2. The final stage copies only dist
3. The image builds without errors
4. The container crashes reading a template
5. The team copies templates and adds a smoke test

**Key terms.** Multi-stage build: A Dockerfile with several FROM stages where later stages copy from earlier ones Smoke test: A quick check that the thing starts and answers

**What you see.** The image builds but the container fails at start with 'Cannot find module' or 'no such file or directory' for templates.

**Why it happens.** The final stage copies only the dist folder from the build stage. The app also needs runtime files such as templates or migrations that live outside dist.

**How to confirm it.** Compare the file list of the final image with what the app reads at runtime.

**Going deeper (advanced).** docker run --rm image node -e with a require check, or a container structure test, catches missing files in seconds. Dive and similar tools show layer contents. Keep runtime assets inside the build output folder where possible so one copy covers them.

**Fix now.** Copy the missing folders from the build stage.

**Fix for good.** Add a container smoke test in CI that starts the image and hits a health endpoint.

**Trade-offs.** Copying too much defeats slim images. Copy only runtime needs.

> **Say it in an interview.** Multi-stage builds keep images slim but can drop runtime files. I smoke test the final image in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20multistage-missing-files).

<a id="root-user-policy"></a>
### Pod rejected: container runs as root

*Pipeline console.* GitLab CI, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.669 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.874 Preparing the "docker" executor
  3 09:12:04.195 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.625 Executing "step_script" stage of the job script
  5 09:12:05.458 $ kubectl apply -f k8s/ -n payments
  6 09:12:06.001 deployment.apps/payments configured
  7 09:12:06.254 Error from server (Forbidden): pods "payments-5d8f7c" is forbidden: violates PodSecurity "restricted:latest": runAsNonRoot != true (pod or container "payments" must set securityContext.runAsNonRoot=true)
  8 09:12:06.424 docker inspect payments:ci --format '{{.Config.User}}' -> ""
  9 09:12:06.815 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The image runs as root and the namespace enforces restricted pod security. The error names runAsNonRoot and the image has no user.
- Wrong: The deployer lacks RBAC rights. The deployment was configured. Pods were rejected by policy.
- Wrong: The image is missing. Admission ran before any image pull.
- Wrong: The namespace does not exist. The deployment applied in it.

**Fix.**

- **Right:** Add USER 10001 in the Dockerfile and set runAsNonRoot in the pod securityContext. Pods meet the policy.
- Wrong: Label the namespace privileged. Removes protection for everything there.
- Wrong: Set runAsUser 0 explicitly. Still root, still rejected.
- Wrong: Deploy to another namespace without policy. Moves the risk elsewhere.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Moving a service to a namespace with restricted policy. | The image had no USER line, so it defaulted to root. | Least privilege starts in the Dockerfile. |

**In plain words.** Inside a container, programs run as root unless you say otherwise. Root has too much power if something goes wrong. Many clusters refuse root containers, so the deploy is rejected until the image uses a normal user.

**Step by step.**

1. A namespace switches to restricted pod security
2. The image has no USER instruction
3. The deploy creates pods
4. Admission rejects them as running as root
5. The team adds USER 10001 and rebuilds

**Key terms.** Pod Security Standards: Built-in Kubernetes policy levels: privileged, baseline and restricted runAsNonRoot: A setting that refuses to start containers running as user 0

**What you see.** The deploy fails with a policy violation that the container must run as non-root.

**Why it happens.** The cluster enforces the restricted Pod Security standard or a similar policy. The image has no USER line, so it runs as root by default.

**How to confirm it.** The admission error names runAsNonRoot. docker inspect shows no user set.

**Going deeper (advanced).** Use a numeric UID in USER so Kubernetes can verify it is not 0. Distroless images provide a nonroot variant. Read-only root file systems and dropped capabilities belong to the same hardening set. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Add a non-root USER in the Dockerfile and set runAsNonRoot in the pod spec.

**Fix for good.** Base images that default to a non-root user and a CI check that fails images running as root.

**Trade-offs.** Non-root containers cannot bind low ports or write to root-owned folders. Use high ports and fix file ownership.

> **Say it in an interview.** Containers should not run as root. I set USER in the image and runAsNonRoot in the spec, and check it in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20root-user-policy).

<a id="exec-format-error"></a>
### exec format error: image built for the wrong CPU architecture

*Pipeline console.* Jenkins, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.247 [Pipeline] stage
  2 09:12:04.074 [Pipeline] { (Deploy staging)
  3 09:12:04.638 [Pipeline] sh
  4 09:12:05.425 + kubectl rollout status deploy/report -n staging
  5 09:12:06.272 Waiting for deployment "report" rollout to finish: 0 of 2 updated replicas are available...
  6 09:12:07.117 report-6c9d8 0/1 CrashLoopBackOff
  7 09:12:07.995 kubectl logs report-6c9d8: exec /usr/local/bin/report: exec format error
  8 09:12:08.186 image architecture: arm64   node architecture: amd64
  9 09:12:08.530 image pushed by: laptop of j.doe (not CI)
 10 09:12:08.837 [Pipeline] }
 11 09:12:09.530 ERROR: script returned exit code 1
 12 09:12:09.575 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The image was built for arm64 and the nodes are amd64. exec format error with mismatched architectures.
- Wrong: The binary is not executable. That gives permission denied.
- Wrong: The app has a config error. The binary never started.
- Wrong: The node is out of memory. OOM gives exit code 137, not exec format.

**Fix.**

- **Right:** Build the image in CI for linux/amd64 or multi-arch and redeploy. Binaries match the nodes.
- Wrong: Add arm64 nodes for this service. Works but hides the hand-built image process.
- Wrong: chmod +x the binary. Permissions are not the issue.
- Wrong: Restart the pods. The same image fails again.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A hand-built image pushed from an arm64 laptop. | Images were built outside CI with no platform set. | Build images where they will be consistent, not on laptops. |

**In plain words.** Computers have different processor families, mainly amd64 and arm64. A program built for one cannot run on the other. If you build an image on a new Mac and run it on an older style server, it fails right away.

**Step by step.**

1. A developer builds an image on an M-series Mac
2. They push it to the registry to test quickly
3. The cluster runs on amd64 nodes
4. The container cannot start its binary
5. CI rebuilds for linux/amd64

**Key terms.** CPU architecture: The instruction set a processor runs, such as amd64 or arm64 Multi-arch image: One image tag with variants for several architectures

**What you see.** Pods crash immediately with exec format error. The image was built on an Apple Silicon laptop and pushed by hand.

**Why it happens.** The image contains arm64 binaries. The cluster nodes are amd64. The kernel cannot run binaries for another architecture.

**How to confirm it.** docker manifest inspect or image inspect shows architecture arm64. Nodes report amd64.

**Going deeper (advanced).** docker buildx build --platform linux/amd64,linux/arm64 produces a manifest list. QEMU emulation works but is slow for compile-heavy builds. Admission policies can require images to come from CI by checking signatures or provenance.

**Fix now.** Build for linux/amd64, or multi-arch, in CI and redeploy.

**Fix for good.** Only CI pushes images. Build multi-arch images with buildx when you run mixed node types.

**Trade-offs.** Multi-arch builds take longer, especially with emulation. Native runners for each arch are faster.

> **Say it in an interview.** exec format error means the binary is for the wrong CPU. Usually an image someone built on an arm64 laptop and pushed by hand.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20exec-format-error).

<a id="latest-tag-moved"></a>
### FROM node:latest moved and the build broke

*Pipeline console.* GitHub Actions, fails at Docker build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.556 ##[group]Run docker build -t api:ci .
  2 09:12:04.408 docker build -t api:ci .
  3 09:12:04.753 shell: /usr/bin/bash -e {0}
  4 09:12:05.378 ##[endgroup]
  5 09:12:05.749 #2 [internal] load metadata for docker.io/library/node:latest
  6 09:12:06.222 node:latest resolved to sha256:7b3e... (node 24.0.0, last green build used node 22.12.0)
  7 09:12:06.868 #8 [4/6] RUN npm ci
  8 09:12:06.919 #8 12.4 npm ERR! gyp ERR! stack Error: `make` failed with exit code: 2 (better-sqlite3 does not support Node 24 ABI)
  9 09:12:07.095 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** node:latest moved to a new major and a native module does not support it yet. The base resolved to Node 24 while the last green build used 22.
- Wrong: The lockfile changed. The commit did not change dependencies.
- Wrong: make is missing. make ran and failed compiling for the new ABI.
- Wrong: Docker Hub is down. The base was pulled successfully.

**Fix.**

- **Right:** Pin FROM node:22-bookworm-slim with a digest and update via a bot. Builds are reproducible and upgrades are reviewed.
- Wrong: Upgrade better-sqlite3 blindly. There may be no compatible release yet.
- Wrong: Retry the build. latest still points to 24.
- Wrong: Clear the Docker cache. Pulls the same new base.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new major release of the base image. | The Dockerfile used a floating base tag that moved majors. | Every input to a build should be pinned. |

**In plain words.** The latest tag means whatever is newest today. When a new big version comes out, your next build quietly uses it. If that version changed something your code relies on, the build breaks without you changing anything.

**Step by step.**

1. The Dockerfile starts with FROM node:latest
2. Node releases a new major version
3. latest now points to it
4. The next build uses the new base
5. A native module fails to compile

**Key terms.** Base image: The image your Dockerfile starts from Digest pin: Referencing an image by its sha256 so it can never change

**What you see.** Builds fail overnight with a syntax or dependency error inside the image. No commits changed the Dockerfile.

**Why it happens.** FROM node:latest follows whatever version is newest. A new major release came out with breaking changes, so the same Dockerfile now builds on a different base.

**How to confirm it.** The base image digest changed between the last green and first red build.

**Going deeper (advanced).** Renovate and Dependabot update FROM lines with digests. Distro releases also move, for example bookworm to trixie, which changes system libraries. Rebuild regularly so security fixes arrive through reviewed updates.

**Fix now.** Pin the base to the previous major version.

**Fix for good.** Pin base images to a version and digest and update them through a bot.

**Trade-offs.** Pinned bases need deliberate updates, including security patches.

> **Say it in an interview.** latest is a moving target. I pin base images by version and digest and let a bot propose updates.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20latest-tag-moved).

<a id="apt-unpinned"></a>
### apt-get install fails: package version not found

*Pipeline console.* GitLab CI, fails at Docker build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.262 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.811 Preparing the "docker" executor
  3 09:12:04.535 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.900 Executing "step_script" stage of the job script
  5 09:12:05.481 $ docker build -t worker:ci .
  6 09:12:05.707 #6 [3/7] RUN apt-get update   CACHED
  7 09:12:05.772 #7 [4/7] RUN apt-get install -y curl=7.88.1-10+deb12u5
  8 09:12:06.271 #7 1.92 E: Failed to fetch http://deb.debian.org/debian/pool/main/c/curl/curl_7.88.1-10+deb12u5_amd64.deb  404  Not Found
  9 09:12:06.803 #7 1.93 E: Unable to fetch some archives, maybe run apt-get update or try with --fix-missing?
 10 09:12:07.626 ERROR: Job failed: exit code 100
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** apt-get update is a stale cached layer and the pinned curl version was removed from the mirror. update is CACHED and the exact .deb returns 404.
- Wrong: The network is down. The mirror answered 404.
- Wrong: curl does not exist in Debian. The package exists with a newer version.
- Wrong: The base image is corrupted. Earlier steps ran fine.

**Fix.**

- **Right:** Put apt-get update and install in one RUN and pin to the release or use a snapshot mirror. The index is fresh and the version exists.
- Wrong: Add --fix-missing. The file is still gone.
- Wrong: Disable the Docker cache forever. Slow builds and still a missing exact version.
- Wrong: Copy a .deb from a laptop. Unverified binaries in the image.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The distro mirror dropped the pinned version after an update. | A stale cached package index combined with an exact pin. | Pin in a way that stays downloadable. |

**In plain words.** apt is how Debian and Ubuntu install system software. It needs a fresh list of what is available. If the list is old, or you ask for a version the server no longer has, the install fails.

**Step by step.**

1. RUN apt-get update sits in its own layer
2. The layer stays cached for weeks
3. The mirror replaces curl with a patched version
4. RUN apt-get install curl=old-version asks for the gone version
5. The build fails with 404

**Key terms.** apt: The Debian and Ubuntu package manager Package index: The list of available packages and versions

**What you see.** docker build fails at apt-get install with 'Version not found' or a 404 for a .deb. It worked last month.

**Why it happens.** The Dockerfile pins an apt package version that the mirror no longer serves after a point release. Or apt-get update ran in a cached layer and the package index is stale.

**How to confirm it.** The apt error names the package and version. Check whether update and install are in the same RUN.

**Going deeper (advanced).** Debian snapshot archives keep every historical version at a fixed date URL. Hadolint warns about separate update and install and about unpinned packages. Clean the apt lists in the same RUN to keep images small.

**Fix now.** Combine update and install in one RUN and pin to a version that exists or the distro release.

**Fix for good.** Rebuild base images regularly, use snapshot mirrors when you need exact package versions, and keep update and install together.

**Trade-offs.** Exact apt pins break when mirrors drop versions. Unpinned installs drift. Snapshot mirrors give both stability and availability.

> **Say it in an interview.** apt update and install belong in the same layer. For exact versions I use a snapshot mirror.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20apt-unpinned).

<a id="secret-in-layer"></a>
### A secret baked into an image layer

*Pipeline console.* GitHub Actions, fails at Scan.

<details><summary>Failing log</summary>

```text
  1 09:12:03.499 ##[group]Run trivy image --scanners secret api:ci
  2 09:12:03.767 trivy image --scanners secret api:ci
  3 09:12:04.341 shell: /usr/bin/bash -e {0}
  4 09:12:04.617 ##[endgroup]
  5 09:12:04.683 layer sha256:3a91... created by: COPY .npmrc /root/.npmrc
  6 09:12:05.390 layer sha256:b7c2... created by: RUN rm /root/.npmrc
  7 09:12:05.668 CRITICAL: npm access token found in /root/.npmrc (layer sha256:3a91...)
  8 09:12:06.556 1 secret found, failing because --exit-code 1
  9 09:12:06.983 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The token was copied into an earlier layer and deleting it later does not remove it. The secret is in the COPY layer even though a later layer removes the file.
- Wrong: Trivy is giving a false positive. The layer really contains .npmrc with a token.
- Wrong: The token is expired so it does not matter. It may still be valid and anyone can read it.
- Wrong: The final stage is fine. This is a single-stage image.

**Fix.**

- **Right:** Revoke the token and use a BuildKit secret mount for npm ci. The secret is never stored in a layer.
- Wrong: Squash the image. Old pushed layers already leaked, and squashing is easy to forget.
- Wrong: Pass the token as a build arg. Build args are stored in image history.
- Wrong: Ignore secrets in the scan. The leaked token stays in the image.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Copying .npmrc to install private packages. | A secret was written into an image layer. | Images are layered history. Anything written stays. |

**In plain words.** An image is a stack of layers, like transparent sheets. Deleting a file in a higher sheet only hides it. The lower sheet still has it, and anyone with the image can peel back the layers and read your secret.

**Step by step.**

1. The Dockerfile copies .npmrc with a token
2. npm ci installs private packages
3. A later RUN deletes .npmrc
4. The token stays in the earlier layer
5. A scanner finds it in the pushed image

**Key terms.** Image layer: One immutable slice of a container image Secret mount: A BuildKit feature that exposes a secret to one RUN without storing it

**What you see.** An image scanner finds a private npm token in an image layer. The Dockerfile deletes .npmrc after install.

**Why it happens.** Each RUN creates a layer. Copying .npmrc in one step and deleting it in a later step leaves the file in the earlier layer. Anyone who pulls the image can extract it.

**How to confirm it.** Scan image layers for secrets. docker history shows the COPY of .npmrc.

**Going deeper (advanced).** RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci keeps the token out of the image. Build args are also visible in history, so never pass secrets as ARG. Multi-stage builds help only if the secret never reaches the final stage.

**Fix now.** Revoke the token, rebuild without it and delete the old image tags.

**Fix for good.** Use BuildKit secret mounts so secrets are available during a RUN and never written to a layer.

**Trade-offs.** Secret mounts need BuildKit and small Dockerfile changes. They are the only safe way.

> **Say it in an interview.** Deleting a file in a later layer does not remove it from the image. I use build secret mounts.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20secret-in-layer).

<a id="entrypoint-cmd-confusion"></a>
### ENTRYPOINT and CMD combine into a broken command

*Pipeline console.* GitHub Actions, fails at Scan.

<details><summary>Failing log</summary>

```text
  1 09:12:03.223 ##[group]Run docker run --rm api:ci
  2 09:12:03.896 docker run --rm api:ci
  3 09:12:04.216 shell: /usr/bin/bash -e {0}
  4 09:12:04.678 ##[endgroup]
  5 09:12:05.510 node:internal/modules/cjs/loader:1228
  6 09:12:05.831   throw err;
  7 09:12:06.251 Error: Cannot find module '/app/node'
  8 09:12:06.685 docker inspect: Entrypoint=["node"] Cmd=["node","server.js"]
  9 09:12:06.832 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** ENTRYPOINT is node and CMD also starts with node, so the container runs node node server.js. Inspect shows both and node tries to load a module named node.
- Wrong: server.js is missing. Node failed on a module called node first.
- Wrong: The base image lacks Node. Node ran and printed its loader error.
- Wrong: The working directory is wrong. The path shows /app, which is correct.

**Fix.**

- **Right:** Set ENTRYPOINT node with CMD server.js, or use only CMD node server.js. The container runs the right command.
- Wrong: Add a file called node to the image. Nonsense workaround.
- Wrong: Override the command in Kubernetes. Every consumer needs the override.
- Wrong: Use a shell form ENTRYPOINT. Breaks signal handling and still duplicates.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Changing the base image which set its own ENTRYPOINT. | The Dockerfile did not account for how ENTRYPOINT and CMD combine. | Know exactly what command your container runs. |

**In plain words.** A Dockerfile can say what program to run in two places. ENTRYPOINT is the program, CMD is its default arguments. If you put the program in both, it ends up being run with itself as an argument.

**Step by step.**

1. The Dockerfile sets ENTRYPOINT node
2. It also sets CMD node server.js
3. The container runs node node server.js
4. Node tries to load a file called node
5. The container exits with an error

**Key terms.** ENTRYPOINT: The executable a container always runs CMD: Default arguments, or the command if no ENTRYPOINT

**What you see.** The container exits at once with an error like unknown command node node server.js.

**Why it happens.** When both ENTRYPOINT and CMD are set, CMD becomes arguments to ENTRYPOINT. Setting ENTRYPOINT node and CMD node server.js runs node node server.js.

**How to confirm it.** docker inspect shows the combined Entrypoint and Cmd. The process arguments are duplicated.

**Going deeper (advanced).** Exec form with JSON arrays avoids a shell wrapper and passes signals correctly. Kubernetes command overrides ENTRYPOINT and args overrides CMD, which surprises people reading manifests. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Use ENTRYPOINT for the executable and CMD for default arguments, or only CMD.

**Fix for good.** Smoke test every image in CI by running it and checking that the expected process starts.

**Trade-offs.** ENTRYPOINT makes the image behave like a binary. CMD alone is easier to override.

> **Say it in an interview.** CMD is appended to ENTRYPOINT. I keep the executable in one and arguments in the other, and run the image in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20entrypoint-cmd-confusion).

<a id="pid1-signals"></a>
### Container ignores SIGTERM and gets killed after 30 seconds

*Pipeline console.* GitLab CI, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.244 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.864 Preparing the "docker" executor
  3 09:12:04.431 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.493 Executing "step_script" stage of the job script
  5 09:12:04.543 $ rollout-check --during-deploy
  6 09:12:05.047 pod api-7c9d terminating: grace period 30s
  7 09:12:05.515 pod api-7c9d: still running after SIGTERM, killed at 30s (exit 137)
  8 09:12:05.822 smoke during rollout: 42 of 600 requests failed with connection reset
  9 09:12:06.311 ps in container: PID 1 /bin/sh -c npm start, PID 7 npm, PID 19 node server.js
 10 09:12:06.421 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The app runs under sh as PID 1 and never receives SIGTERM, so it is killed with requests in flight. PID 1 is sh and pods are killed at the grace period.
- Wrong: The readiness probe is too slow. The failures are at termination, not startup.
- Wrong: The grace period is too short. The app never started shutting down at all.
- Wrong: The load balancer is broken. Resets happen when pods are killed.

**Fix.**

- **Right:** Use exec form CMD node server.js or tini, handle SIGTERM and add a short preStop sleep. The app drains connections and exits cleanly.
- Wrong: Raise the grace period to 120 seconds. Still killed, just later.
- Wrong: Set the restart policy to Always. It already is and does not affect shutdown.
- Wrong: Deploy only at night. Fewer users see the errors, they still happen.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every rolling update. | The app was not PID 1 and did not receive termination signals. | Graceful shutdown starts with receiving the signal. |

**In plain words.** When Kubernetes wants a container to stop, it politely sends a stop signal, then waits, then forces it. If your app is wrapped by a shell that does not pass the signal on, the app never hears the polite request and gets forced off mid-request.

**Step by step.**

1. The Dockerfile uses CMD npm start in shell form
2. sh becomes PID 1 and npm and node are children
3. Kubernetes sends SIGTERM during a rollout
4. The app never receives it and keeps serving
5. After 30 seconds it is killed with requests in flight

**Key terms.** PID 1: The first process in a container, which receives signals SIGTERM: The polite stop signal sent before a forced kill

**What you see.** Every deploy causes some failed requests. Pods take exactly 30 seconds to stop and are then killed.

**Why it happens.** The app runs under a shell as PID 1, through the shell form of CMD. The shell does not forward SIGTERM to the app, so it never shuts down gracefully and is killed at the grace period.

**How to confirm it.** Terminating pods take the full grace period. ps inside the container shows sh as PID 1.

**Going deeper (advanced).** npm also does not forward signals reliably, so run node directly. tini or docker run --init forwards signals and reaps zombies. Pair it with a preStop sleep so the load balancer removes the pod before the app stops accepting connections.

**Fix now.** Use exec form CMD so the app is PID 1, or add a minimal init.

**Fix for good.** Handle SIGTERM in the app, drain connections and add a preStop delay so endpoints update first.

**Trade-offs.** An init process adds a tiny binary. It also reaps zombie processes.

> **Say it in an interview.** If pods always take exactly the grace period to stop, the app is not getting SIGTERM. Shell-form CMD is the usual reason. I switch to exec form or tini and make the app drain connections.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pid1-signals).

<a id="scan-blocks-critical-cve"></a>
### Image scan blocks the release on a critical CVE

*Pipeline console.* GitHub Actions, fails at Scan.

<details><summary>Failing log</summary>

```text
  1 09:12:03.759 ##[group]Run trivy image --severity CRITICAL --exit-code 1 api:ci
  2 09:12:04.000 trivy image --severity CRITICAL --exit-code 1 api:ci
  3 09:12:04.560 shell: /usr/bin/bash -e {0}
  4 09:12:04.919 ##[endgroup]
  5 09:12:05.611 api:ci (debian 12.7)
  6 09:12:06.242 Total: 1 (CRITICAL: 1)
  7 09:12:06.932 │ libssl3 │ CVE-2026-0001 │ CRITICAL │ 3.0.14-1~deb12u2 │ 3.0.15-1~deb12u1 │ openssl: remote code execution in ...
  8 09:12:07.248 base: node:22-bookworm-slim@sha256:11ab... built 2025-11-03
  9 09:12:08.110 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The two-month-old base image has a critical libssl CVE with a fixed version available. The report shows installed and fixed versions and an old base.
- Wrong: The app code has a vulnerability. The finding is in a system library.
- Wrong: Trivy database is outdated. It found a recent CVE, so it is current.
- Wrong: The scanner is too strict. A critical with a fix is exactly what it should block.

**Fix.**

- **Right:** Rebuild on the current patched base and schedule regular base rebuilds. The CVE is gone and future ones are patched faster.
- Wrong: Add the CVE to the ignore list with no expiry. A fixable critical stays forever.
- Wrong: Remove the scan step. Every future vulnerability ships.
- Wrong: Lower the gate to HIGH only. The critical still ships.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new critical CVE published for a base image library. | The base image was stale and not rebuilt automatically. | Patching is easiest when rebuilding is routine. |

**In plain words.** Security scanners check images for known holes. Many pipelines stop if they find a critical one. Often the fix is already available in a newer base image, and you only need to rebuild on it.

**Step by step.**

1. A critical CVE is published in OpenSSL
2. The base image used by the app is two months old
3. The scan gate finds it and fails
4. A patched base exists upstream
5. The team rebuilds and the scan passes

**Key terms.** CVE: A public identifier for a known vulnerability Scan gate: A pipeline step that fails on findings above a severity

**What you see.** The pipeline fails at scan with one critical vulnerability in the base image. The fix needs to ship today.

**Why it happens.** The scan gate fails on critical findings. The base image has a critical CVE in a system library that has a fixed version upstream. The base was not rebuilt recently.

**How to confirm it.** The scan report names the package, installed version and fixed version.

**Going deeper (advanced).** Ignore files should list a CVE, a reason and an expiry date. Distinguish fixable from unfixable findings and gate mainly on fixable ones. VEX statements can mark findings that do not affect you. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Rebuild on the patched base image tag.

**Fix for good.** Rebuild images on a schedule and on base updates. Keep a documented, time-limited exception process for findings with no fix or no exposure.

**Trade-offs.** Strict gates can block urgent fixes. A reviewed exception with expiry is better than turning the gate off.

> **Say it in an interview.** When a scan blocks on a CVE with a fix available, I rebuild on the patched base. Exceptions are time-limited and reviewed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20scan-blocks-critical-cve).

<a id="image-tag-mutation"></a>
### Someone re-pushed the same tag with different code

*Delivery metrics.* Failure: A tag is overwritten, so pods run different code under one name. Fix: Deploy by immutable digest and make tags immutable.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rebuild pushed with an existing tag. | Deploys referenced mutable tags and the registry allowed overwrites. | If a name can point to different content, it is not a version. |

**In plain words.** An image tag like v1.2 is a sticky note on an image. You can peel it off and stick it on a different image. If you deploy by sticky note, you do not really know which image you will get. A digest is a fingerprint of the image itself and can never point to anything else.

**Step by step.**

1. CI builds an image and tags it v1.2.
2. Staging tests v1.2 and it passes.
3. A developer rebuilds with a small change and pushes v1.2 again.
4. New prod pods pull the new image, old pods keep the old one.
5. Users see inconsistent behaviour across pods.
6. Rolling back to v1.1 works but v1.2 can never be reproduced.
7. The team switches to digests and immutable tags.

**Key terms.** Tag: A human-readable label on an image that can be moved. Digest: A sha256 hash that identifies exact image content. Immutable tag: A registry setting that blocks overwriting a tag.

**What you see.** Two pods with the same image tag behave differently. A rollback to the previous tag does not bring back the old behaviour. Staging tested one image and prod runs another.

**Why it happens.** A tag is a label that can be moved to a different image. If someone pushes a new build with an existing tag, nodes that pull later get the new image and nodes with a cached copy keep the old one. Rollback by tag is meaningless because the tag no longer points at the old bits.

**How to confirm it.** Compare image digests across pods of the same deployment. Check registry history for the tag. A difference in digest with the same tag confirms it.

**Going deeper (advanced).** Kubernetes pull policy interacts with this. IfNotPresent keeps a cached old image under the same tag, Always pulls the new one, so a fleet can run a mix. Admission policies can require digests. GitOps tools can resolve tags to digests and commit the digest. Signing also binds to the digest, which is one more reason to use it.

**Fix now.** Find the digest of the last good image and deploy it by digest.

**Fix for good.** Reference images by digest in manifests. Turn on immutable tags in the registry. Use unique tags per build, such as the commit SHA. Never reuse tags like latest for deploys.

**Trade-offs.** Digests are unreadable for humans. Keep a readable tag for people and the digest for machines, and record both.

> **Say it in an interview.** A tag is a pointer, a digest is the content. I deploy by digest, make tags immutable and use one tag per build so what we test is what we run.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20image-tag-mutation).

<a id="registry-outage"></a>
### The container registry is down and nothing can deploy

*Delivery metrics.* Failure: The external registry is unreachable. Fix: Pull through a regional mirror you run.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An outage at the registry provider. | A single registry with no mirror sat in the path of every build and every pod start. | List what a deploy needs to work. Every item is a dependency you must plan for. |

**In plain words.** A container registry is the warehouse where finished images are stored. Builds put images there, and servers fetch them before they run. If the warehouse closes, nothing can be put in or taken out. Keeping a second warehouse close by keeps work moving.

**Step by step.**

1. All pipelines push to and pull from one external registry.
2. The registry has an outage.
3. Builds fail when they pull base images.
4. Deploys fail when new pods try to pull.
5. An urgent fix waits with nowhere to go.
6. The team adds a regional mirror and a pull-through cache.

**Key terms.** Container registry: A server that stores and serves container images. Pull-through cache: A registry that fetches from upstream and keeps a copy. ImagePullBackOff: A Kubernetes state where a pod keeps failing to pull its image.

**What you see.** Every pipeline fails at push or pull. New pods are stuck in ImagePullBackOff. An urgent fix is ready but cannot ship.

**Why it happens.** If the registry is the only place images live, its outage stops builds, deploys and scale-out at the same time. Many teams depend on a public registry for base images too, so even builds of internal code fail.

**How to confirm it.** Pull and push errors across all pipelines. Provider status page. Pod events showing pull failures on new nodes.

**Going deeper (advanced).** Registry replication across regions helps with regional outages but not with an account or provider outage. Some teams keep a secondary registry with a different provider for the most critical images. Node images with pre-pulled images make autoscaling independent of the registry. Containerd and similar runtimes support mirror configuration so clusters fall back automatically.

**Fix now.** Switch pipelines and clusters to a mirror if you have one. Build from cached base images. Avoid draining nodes that already hold the images you need.

**Fix for good.** Mirror base images and your own images to a registry in each region you run in. Use pull-through caches. Pre-pull critical images onto node images. Test a registry outage in a game day.

**Trade-offs.** Mirrors cost storage and need syncing. They can serve stale images if the sync stops, so monitor the sync.

> **Say it in an interview.** The registry is a tier-0 dependency of delivery and of scale-out. I mirror per region, pull through a cache and test the outage.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20registry-outage).

<a id="registry-rate-limit"></a>
### Public registry rate limits throttle CI

*Delivery metrics.* Failure: Anonymous pulls from a public registry hit the rate limit. Fix: Authenticate and pull through your own cache.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Busy CI hours exceed the anonymous pull allowance. | CI depended on anonymous pulls from a rate-limited public service. | Free external services come with limits. Find them before they find you. |

**In plain words.** Public image stores allow only so many downloads per hour from one address without an account. Your CI machines often share one address, so together they hit the limit fast. After that, downloads fail until the limit resets.

**Step by step.**

1. Many CI jobs pull the same public base image.
2. All runners share one outbound IP address.
3. The registry counts all pulls against that address.
4. The limit is reached in the busiest hour.
5. Builds fail with '429 Too Many Requests' errors.
6. Reruns make it worse, and the team adds a pull-through cache.

**Key terms.** Rate limit: A cap on how many requests a client can make in a time window. HTTP 429: The status code for too many requests. NAT: Network address translation, which makes many machines share one public address.

**What you see.** Builds fail at random with 'too many requests' while pulling base images. It is worse at busy times. All runners share one outbound address.

**Why it happens.** Public registries limit anonymous pulls per address. CI runners behind one NAT share one address, so the team uses the whole allowance quickly. Each failed pull fails a job, and reruns use even more of the allowance.

**How to confirm it.** HTTP 429 errors in pull logs. Failures that cluster at busy hours. Registry headers that show remaining allowance.

**Going deeper (advanced).** The fix also removes a hidden variability: base images pulled by tag can change between jobs. Pulling by digest through a cache makes builds both faster and more reproducible. For Kubernetes nodes, the same limits apply to image pulls during scale-out, which can turn a CI annoyance into a production capacity problem.

**Fix now.** Authenticate pulls with an account that has a higher limit. Cache base images on runners.

**Fix for good.** Pull public images through your own caching registry. Mirror the base images you use. Pin base images by digest so cache hits are reliable.

**Trade-offs.** A cache adds a component to run. It also gives you a place to scan and approve images, which is a bonus.

> **Say it in an interview.** Shared NAT plus anonymous pulls means you share one small allowance. I authenticate and pull through a cache so public limits do not decide my deploy speed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20registry-rate-limit).

<a id="image-bloat"></a>
### Bloated images slow every build and every pod start

*Delivery metrics.* Failure: Images carry compilers, caches and test data. Fix: Multi-stage builds and slim base images.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Features and tools added to the image over time. | No size budget and a single-stage build that ships build tools to production. | Ship only what runs. Everything else is cost and attack surface. |

**In plain words.** An image should hold only what your app needs to run. Often it also holds the tools used to build it, test files and caches. That makes it many times bigger. Bigger images take longer to upload and download, so builds and deploys are slower.

**Step by step.**

1. The Dockerfile installs build tools and compiles the app.
2. Everything stays in the final image.
3. Image size grows past several gigabytes.
4. CI spends minutes pushing layers.
5. New nodes spend minutes pulling before pods start.
6. The team moves to a multi-stage build with a slim base.

**Key terms.** Layer: One step of an image build, stored and transferred separately. Multi-stage build: A build that uses one stage to compile and copies only the result into a small final stage. dockerignore: A file that keeps local files out of the build context.

**What you see.** Images are several gigabytes. Push and pull take minutes. Deploys and autoscaling are slow and the registry bill keeps growing.

**Why it happens.** A single-stage build keeps the compiler, package caches, test files and build tools in the final image. Every layer must be pushed by CI and pulled by every node. Pipeline time and pod start time grow with image size.

**How to confirm it.** Image size by layer with registry or image tooling. Time spent in push and pull steps. Pod start time on fresh nodes.

**Going deeper (advanced).** Layer ordering matters for caching. Copy the dependency manifest and install dependencies before copying source code, so code changes do not invalidate the dependency layer. Lazy-loading image formats and image streaming can start containers before the full image arrives. Smaller images also have fewer packages to scan and patch.

**Fix now.** Clean package caches in the same layer that creates them. Add a dockerignore file.

**Fix for good.** Use multi-stage builds so only runtime files reach the final image. Use slim or distroless bases. Order layers so dependencies cache well. Set a size budget checked in CI.

**Trade-offs.** Very minimal images have no shell for debugging. Use ephemeral debug containers instead of shipping tools in every image.

> **Say it in an interview.** Image size is paid on every push and every pull. I use multi-stage builds, slim bases and a size budget, and debug with ephemeral containers.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20image-bloat).

<a id="rebuild-per-environment"></a>
### Prod runs a different build from the one staging tested

*Delivery metrics.* Failure: Each environment rebuilds the app from source. Fix: Build once and promote the same artifact.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A dependency or base image changes between the staging and prod builds. | The pipeline rebuilt per environment, so tests validated a different artifact. | Test the thing you ship, not a copy of it. |

**In plain words.** Imagine baking a cake, having a friend taste it, and then baking a new one for the party. The new cake might come out different. Building software again for production is the same. The safe way is to ship the very same build that was tested.

**Step by step.**

1. The pipeline builds the app for staging and runs tests.
2. Tests pass and the team approves the release.
3. The prod job builds the app again from the same commit.
4. A dependency has a new version since the staging build.
5. The prod build behaves differently and fails.
6. The team switches to promoting one artifact by digest.

**Key terms.** Promotion: Moving the same artifact from one environment to the next. Artifact: The built output of the pipeline, such as an image or package. Configuration injection: Supplying environment-specific settings at deploy time.

**What you see.** Staging passed. The prod deploy of the same commit fails. The difference turns out to be a dependency version resolved at build time.

**Why it happens.** If the pipeline builds again for each environment, the prod artifact is not the one you tested. Floating dependencies, a new base image or a different build flag make the two builds differ. Testing in staging then proves nothing about prod.

**How to confirm it.** Compare artifact digests between staging and prod for the same commit. If they differ, you rebuild per environment.

**Going deeper (advanced).** The twelve-factor app pattern of config in the environment makes promotion natural. Compiled-in feature flags or environment names break promotion. Record provenance at each promotion so audits can trace a prod digest back to its tests. Promotion can also be a registry operation, copying a digest to a prod repository with tighter access.

**Fix now.** Deploy the exact staging artifact to prod by digest.

**Fix for good.** Build once per commit. Promote the same artifact through environments by changing only configuration. Record the digest at each stage.

**Trade-offs.** Promotion needs environment-specific config to live outside the artifact. That is good design anyway, but it can take refactoring.

> **Say it in an interview.** Build once, promote many. The artifact that passed staging is the one that goes to prod, identified by digest, with config injected per environment.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20rebuild-per-environment).

<a id="registry-cleanup-in-use"></a>
### A cleanup job deletes images that are still running

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A retention policy run. | Cleanup rules based on age alone, with no link to what is running. | Delete based on use, not on age. |

**In plain words.** Registries fill up, so teams set rules to delete old images. But old does not mean unused. A quiet service might still run an image from last year. If the rule deletes it, the next time that service needs a new copy, there is nothing to download.

**Step by step.**

1. Storage costs grow and the team adds a retention rule.
2. The rule keeps only images from the last thirty days.
3. A stable service has not deployed for two months.
4. The rule deletes its running image.
5. A node fails and the pod moves to a new node.
6. The new node cannot pull the image and the pod fails to start.

**Key terms.** Retention policy: Rules for how long to keep data. Manifest unknown: The error a registry returns for a missing image. Dry run: Running a change in report-only mode to see what it would do.

**What you see.** Pods on new nodes fail to start with 'manifest unknown'. Existing pods are fine. A retention policy ran the night before.

**Why it happens.** Retention rules often delete images older than some number of days or keep only the last few tags. A stable service that has not deployed in a while is still running an old image. When it scales or reschedules, the image is gone.

**How to confirm it.** Pull errors that say the manifest is not found. Registry audit logs showing deletions. Running image digests that no longer exist in the registry.

**Going deeper (advanced).** Some registries support rules that keep images pulled recently, which is a useful proxy for in use. A better source of truth is the cluster inventory plus the GitOps repository. Tools can export all running digests to a keep list that the cleanup job reads. Also keep the images you would roll back to.

**Fix now.** Rebuild and push the image, or restore it from a mirror, then redeploy by digest.

**Fix for good.** Make retention aware of what is deployed. Never delete digests referenced by running workloads or GitOps manifests. Keep a grace period and a dry run report.

**Trade-offs.** Smarter retention keeps more images and costs more storage. It is much cheaper than an outage.

> **Say it in an interview.** Retention must know what is in use. I exclude digests referenced by clusters and manifests and always run cleanup in report mode first.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20registry-cleanup-in-use).

---

## Kubernetes deploy errors

<a id="imagepullbackoff-tag"></a>
### ImagePullBackOff: the tag does not exist

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.651 ##[group]Run kubectl rollout status deploy/orders -n staging --timeout=120s
  2 09:12:04.254 kubectl rollout status deploy/orders -n staging --timeout=120s
  3 09:12:05.051 shell: /usr/bin/bash -e {0}
  4 09:12:05.296 ##[endgroup]
  5 09:12:06.170 error: deployment "orders" exceeded its progress deadline
  6 09:12:06.348 kubectl describe pod orders-5f9c
  7 09:12:06.664 Warning  Failed   Failed to pull image "registry.example.com/orders:4c1e9a2": manifest unknown
  8 09:12:06.836 Warning  BackOff  Back-off pulling image "registry.example.com/orders:4c1e9a2"
  9 09:12:07.743 build job pushed: registry.example.com/orders:sha-4c1e9a2
 10 09:12:08.600 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The deploy uses tag 4c1e9a2 but the build pushed sha-4c1e9a2. manifest unknown for a tag that differs from the pushed one.
- Wrong: Registry credentials expired. That gives unauthorized, not manifest unknown.
- Wrong: The node has no disk. Disk issues show as different events.
- Wrong: The image is too big. Size does not cause manifest unknown.

**Fix.**

- **Right:** Pass the pushed digest from the build job to the deploy job. The deploy references an image that exists.
- Wrong: Push the image again by hand with the short tag. Fixes once and the mismatch returns.
- Wrong: Set imagePullPolicy Never. Nodes do not have the image.
- Wrong: Delete the pods. New pods pull the same missing tag.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A tag format change in the build job. | The deploy referenced a computed tag instead of the pushed artifact. | Deploy what you pushed, by reference, not by guess. |

**In plain words.** Kubernetes downloads the image named in your deploy file. If the name or version does not exist in the registry, it keeps trying and backing off. Your new pods never start.

**Step by step.**

1. The build job pushes tags like sha-abc1234
2. The deploy job writes tags like abc1234
3. The registry has no tag abc1234
4. Pods fail to pull with 'manifest unknown'
5. The team passes the pushed digest to the deploy job

**Key terms.** ImagePullBackOff: A pod state where Kubernetes failed to pull the image and is waiting to retry manifest unknown: The registry has no image for that tag

**What you see.** New pods are stuck in ImagePullBackOff after a deploy. Old pods keep running.

**Why it happens.** The manifest references an image tag that was never pushed, because the push step failed or the tag format in the manifest differs from what CI pushes.

**How to confirm it.** kubectl describe pod shows manifest unknown or not found. List tags in the registry.

**Going deeper (advanced).** Pull errors have different causes: manifest unknown is a missing tag, unauthorized is credentials, and timeouts are network or registry health. Read the exact event message before acting. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Point the deployment at an existing tag or push the missing one.

**Fix for good.** Deploy by digest produced by the build job, and make the deploy depend on a successful push.

**Trade-offs.** Digests are less readable. Record the tag alongside.

> **Say it in an interview.** manifest unknown means the tag is not in the registry. I stop computing tags in the deploy job and pass it the digest the build job actually pushed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20imagepullbackoff-tag).

<a id="imagepullbackoff-auth"></a>
### ImagePullBackOff: unauthorized from a private registry

*Pipeline console.* GitLab CI, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.417 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.464 Preparing the "docker" executor
  3 09:12:03.880 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.735 Executing "step_script" stage of the job script
  5 09:12:04.912 $ helm upgrade --install billing ./chart -n billing --wait
  6 09:12:05.466 Error: UPGRADE FAILED: context deadline exceeded
  7 09:12:06.256 kubectl get events -n billing
  8 09:12:06.564 Warning  Failed  pod/billing-7d4  Failed to pull image "registry.example.com/billing:1.4.2": unauthorized: authentication required
  9 09:12:06.736 kubectl get secret -n billing | grep regcred  -> (none)
 10 09:12:06.959 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The new billing namespace has no registry pull secret. unauthorized and no regcred in the namespace.
- Wrong: The image tag is wrong. A missing tag gives manifest unknown.
- Wrong: Helm timed out because the chart is broken. It timed out waiting for pods that cannot pull.
- Wrong: The registry is down. It answered with an auth challenge.

**Fix.**

- **Right:** Create the pull secret through the namespace template and reference it from the service account. Pods can pull and new namespaces get it automatically.
- Wrong: Make the registry public. Exposes all private images.
- Wrong: Increase the helm timeout. Pods still cannot pull.
- Wrong: Build the image on the node. Not how clusters work.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Deploying to a newly created namespace. | Registry credentials were set up by hand per namespace. | New environments need the same plumbing as old ones, by code. |

**In plain words.** A private registry needs a password to download images. Kubernetes keeps that password per namespace. A brand new namespace has none, so pods there are told unauthorized.

**Step by step.**

1. A team creates a namespace for a new service
2. The pull secret exists only in older namespaces
3. Pods try to pull the private image
4. The registry returns 401
5. The team adds the secret through the namespace template

**Key terms.** imagePullSecrets: Credentials a pod or service account uses to pull images Namespace: A Kubernetes boundary for names, policy and secrets

**What you see.** Pods in a new namespace fail with ImagePullBackOff and 401 unauthorized. The same image runs in other namespaces.

**Why it happens.** The image pull secret exists in the old namespaces but not in the new one, and the service account does not reference it.

**How to confirm it.** Events show unauthorized. kubectl get secret in the namespace lacks the pull secret.

**Going deeper (advanced).** Cloud registries often support node IAM roles or workload identity so no pull secret is needed. External Secrets or a namespace controller can replicate pull secrets safely. Check the service account, not only the pod spec.

**Fix now.** Create the pull secret in the namespace and reference it from the service account.

**Fix for good.** Manage pull secrets with the namespace template, or use node-level registry credentials or workload identity.

**Trade-offs.** Copying secrets to every namespace spreads them. Node-level auth or cloud identity is cleaner.

> **Say it in an interview.** Unauthorized pulls in one namespace mean that namespace lacks credentials. I template pull secrets with namespaces or use node identity.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20imagepullbackoff-auth).

<a id="crashloop-missing-env"></a>
### CrashLoopBackOff after deploy: missing environment variable

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.707 ##[group]Run kubectl rollout status deploy/payments -n staging --timeout=180s
  2 09:12:04.208 kubectl rollout status deploy/payments -n staging --timeout=180s
  3 09:12:04.936 shell: /usr/bin/bash -e {0}
  4 09:12:05.464 ##[endgroup]
  5 09:12:05.826 Waiting for deployment "payments" rollout to finish: 1 out of 3 new replicas have been updated...
  6 09:12:06.447 payments-6b7f 0/1 CrashLoopBackOff (restarts: 5)
  7 09:12:06.590 kubectl logs payments-6b7f --previous
  8 09:12:06.850 Error: missing required environment variable PAYMENT_WEBHOOK_SECRET
  9 09:12:07.730     at loadConfig (/app/dist/config.js:14:11)
 10 09:12:08.591 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The new version requires PAYMENT_WEBHOOK_SECRET and the manifest does not set it. The previous container log names the missing variable.
- Wrong: The pod is out of memory. OOM shows OOMKilled, not a config error.
- Wrong: The readiness probe is wrong. The process exits before any probe.
- Wrong: The image is missing. The container started and logged an error.

**Fix.**

- **Right:** Add PAYMENT_WEBHOOK_SECRET from a Secret to the deployment in the same change as the code. Pods start with their config.
- Wrong: Increase restart backoff. It still crashes.
- Wrong: Delete the pods. Replacements crash the same way.
- Wrong: Make the app ignore the missing secret. Webhooks would be accepted unverified.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A code change that added a required setting. | Code and its configuration were changed in different places at different times. | Code and the config it needs should move together. |

**In plain words.** CrashLoopBackOff means the container starts, crashes, and Kubernetes keeps restarting it with longer waits. The app's own logs, from the last crash, almost always say why.

**Step by step.**

1. A release adds a required PAYMENT_WEBHOOK_SECRET
2. The manifest is not updated
3. New pods exit at startup
4. Kubernetes restarts them with backoff
5. The rollout stalls while old pods still serve

**Key terms.** CrashLoopBackOff: A pod state where a container keeps crashing and restarting kubectl logs --previous: Shows logs from the last crashed container

**What you see.** The new version crash loops with restarts climbing. The previous version runs fine.

**Why it happens.** The new version requires a new environment variable, but the deployment manifest was not updated. The app exits at startup.

**How to confirm it.** kubectl logs --previous shows the startup error naming the variable.

**Going deeper (advanced).** Use maxUnavailable 0 and readiness so a crashing release never removes old pods. Config in the same Helm chart or kustomize overlay as the image tag keeps them in sync. Startup validation that lists every missing variable saves several deploy cycles.

**Fix now.** Roll back, then add the variable to the manifest and redeploy.

**Fix for good.** Ship config changes in the same pull request as code that needs them. Validate config at startup with a clear message. Use a rollout with health gates.

**Trade-offs.** Defaults for new variables make rollouts smoother but can hide misconfiguration.

> **Say it in an interview.** kubectl logs --previous. Nine times out of ten the answer is in the last crash.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20crashloop-missing-env).

<a id="readiness-probe-failing"></a>
### Rollout stuck: readiness probe fails on the new version

*Pipeline console.* Jenkins, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.770 [Pipeline] stage
  2 09:12:04.395 [Pipeline] { (Deploy staging)
  3 09:12:05.299 [Pipeline] sh
  4 09:12:05.423 + kubectl rollout status deploy/catalog -n staging --timeout=300s
  5 09:12:06.059 error: deployment "catalog" exceeded its progress deadline
  6 09:12:06.803 catalog-84d6 0/1 Running
  7 09:12:07.599 Warning  Unhealthy  Readiness probe failed: HTTP probe failed with statuscode: 404
  8 09:12:08.127 probe: httpGet path=/healthz port=8080
  9 09:12:08.338 app routes in this release: GET /health, GET /metrics
 10 09:12:08.589 [Pipeline] }
 11 09:12:09.125 ERROR: script returned exit code 1
 12 09:12:10.020 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The readiness probe calls /healthz but the new version serves /health. The probe gets 404 and the app routes show /health.
- Wrong: The app is crashing. The pod is Running.
- Wrong: The service selector is wrong. Readiness is checked before services matter.
- Wrong: The node is overloaded. A 404 is an app answer, not overload.

**Fix.**

- **Right:** Point the readiness probe at /health in the same change as the route. Pods become Ready and the rollout completes.
- Wrong: Remove the readiness probe. Traffic reaches pods before they can serve.
- Wrong: Raise progressDeadlineSeconds. The probe still gets 404.
- Wrong: Change the probe to a TCP check. Hides real readiness.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Renaming the health endpoint. | The probe and the app disagreed on the health path. | Probes are part of the app's contract. Change them together. |

**In plain words.** Kubernetes checks a readiness URL before sending traffic to a pod. If that URL returns an error, the pod never becomes ready. A rollout waits for ready pods, so it gets stuck.

**Step by step.**

1. A refactor renames /healthz to /health
2. The deployment probe still calls /healthz
3. New pods get 404 from the probe
4. They never become Ready
5. The rollout exceeds its progress deadline

**Key terms.** Readiness probe: A check that decides if a pod receives traffic progressDeadlineSeconds: How long a rollout may make no progress before it is marked failed

**What you see.** New pods are Running but 0/1 Ready. The rollout waits and then hits its deadline.

**Why it happens.** The new version moved the health endpoint from /healthz to /health. The readiness probe still calls the old path and gets 404.

**How to confirm it.** Events show 'Readiness probe failed: HTTP probe failed with statuscode: 404'. Curl the path in the pod.

**Going deeper (advanced).** Probe failures also come from wrong ports, slow startup without a startup probe, or probes that check downstream dependencies. With maxUnavailable 0 the old pods keep serving, which is what you want. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Update the probe path or restore the old endpoint.

**Fix for good.** Keep probe paths stable or change them in the same change as the manifest. Test the rendered manifest against the image in CI.

**Trade-offs.** Very strict probes delay rollouts. Very loose probes send traffic to broken pods.

> **Say it in an interview.** Running but not ready means the probe is failing. I read the probe event, usually a path, port or timeout mismatch.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20readiness-probe-failing).

<a id="pending-unschedulable"></a>
### Pods stay Pending: requests too large to schedule

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.649 ##[group]Run kubectl rollout status deploy/search -n staging --timeout=180s
  2 09:12:04.370 kubectl rollout status deploy/search -n staging --timeout=180s
  3 09:12:04.954 shell: /usr/bin/bash -e {0}
  4 09:12:05.281 ##[endgroup]
  5 09:12:05.579 search-5c8f 0/1 Pending
  6 09:12:05.648 Warning  FailedScheduling  0/6 nodes are available: 6 Insufficient cpu. preemption: 0/6 nodes are available: 6 No preemption victims found for incoming pod.
  7 09:12:06.245 requests: cpu=16, memory=48Gi   node allocatable: cpu=7910m, memory=29Gi
  8 09:12:06.617 error: timed out waiting for the condition
  9 09:12:07.476 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The pod requests 16 CPUs while nodes have about 8 allocatable. FailedScheduling says 'Insufficient cpu' on all nodes.
- Wrong: The image cannot be pulled. The pod was never scheduled to a node.
- Wrong: The namespace quota is full. Quota errors appear at creation, not as scheduling failures.
- Wrong: The cluster is down. The scheduler responded with a reason.

**Fix.**

- **Right:** Set requests from measured usage, around 1 CPU and 2Gi here. The pod fits on existing nodes.
- Wrong: Remove requests completely. Pods get BestEffort QoS and are evicted first.
- Wrong: Add more nodes of the same size. No single node can fit 16 CPUs.
- Wrong: Delete other pods. Even an empty node is too small.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A copy-paste of requests from a much larger service. | Requests were set by guess, not measurement. | Requests are a promise. Ask for what you need. |

**In plain words.** Pods tell Kubernetes how much CPU and memory they need. The scheduler looks for a node with that much free room. If you ask for more than any node can give, the pod waits forever in Pending.

**Step by step.**

1. A developer copies resource settings from a big data service
2. The new requests ask for 16 CPUs
3. Nodes have 8 CPUs each
4. The scheduler finds no node
5. Pods stay Pending until requests are fixed

**Key terms.** Resource request: The CPU and memory the scheduler reserves for a pod Pending: A pod accepted but not yet placed on a node

**What you see.** After a deploy, new pods stay Pending with FailedScheduling. Old pods keep running.

**Why it happens.** The new manifest raised CPU and memory requests above what any node has free, or above the node size itself.

**How to confirm it.** kubectl describe pod shows 'Insufficient cpu' or 'Insufficient memory'. Compare requests with node allocatable.

**Going deeper (advanced).** Pending can also come from taints, node selectors, affinity rules, PVC zones or quota. The FailedScheduling event lists the reasons per node. The autoscaler cannot help if no node type is large enough.

**Fix now.** Set realistic requests, or add a node pool that can fit them.

**Fix for good.** Base requests on measured usage. Validate manifests against node sizes in CI. Let the cluster autoscaler add nodes within limits.

**Trade-offs.** Large requests guarantee room but waste capacity. Small requests risk contention.

> **Say it in an interview.** Pending with FailedScheduling is the scheduler saying nothing fits. I compare requests with allocatable and fix the requests or the node pool.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pending-unschedulable).

<a id="oomkilled-after-deploy"></a>
### OOMKilled right after a deploy

*Pipeline console.* GitLab CI, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.064 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.446 Preparing the "docker" executor
  3 09:12:04.278 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.990 Executing "step_script" stage of the job script
  5 09:12:05.902 $ kubectl get pods -n staging -l app=catalog
  6 09:12:06.467 catalog-6f5d  0/1  CrashLoopBackOff  6 (2m ago)
  7 09:12:06.866 Last State: Terminated   Reason: OOMKilled   Exit Code: 137
  8 09:12:06.893 limits: memory=1Gi
  9 09:12:07.803 app log before kill: loading product index (1.4 GB) into memory
 10 09:12:08.480 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The new version loads a 1.4 GB index into a 1Gi limit and is OOMKilled. Reason OOMKilled with the app loading more than the limit.
- Wrong: The node is out of memory. The container hit its own limit.
- Wrong: The app has a crash bug in parsing. It was killed by the kernel, not by an exception.
- Wrong: The readiness probe kills it. Probe failures do not cause OOMKilled.

**Fix.**

- **Right:** Roll back, then stream or page the index, or raise the limit based on measured usage. Memory fits the limit.
- Wrong: Remove the memory limit. One pod can starve the node.
- Wrong: Increase replicas. Each replica still exceeds its limit.
- Wrong: Restart pods on a schedule. They die anyway.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release that caches a large dataset in memory. | Memory requirements changed and the limit did not. | Resource needs are part of a release. |

**In plain words.** Each container has a memory limit. If it uses more, the system kills it. A new version that needs more memory than the old one will be killed again and again until the limit or the code changes.

**Step by step.**

1. A release loads a 1.5 GB product catalogue at startup
2. The memory limit is still 1Gi
3. The container passes the limit
4. The kernel kills it with OOMKilled
5. Kubernetes restarts it in a loop

**Key terms.** OOMKilled: A container killed for exceeding its memory limit Memory limit: The maximum memory a container may use

**What you see.** The new version restarts every few minutes with reason OOMKilled. Memory graphs show a sawtooth up to the limit.

**Why it happens.** The new release loads a larger dataset into memory at startup and the memory limit was not changed. The container hits the limit and the kernel kills it.

**How to confirm it.** kubectl describe shows Last State Terminated, Reason OOMKilled, exit code 137.

**Going deeper (advanced).** JVM and Node heaps should be sized below the container limit, for example 75 percent, leaving room for native memory. Requests equal to limits gives Guaranteed QoS for memory. Watch working set. RSS on its own misleads.

**Fix now.** Roll back, or raise the memory limit after checking actual usage.

**Fix for good.** Load test new versions for memory, set limits from measurement and keep a canary stage that catches memory regressions.

**Trade-offs.** Higher limits cost money and can hide leaks.

> **Say it in an interview.** OOMKilled after a deploy means the new version needs more memory or leaks. I check usage, roll back and fix the cause.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20oomkilled-after-deploy).

<a id="configmap-not-rolled"></a>
### ConfigMap changed but pods still use the old config

*Pipeline console.* GitHub Actions, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.244 ##[group]Run npm run smoke -- --env staging
  2 09:12:03.814 npm run smoke -- --env staging
  3 09:12:04.274 shell: /usr/bin/bash -e {0}
  4 09:12:04.601 ##[endgroup]
  5 09:12:05.319 configmap/web-config configured
  6 09:12:05.890 deployment.apps/web unchanged
  7 09:12:05.913 ✗ new checkout banner is visible  (FEATURE_NEW_CHECKOUT expected "true")
  8 09:12:06.038 kubectl exec web-7d9 -- printenv FEATURE_NEW_CHECKOUT -> false
  9 09:12:06.387 web-7d9 started 3 days ago
 10 09:12:06.408 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The ConfigMap changed but the deployment did not, so running pods still have the old env. ConfigMap configured, deployment unchanged and the pod shows false.
- Wrong: The feature code is broken. The env inside the pod is false.
- Wrong: The smoke test is wrong. The variable really is false in the pod.
- Wrong: kubectl apply failed. It reports configured.

**Fix.**

- **Right:** Add a config checksum annotation or generated ConfigMap names so config changes roll pods. Pods restart with new config automatically.
- Wrong: Restart pods by hand after each change. Easy to forget on the next change.
- Wrong: Put the value in the image. Mixes config into the build.
- Wrong: Delete the ConfigMap and recreate it. Pods still do not restart.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A ConfigMap update without a pod restart. | Config changes were decoupled from rollouts. | If config changes, the pods that read it must change too. |

**In plain words.** A ConfigMap stores settings for pods. Pods copy those settings when they start. Changing the ConfigMap later does not change running pods. They need to restart to read the new values.

**Step by step.**

1. A team sets FEATURE_X to true in a ConfigMap
2. kubectl apply updates the ConfigMap
3. Running pods keep FEATURE_X false
4. Users see the old behaviour
5. The team adds a checksum annotation to force rollouts

**Key terms.** ConfigMap: A Kubernetes object for non-secret settings Checksum annotation: A hash of config in the pod template that changes when config changes

**What you see.** A config change merged and applied, but the app still behaves the old way. Restarting a pod picks up the change.

**Why it happens.** Environment variables from a ConfigMap are read at container start. Updating the ConfigMap does not restart pods, so running containers keep old values.

**How to confirm it.** Compare the ConfigMap with the env inside a running pod. Pods started before the change show old values.

**Going deeper (advanced).** Mounted ConfigMap files update eventually, but the app must reload them, and subPath mounts never update. Helm charts often use a sha256sum of the rendered ConfigMap as an annotation. Kustomize configMapGenerator appends a hash to the name.

**Fix now.** Restart the deployment.

**Fix for good.** Hash the ConfigMap into a pod annotation, or use generated names with kustomize, so config changes trigger a rollout.

**Trade-offs.** Automatic rollouts on config change mean config changes behave like deploys, with the same risk and the same safety.

> **Say it in an interview.** Pods do not reload env from a changed ConfigMap. I tie config to rollouts with a hash annotation or generated names.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20configmap-not-rolled).

<a id="immutable-field-apply"></a>
### kubectl apply fails: field is immutable

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.870 ##[group]Run kubectl apply -f k8s/web.yaml -n staging
  2 09:12:04.777 kubectl apply -f k8s/web.yaml -n staging
  3 09:12:05.105 shell: /usr/bin/bash -e {0}
  4 09:12:05.940 ##[endgroup]
  5 09:12:06.053 service/web configured
  6 09:12:06.742 The Deployment "web" is invalid: spec.selector: Invalid value: v1.LabelSelector{MatchLabels:map[string]string{"app":"web-frontend"}}: field is immutable
  7 09:12:06.802 git diff: -  app: web   +  app: web-frontend (labels and selector)
  8 09:12:06.871 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The pull request changed the Deployment selector, which is immutable. The error names spec.selector and the diff changes it.
- Wrong: The deployer lacks permissions. That gives Forbidden.
- Wrong: The YAML is invalid. The server parsed it and rejected one field.
- Wrong: The service is misconfigured. The service applied fine.

**Fix.**

- **Right:** Revert the selector and add the new name as an extra label. Apply succeeds and selectors stay stable.
- Wrong: Use kubectl apply --force. It deletes and recreates, causing downtime.
- Wrong: Edit the live object by hand. The field is still immutable.
- Wrong: Retry the apply. The field is still immutable, so it is rejected again.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A label rename that also changed the selector. | The selector included a label that the team treated as cosmetic. | Know which fields are identity and which are settings. |

**In plain words.** Some settings in Kubernetes cannot change after an object is created, like its name tags used to find its pods. Trying to change them is refused. You have to make a new object instead.

**Step by step.**

1. A team renames label app web to app web-frontend
2. The selector in the Deployment changes too
3. kubectl apply sends the change
4. The API server rejects an immutable field
5. The team reverts and plans a migration

**Key terms.** Selector: The label query a controller uses to find its pods Immutable field: A field that cannot change after creation

**What you see.** The deploy fails with 'The Deployment is invalid: spec.selector: field is immutable'. Someone changed a label.

**Why it happens.** A Deployment's selector cannot change after creation. Renaming the app label changed the selector, which Kubernetes rejects.

**How to confirm it.** The error names the field. git diff shows a label or selector change.

**Going deeper (advanced).** Job templates, Service clusterIP and PVC storage class are other common immutable fields. Helm upgrades fail the same way and may leave the release failed. Use extra labels for metadata and keep selector labels to a stable minimum.

**Fix now.** Revert the selector change.

**Fix for good.** Keep selectors minimal and stable. If you must change them, create a new Deployment and remove the old one in a planned migration.

**Trade-offs.** Deleting and recreating causes downtime unless the new and old run side by side.

> **Say it in an interview.** Selectors are immutable. I keep them stable and migrate with a new Deployment if they must change.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20immutable-field-apply).

<a id="helm-pending-upgrade"></a>
### Helm says another operation is in progress

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.295 ##[group]Run helm upgrade --install api ./chart -n staging --wait
  2 09:12:03.890 helm upgrade --install api ./chart -n staging --wait
  3 09:12:04.122 shell: /usr/bin/bash -e {0}
  4 09:12:04.966 ##[endgroup]
  5 09:12:05.558 Error: UPGRADE FAILED: another operation (install/upgrade/rollback) is in progress
  6 09:12:06.158 helm history api -n staging
  7 09:12:06.759 REVISION  STATUS           DESCRIPTION
  8 09:12:07.538 41        deployed         Upgrade complete
  9 09:12:07.756 42        pending-upgrade  Preparing upgrade
 10 09:12:08.648 run #9102 (revision 42) was cancelled 18 minutes ago
 11 09:12:09.406 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A cancelled run left revision 42 in pending-upgrade and Helm refuses new upgrades. History shows pending-upgrade from a cancelled run.
- Wrong: The chart has a template error. Helm stopped before rendering.
- Wrong: The cluster is unreachable. Helm read history from the cluster.
- Wrong: Another team is deploying right now. The pending run was cancelled 18 minutes ago.

**Fix.**

- **Right:** Run helm rollback api 41, redeploy and stop cancelling deploy jobs. The release returns to deployed and upgrades work.
- Wrong: Uninstall the release. Deletes the running service.
- Wrong: Retry in a loop. The state never clears by itself.
- Wrong: Rename the release. Creates a duplicate service.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A CI deploy job cancelled during helm upgrade. | Helm's release state was left mid-operation. | Deploys must finish or roll back, never just stop. |

**In plain words.** Helm keeps a record of each release. While upgrading, it marks the release as busy. If the upgrade is interrupted, the busy mark stays, and Helm refuses new upgrades until someone clears it.

**Step by step.**

1. A deploy job runs helm upgrade
2. A newer run cancels it midway
3. The release stays in pending-upgrade
4. Every later deploy fails
5. Someone rolls back to the last deployed revision

**Key terms.** Helm release: An installed instance of a chart with revision history pending-upgrade: A Helm state meaning an upgrade started and never finished

**What you see.** Every deploy fails with 'UPGRADE FAILED: another operation (install/upgrade/rollback) is in progress'.

**Why it happens.** A previous helm upgrade was interrupted, for example a cancelled CI job, and left the release in pending-upgrade. Helm refuses new operations until it is resolved.

**How to confirm it.** helm history shows the last revision as pending-upgrade.

**Going deeper (advanced).** helm rollback to the last deployed revision clears the state safely. Editing the release secrets directly also works but is risky. --atomic waits and rolls back on failure. Combine with concurrency rules that never cancel deploy jobs.

**Fix now.** Roll back to the last deployed revision with helm rollback, then deploy again.

**Fix for good.** Do not cancel deploy jobs mid-run. Use --atomic and timeouts so failed upgrades roll back cleanly.

**Trade-offs.** Atomic upgrades roll back automatically, which can hide what went wrong. Keep the logs.

> **Say it in an interview.** pending-upgrade is Helm's lock left behind by an interrupted run. helm rollback to the last deployed revision clears it, and the real fix is to stop cancelling deploy jobs.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20helm-pending-upgrade).

<a id="helm-failed-release"></a>
### Helm release in failed state after a bad hook

*Pipeline console.* Jenkins, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.448 [Pipeline] stage
  2 09:12:03.576 [Pipeline] { (Deploy staging)
  3 09:12:03.939 [Pipeline] sh
  4 09:12:04.668 + helm upgrade api ./chart -n staging --wait
  5 09:12:05.511 Error: UPGRADE FAILED: pre-upgrade hooks failed: warning: Hook pre-upgrade api/templates/migrate-job.yaml failed: jobs.batch "api-migrate" already exists
  6 09:12:05.638 helm status api -n staging -> STATUS: failed
  7 09:12:06.391 kubectl get job api-migrate -n staging -> 0/1 completions, failed 2 hours ago
  8 09:12:06.722 chart: no helm.sh/hook-delete-policy on migrate job
  9 09:12:07.042 [Pipeline] }
 10 09:12:07.159 ERROR: script returned exit code 1
 11 09:12:07.856 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A failed migration hook job from the last upgrade still exists and blocks the new hook. jobs.batch api-migrate already exists and no delete policy is set.
- Wrong: The cluster is out of capacity. The error is about an existing job.
- Wrong: The chart version is wrong. Helm rendered the hook fine.
- Wrong: RBAC blocks job creation. That would be Forbidden.

**Fix.**

- **Right:** Delete the old job, fix the migration and add a hook delete policy. Hooks run cleanly on each upgrade.
- Wrong: Remove the hook. Migrations stop running.
- Wrong: Uninstall and reinstall. Downtime and lost history.
- Wrong: Increase the timeout. The job still exists.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A migration hook that crashed. | Hooks had no delete policy and migrations were coupled to the release. | Clean up after every hook, success or failure. |

**In plain words.** Helm can run helper jobs before an upgrade, called hooks. If a hook fails, the release is marked failed and the hook's leftover job can block the next try.

**Step by step.**

1. The chart runs migrations in a pre-upgrade hook
2. The migration job crashes
3. Helm marks the release failed
4. The old job object remains
5. The next upgrade fails because the job already exists

**Key terms.** Helm hook: A resource Helm creates at a lifecycle point, such as pre-upgrade Hook delete policy: Rules for when Helm deletes hook resources

**What you see.** helm upgrade fails because a pre-upgrade hook job failed. The release shows failed, and the next upgrade tries to diff against it.

**Why it happens.** A pre-upgrade migration hook job crashed. Helm marked the release failed. The hook job object still exists, so the next upgrade also fails creating it.

**How to confirm it.** helm status shows failed. kubectl get jobs shows the old hook job.

**Going deeper (advanced).** helm.sh/hook-delete-policy before-hook-creation,hook-succeeded avoids leftovers. Failed releases can usually be upgraded once the cause is fixed. Running migrations as a separate pipeline step gives clearer failures and retries.

**Fix now.** Fix the hook, delete the leftover job and upgrade again.

**Fix for good.** Set hook delete policies, use --atomic and test hooks in CI against a fresh cluster.

**Trade-offs.** Hooks that run migrations couple schema and deploy. A separate migration step is easier to reason about.

> **Say it in an interview.** Failed Helm hooks leave objects behind. I set hook delete policies and prefer explicit migration steps.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20helm-failed-release).

<a id="ssa-field-conflict"></a>
### Server-side apply conflict with another field manager

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.303 ##[group]Run kubectl apply --server-side -f k8s/ -n prod
  2 09:12:03.819 kubectl apply --server-side -f k8s/ -n prod
  3 09:12:03.963 shell: /usr/bin/bash -e {0}
  4 09:12:04.487 ##[endgroup]
  5 09:12:04.955 error: Apply failed with 1 conflict: conflict with "kube-controller-manager" using autoscaling/v2: .spec.replicas
  6 09:12:05.737 Please review the fields above--they currently have other managers. Here are the ways you can resolve this warning:
  7 09:12:05.956 * If you intend to manage all of these fields, please re-run the apply command with the --force-conflicts flag.
  8 09:12:06.802 hpa/web: minReplicas 4, maxReplicas 20, current 9
  9 09:12:07.519 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The manifest sets replicas while the HPA owns that field. The conflict names spec.replicas and the autoscaler manager.
- Wrong: RBAC denies the apply. The error is a conflict, not Forbidden.
- Wrong: The manifest is invalid. It parsed and conflicted on one field.
- Wrong: The HPA is broken. It is working and owns replicas.

**Fix.**

- **Right:** Remove replicas from the Deployment manifest. The HPA owns scaling and apply succeeds.
- Wrong: Use --force-conflicts. The pipeline resets replicas to 3 every deploy.
- Wrong: Delete the HPA. Loses autoscaling.
- Wrong: Go back to client-side apply. Hides the fight.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Switching the pipeline to server-side apply with replicas still in the manifest. | The pipeline and the autoscaler both tried to own replicas. | Every field should have exactly one owner. |

**In plain words.** Several tools can change the same Kubernetes object. Server-side apply records which tool owns which setting. If your pipeline tries to set the number of pods while the autoscaler owns it, Kubernetes stops and tells you about the conflict.

**Step by step.**

1. An HPA manages replicas for web
2. The manifest still says replicas 3
3. The pipeline switches to server-side apply
4. The API server sees two owners for replicas
5. Apply fails with a conflict

**Key terms.** Server-side apply: An apply mode where the API server merges changes and tracks field owners Field manager: The name of the actor that owns a field

**What you see.** The pipeline's kubectl apply --server-side fails with conflict: field managed by another manager for spec.replicas.

**Why it happens.** With server-side apply, each field has an owner. The HPA, or a manual kubectl scale, owns spec.replicas. The pipeline also sets replicas, so the API server reports a conflict.

**How to confirm it.** The error names the field and the other manager.

**Going deeper (advanced).** kubectl apply client-side silently overwrote replicas, which made HPA and CI fight. Server-side apply makes the fight visible. GitOps tools like Argo CD support ignoreDifferences or server-side apply with specific managers.

**Fix now.** Remove replicas from the manifest when an HPA manages it.

**Fix for good.** Decide which actor owns each field. Use force-conflicts only when the pipeline should take ownership on purpose.

**Trade-offs.** Forcing ownership wins the field and starts a tug of war with the HPA.

> **Say it in an interview.** Server-side apply tracks field owners. If the HPA owns replicas, the manifest should not set it.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ssa-field-conflict).

<a id="rbac-forbidden-deployer"></a>
### Deployer service account is forbidden in the namespace

*Pipeline console.* GitLab CI, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.569 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.271 Preparing the "docker" executor
  3 09:12:05.013 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:05.409 Executing "step_script" stage of the job script
  5 09:12:05.969 $ kubectl apply -f k8s/ -n shop-prod
  6 09:12:06.100 Error from server (Forbidden): deployments.apps "shop" is forbidden: User "system:serviceaccount:ci:deployer" cannot patch resource "deployments" in API group "apps" in the namespace "shop-prod"
  7 09:12:06.959 kubectl auth can-i patch deployments -n shop-staging --as system:serviceaccount:ci:deployer -> yes
  8 09:12:07.387 kubectl auth can-i patch deployments -n shop-prod --as system:serviceaccount:ci:deployer -> no
  9 09:12:08.126 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The deployer service account has no RoleBinding in shop-prod. can-i is yes in staging and no in prod.
- Wrong: The kubeconfig points to the wrong cluster. The API server recognised the namespace and user.
- Wrong: The deployment manifest is invalid. Authorization failed first.
- Wrong: Admission policy rejected it. Policy errors say denied by a webhook or policy.

**Fix.**

- **Right:** Add a namespace-scoped deployer RoleBinding through the namespace template. The pipeline can deploy with least privilege.
- Wrong: Bind cluster-admin to the CI account. CI gets full control of every namespace.
- Wrong: Use a personal kubeconfig in CI. Ties deploys to a person.
- Wrong: Retry the deploy. Permissions do not change.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Deploying a service to a new namespace. | RBAC for CI was created by hand per namespace. | Provision access with the namespace, scoped to what is needed. |

**In plain words.** Kubernetes checks what each user or robot is allowed to do in each namespace. The CI robot has permission in staging. In a new namespace nobody gave it permission, so it is refused.

**Step by step.**

1. A new prod namespace is created by hand
2. The CI service account has no RoleBinding there
3. The deploy runs kubectl apply
4. The API server returns Forbidden
5. The team adds bindings to the namespace template

**Key terms.** RBAC: Role-based access control RoleBinding: An object that gives a role to a user or service account in a namespace

**What you see.** The deploy step fails with Forbidden: cannot patch resource deployments in the namespace. It works in staging.

**Why it happens.** The CI service account has a RoleBinding in staging but not in the new prod namespace.

**How to confirm it.** kubectl auth can-i with the service account confirms the missing permission.

**Going deeper (advanced).** kubectl auth can-i --as system:serviceaccount:ci:deployer patch deployments -n prod checks permissions quickly. Keep separate deployer identities per environment. Cloud IAM to Kubernetes mapping adds another layer to check on managed clusters.

**Fix now.** Add the RoleBinding for the deployer in the namespace.

**Fix for good.** Create namespaces and their deployer bindings from one template. Test permissions with can-i in CI.

**Trade-offs.** A cluster-wide admin binding fixes it and gives CI power over everything.

> **Say it in an interview.** Forbidden for the deployer means a missing binding. I add a namespace-scoped role, not cluster admin.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20rbac-forbidden-deployer).

<a id="admission-policy-rejects"></a>
### Kyverno policy rejects the manifest

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.788 ##[group]Run kubectl apply -f rendered/ -n staging
  2 09:12:04.416 kubectl apply -f rendered/ -n staging
  3 09:12:04.916 shell: /usr/bin/bash -e {0}
  4 09:12:05.572 ##[endgroup]
  5 09:12:05.657 Error from server: error when creating "rendered/deploy.yaml": admission webhook "validate.kyverno.svc-fail" denied the request:
  6 09:12:05.891 resource Deployment/staging/checkout was blocked due to the following policies
  7 09:12:06.008 require-requests-limits:
  8 09:12:06.309   validate-resources: 'validation error: CPU and memory resource requests and limits are required. rule validate-resources failed at path /spec/template/spec/containers/1/resources/limits/'
  9 09:12:06.857 containers[1]: name log-shipper (no resources)
 10 09:12:07.166 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The log-shipper sidecar has no resource limits and the policy requires them. The failure points at containers index 1 limits.
- Wrong: The deployer lacks RBAC. The request reached admission.
- Wrong: Kyverno is down. It answered with a specific rule failure.
- Wrong: The main container is wrong. The path points to container 1, the sidecar.

**Fix.**

- **Right:** Add requests and limits to the sidecar and run kyverno apply in CI. The manifest passes and future violations fail early.
- Wrong: Ask for a policy exception for the namespace. Weakens the rule for everything there.
- Wrong: Disable the webhook. Removes all policy.
- Wrong: Retry the apply. The policy denies the same manifest again.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Adding a sidecar without resource settings. | Policies were only checked at admission, too late in the pipeline. | Check policy where the change is written, not only where it lands. |

**In plain words.** Clusters can have rules about what is allowed, like every container must set its memory limit. A policy engine checks each change. If yours breaks a rule, it is refused with a message saying which rule.

**Step by step.**

1. A team adds a log shipping sidecar
2. The sidecar has no resource limits
3. The deploy reaches the cluster
4. Kyverno denies it citing require-limits
5. The team adds limits and a CI policy check

**Key terms.** Admission controller: A component that can accept, change or reject API requests Kyverno: A Kubernetes policy engine

**What you see.** Deploy fails with admission webhook denied the request: validation error: CPU and memory limits are required.

**Why it happens.** The cluster runs a policy engine that enforces resource limits. The new deployment omits limits on a sidecar container.

**How to confirm it.** The error names the policy and the rule. Check each container in the pod spec.

**Going deeper (advanced).** kyverno apply and conftest can run policies against rendered manifests in CI. Use audit mode to roll out new policies before enforcing. Policy exceptions should be explicit objects with owners. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Add requests and limits to every container including sidecars.

**Fix for good.** Run the same policies in CI against rendered manifests so violations fail before deploy.

**Trade-offs.** Strict policies slow first deploys. Shifting them left into CI makes the feedback fast.

> **Say it in an interview.** When admission rejects a manifest, I read the policy rule, fix the manifest and run the same policies in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20admission-policy-rejects).

<a id="pdb-blocks-rollout"></a>
### PodDisruptionBudget blocks a node drain during cluster upgrade

*Pipeline console.* Jenkins, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.821 [Pipeline] stage
  2 09:12:04.165 [Pipeline] { (Deploy prod)
  3 09:12:04.394 [Pipeline] sh
  4 09:12:04.996 + kubectl drain node-7 --ignore-daemonsets --timeout=10m
  5 09:12:05.651 evicting pod prod/ledger-5b7d
  6 09:12:05.994 error when evicting pods/"ledger-5b7d" -n "prod" (will retry after 5s): Cannot evict pod as it would violate the pod's disruption budget.
  7 09:12:06.651 error: unable to drain node "node-7" due to error: global timeout reached: 10m0s
  8 09:12:07.079 kubectl get pdb ledger -n prod -> MIN AVAILABLE 2, ALLOWED DISRUPTIONS 0 (replicas 2)
  9 09:12:07.844 [Pipeline] }
 10 09:12:08.397 ERROR: script returned exit code 1
 11 09:12:09.136 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The ledger PDB requires 2 available with only 2 replicas, so zero disruptions are allowed. ALLOWED DISRUPTIONS is 0.
- Wrong: The node is broken. Other pods were evicted.
- Wrong: kubectl has a bug. It correctly respected the budget.
- Wrong: The ledger pod is stuck terminating. It was never allowed to start terminating.

**Fix.**

- **Right:** Set the PDB to maxUnavailable 1 and run at least 3 replicas. Drains can proceed one pod at a time.
- Wrong: Delete the PDB. Upgrades can take all pods down at once.
- Wrong: Drain with --disable-eviction. Bypasses the budget and risks downtime.
- Wrong: Raise the drain timeout. It waits for something that will never happen.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A node upgrade that drains nodes. | The disruption budget allowed zero disruptions at all. | A safety rule that can never be satisfied is a deadlock. |

**In plain words.** A disruption budget says how many pods must stay up during maintenance. If you say two must stay up and you only have two, none can move. Maintenance waits forever.

**Step by step.**

1. A deployment runs 2 replicas
2. Its PDB says minAvailable 2
3. The upgrade drains a node with one of the pods
4. Eviction is refused to protect the budget
5. The drain hangs until the PDB is fixed

**Key terms.** PodDisruptionBudget: A rule limiting voluntary disruptions to a set of pods Drain: Evicting pods from a node before maintenance

**What you see.** The cluster upgrade job hangs draining a node with "Cannot evict pod as it would violate the pod's disruption budget".

**Why it happens.** A PDB requires minAvailable 2 for a deployment that has only 2 replicas. No pod can ever be evicted, so the drain waits forever.

**How to confirm it.** The drain error names the PDB. Compare minAvailable with replicas.

**Going deeper (advanced).** kubectl get pdb shows ALLOWED DISRUPTIONS, which must be at least 1 for drains to proceed. Policy engines can reject PDBs where minAvailable equals replicas. Managed node upgrades may force evictions after a timeout, which bypasses the budget anyway.

**Fix now.** Scale the deployment to 3 or set maxUnavailable 1 on the PDB.

**Fix for good.** Validate PDBs against replica counts in CI. Prefer maxUnavailable over minAvailable equal to replicas.

**Trade-offs.** Looser PDBs allow more disruption. Extra replicas cost money.

> **Say it in an interview.** A PDB that allows zero disruptions blocks every drain. I set maxUnavailable 1 and enough replicas.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pdb-blocks-rollout).

<a id="progress-deadline-exceeded"></a>
### Rollout fails with ProgressDeadlineExceeded

*Pipeline console.* GitHub Actions, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.563 ##[group]Run kubectl rollout status deploy/orders -n staging --timeout=600s
  2 09:12:03.755 kubectl rollout status deploy/orders -n staging --timeout=600s
  3 09:12:04.060 shell: /usr/bin/bash -e {0}
  4 09:12:04.702 ##[endgroup]
  5 09:12:04.831 error: deployment "orders" exceeded its progress deadline
  6 09:12:05.257 orders-9c4f 0/1 Init:0/1
  7 09:12:05.636 kubectl logs orders-9c4f -c wait-for-migrations
  8 09:12:06.530 waiting for http://migrator.staging.svc:8080/ready ... dial tcp: lookup migrator.staging.svc: no such host (attempt 60)
  9 09:12:06.644 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The init container waits for a migrator service that does not exist in staging. Init log shows no such host for migrator.
- Wrong: The app container crashes. It never started, pods are in Init.
- Wrong: The progress deadline is too short. The init container would wait forever.
- Wrong: Image pull failed. Pods reached init execution.

**Fix.**

- **Right:** Deploy the migrator to staging or remove the dependency, and print pod events and logs on failed rollouts. Pods start and future failures show their cause.
- Wrong: Raise the deadline to an hour. Still waits forever.
- Wrong: Delete the init container in staging only. Staging stops matching prod.
- Wrong: Rerun the deploy. The service is still missing.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An init container pointed at a missing endpoint. | The pipeline reported the symptom without the evidence. | A failed deploy should print why it failed. |

**In plain words.** Kubernetes gives a rollout a time limit to make progress. If it does not, it reports a deadline exceeded. That message is like a check engine light. You have to look at the pods to find the actual problem.

**Step by step.**

1. A release adds an init container that waits for a migration
2. The migration endpoint does not exist in staging
3. New pods stay in Init
4. The rollout makes no progress for 10 minutes
5. The deploy job fails with a generic deadline message

**Key terms.** Init container: A container that must finish before the app container starts Progress deadline: The time allowed for a rollout to make progress

**What you see.** The deploy job fails with 'deployment exceeded its progress deadline'. Pods look partly fine.

**Why it happens.** ProgressDeadlineExceeded is a summary, not a cause. Here new pods wait on an init container that calls a migration endpoint that does not exist in this environment.

**How to confirm it.** Describe the new pods and read init container status and logs.

**Going deeper (advanced).** A small script after a failed rollout status can run describe on new pods and fetch logs of failing containers, including init containers. Argo Rollouts and Flux surface conditions with reasons, which helps too.

**Fix now.** Fix the init container target or roll back.

**Fix for good.** Print pod events and logs automatically when a rollout fails, so the cause is in the pipeline log.

**Trade-offs.** Dumping logs adds noise. Limit it to failed rollouts.

> **Say it in an interview.** Progress deadline exceeded only says it did not finish. I make the pipeline print pod events and logs so the real cause is visible.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20progress-deadline-exceeded).

<a id="missing-secret-ref"></a>
### CreateContainerConfigError: secret not found

*Pipeline console.* GitLab CI, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.283 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.528 Preparing the "docker" executor
  3 09:12:04.215 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.308 Executing "step_script" stage of the job script
  5 09:12:04.612 $ kubectl rollout status deploy/checkout -n prod --timeout=180s
  6 09:12:04.827 checkout-7b8d 0/1 CreateContainerConfigError
  7 09:12:04.978 Warning  Failed  Error: secret "stripe-keys" not found
  8 09:12:05.830 kubectl get secret stripe-keys -n staging -> exists (created manually, no owner)
  9 09:12:06.241 kubectl get secret stripe-keys -n prod -> NotFound
 10 09:12:06.819 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The deployment references a stripe-keys Secret that exists in staging but not prod. secret not found in prod while staging has a manual copy.
- Wrong: The image is broken. The container was never created.
- Wrong: RBAC blocks reading the secret. That gives forbidden.
- Wrong: The secret value is wrong. It does not exist at all.

**Fix.**

- **Right:** Declare stripe-keys as an ExternalSecret in both environments, synced before the deployment. The secret exists wherever the deployment does.
- Wrong: Copy the staging secret into prod. Prod gets staging keys.
- Wrong: Mark the reference optional. The app starts without its keys.
- Wrong: Restart the pods. The secret is still missing.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new secret reference created by hand only in staging. | Secrets were created manually per environment. | Anything a deployment references must be declared with it. |

**In plain words.** A pod can read passwords from a Kubernetes Secret. If the deploy file points to a Secret that does not exist in that namespace, Kubernetes cannot build the container and stops with a config error.

**Step by step.**

1. A developer creates a stripe-keys secret in staging by hand
2. The deployment references stripe-keys
3. Prod has no such secret
4. New prod pods fail with CreateContainerConfigError
5. The team adds an ExternalSecret for both environments

**Key terms.** CreateContainerConfigError: A pod state when Kubernetes cannot assemble the container config ExternalSecret: A resource that syncs a secret from an external store

**What you see.** New pods show CreateContainerConfigError. The previous version is fine.

**Why it happens.** The new manifest references a Secret that was created in staging by hand but never in prod.

**How to confirm it.** kubectl describe pod shows secret not found with the name.

**Going deeper (advanced).** Optional references avoid the error but may hide misconfiguration. Validate that referenced Secrets exist as part of the deploy, or deploy the ExternalSecret in an earlier sync wave than the Deployment.

**Fix now.** Create the secret in the namespace from the secret manager, then let the rollout continue.

**Fix for good.** Manage secrets with an operator such as External Secrets from a secret store, declared in the same repository as the deployment.

**Trade-offs.** Secret operators add a component. Hand-created secrets drift between environments.

> **Say it in an interview.** CreateContainerConfigError usually means a referenced Secret or ConfigMap is missing. I declare secrets alongside the deployment through a secret operator.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20missing-secret-ref).

---

## IaC and config management

<a id="tf-access-denied"></a>
### Terraform apply fails with AccessDenied for the pipeline role

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.358 ##[group]Run terraform apply -auto-approve tfplan
  2 09:12:03.543 terraform apply -auto-approve tfplan
  3 09:12:04.443 shell: /usr/bin/bash -e {0}
  4 09:12:05.219 ##[endgroup]
  5 09:12:05.431 aws_sqs_queue.events: Creating...
  6 09:12:05.491 ╷
  7 09:12:05.550 │ Error: creating SQS Queue (orders-events): operation error SQS: CreateQueue, https response error StatusCode: 403, api error AccessDenied: User: arn:aws:sts::111122223333:assumed-role/ci-terraform/gha is not authorized to perform: sqs:createqueue on resource: arn:aws:sqs:eu-west-1:111122223333:orders-events
  8 09:12:06.086 ╵
  9 09:12:06.681 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The ci-terraform role lacks sqs:CreateQueue for the new queue. The error names the role, action and resource.
- Wrong: The queue name is invalid. Name errors are validation errors, not 403.
- Wrong: The plan file is stale. Apply reached the API and was denied.
- Wrong: The region is wrong. The ARN shows the intended region.

**Fix.**

- **Right:** Add the SQS actions the module needs to the ci-terraform role through a reviewed change. Apply can create the queue with least privilege.
- Wrong: Attach AdministratorAccess to the pipeline role. Any pipeline compromise owns the account.
- Wrong: Create the queue by hand and import it later. Drift and manual steps.
- Wrong: Retry the apply. Permissions do not change.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change that introduced a new resource type. | The pipeline role's permissions did not evolve with the infrastructure. | Least privilege means updating privileges on purpose when needs change. |

**In plain words.** The pipeline uses a cloud identity with a list of allowed actions. When you add something new, like a message queue, the identity may not be allowed to create it. The cloud refuses with AccessDenied and names the missing action.

**Step by step.**

1. A pull request adds an SQS queue
2. Plan succeeds because it only reads
3. Apply calls sqs CreateQueue
4. The pipeline role lacks that action
5. The team adds the action to the role in code

**Key terms.** IAM role: A cloud identity with a set of permissions AccessDenied: The error when an identity lacks permission for an action

**What you see.** terraform apply in CI fails creating a new resource type with AccessDenied. Plans worked and older resources apply fine.

**Why it happens.** The pipeline role has permissions for the resource types it managed before. The change adds a new type, and the role lacks the create action for it.

**How to confirm it.** The error names the action and the role. Cloud policy simulators confirm the missing permission.

**Going deeper (advanced).** Plans may also fail with AccessDenied on read calls for new types. Some services need extra actions such as tagging or passing a role. IAM Access Analyzer can generate a policy from CloudTrail activity in a test account.

**Fix now.** Add the specific actions to the pipeline role through its own reviewed change.

**Fix for good.** Manage the pipeline role in code next to the infrastructure. Review permission changes when new resource types are introduced.

**Trade-offs.** Granting admin to the pipeline removes friction and makes any pipeline compromise a full account compromise.

> **Say it in an interview.** The error names the missing action. I add exactly that action to the pipeline role in code, nothing broader.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20tf-access-denied).

<a id="tf-import-existing"></a>
### Terraform fails because the resource already exists

*Pipeline console.* GitLab CI, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.791 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.139 Preparing the "docker" executor
  3 09:12:04.287 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.791 Executing "step_script" stage of the job script
  5 09:12:05.239 $ terraform apply -auto-approve
  6 09:12:06.019 aws_s3_bucket.assets: Creating...
  7 09:12:06.361 Error: creating S3 Bucket (acme-assets-staging): operation error S3: CreateBucket, https response error StatusCode: 409, BucketAlreadyOwnedByYou: Your previous request to create the named bucket succeeded and you already own it.
  8 09:12:06.384 terraform state list | grep assets -> (no match)
  9 09:12:07.009 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The bucket exists in the account but not in Terraform state. BucketAlreadyOwnedByYou and no state entry.
- Wrong: Another company owns the bucket name. The message says you already own it.
- Wrong: The pipeline role lacks permissions. That would be 403 AccessDenied.
- Wrong: The state file is corrupted. State is valid, it just lacks this resource.

**Fix.**

- **Right:** Add an import block for aws_s3_bucket.assets and apply until the plan is clean. Terraform adopts the bucket without recreating it.
- Wrong: Delete the bucket and let Terraform create it. Loses the assets.
- Wrong: Rename the bucket in code. Creates a second bucket and leaves the first unmanaged.
- Wrong: Remove the bucket from code. Stays unmanaged.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Codifying a resource that was made by hand. | State did not know about an existing resource. | Bring existing things into state before you manage them. |

**In plain words.** Terraform keeps a list of what it manages. If something was made by hand and you add it to your code, Terraform thinks it must create it. The cloud says it already exists. You need to tell Terraform it already has it, called importing.

**Step by step.**

1. An S3 bucket was created in the console a year ago
2. A pull request adds it to Terraform
3. Apply tries to create the bucket
4. AWS says you already own it
5. The team adds an import block and re-plans

**Key terms.** terraform import: Adding an existing resource to Terraform state Import block: Declarative import in code, reviewed like any change

**What you see.** Apply fails with BucketAlreadyOwnedByYou or EntityAlreadyExists for a resource that was created by hand before Terraform managed it.

**Why it happens.** The resource exists in the cloud but not in Terraform state. Terraform tries to create it and the API refuses.

**How to confirm it.** The error says the resource already exists. terraform state list does not include the address.

**Going deeper (advanced).** After import, the plan often shows differences because the code does not match all settings. Adjust code until the plan is empty before applying. Terraform can generate config for imported resources as a starting point.

**Fix now.** Import the resource into state, then plan again and check for no changes.

**Fix for good.** Use import blocks in code so imports are reviewed. Avoid creating managed resources by hand.

**Trade-offs.** Deleting and recreating avoids import work and loses data or causes downtime.

> **Say it in an interview.** Already exists means reality has it and state does not. I import with an import block and check that the plan is clean.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20tf-import-existing).

<a id="tf-cycle"></a>
### Terraform reports a dependency cycle

*Pipeline console.* GitHub Actions, fails at Lint.

<details><summary>Failing log</summary>

```text
  1 09:12:03.121 ##[group]Run terraform plan -out tfplan
  2 09:12:03.798 terraform plan -out tfplan
  3 09:12:04.095 shell: /usr/bin/bash -e {0}
  4 09:12:04.785 ##[endgroup]
  5 09:12:05.425 Error: Cycle: aws_security_group.app, aws_security_group.db
  6 09:12:05.688 modules/network/sg.tf:4  ingress { security_groups = [aws_security_group.db.id] }
  7 09:12:05.908 modules/network/sg.tf:21 ingress { security_groups = [aws_security_group.app.id] }
  8 09:12:06.604 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The app and db security groups reference each other in inline rules. The cycle lists both and each ingress references the other.
- Wrong: The provider has a bug. Cycles are a graph error from Terraform core.
- Wrong: The state is locked. Locks give a lock error.
- Wrong: The VPC does not exist. Planning never reached the API.

**Fix.**

- **Right:** Remove inline cross rules and add separate security group rule resources. The groups can be created first and rules after.
- Wrong: Add depends_on between them. Adds another edge to the loop.
- Wrong: Apply with -target in two steps. A one-time hack that breaks again.
- Wrong: Merge both groups into one. Removes the separation you wanted.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Adding a rule that lets the database group allow the app group and vice versa. | Inline references created a circular dependency. | Dependencies should point one way. |

**In plain words.** Terraform builds things in order, based on what depends on what. If A needs B to exist first and B needs A to exist first, there is no possible order. Terraform stops and shows the loop.

**Step by step.**

1. The app security group allows traffic from the db group inline
2. The db group allows traffic from the app group inline
3. Each needs the other's ID to be created
4. Terraform detects a cycle
5. The team moves rules into separate resources

**Key terms.** Dependency graph: The order Terraform derives from references Cycle: A loop in the graph with no valid order

**What you see.** terraform plan fails with Error: Cycle listing security groups that reference each other.

**Why it happens.** Two security groups each have an inline rule that references the other. Terraform cannot decide which to create first.

**How to confirm it.** The error lists the resources in the cycle.

**Going deeper (advanced).** terraform graph shows the graph and can be rendered with dot. Cycles also appear with module outputs that feed each other or with depends_on loops. The aws_vpc_security_group_ingress_rule resource exists precisely to avoid inline cross references.

**Fix now.** Move the cross-references into separate security group rule resources.

**Fix for good.** Prefer separate rule resources for cross-references and design modules with one-way dependencies.

**Trade-offs.** Separate rule resources mean more objects but no cycles.

> **Say it in an interview.** A Terraform cycle means A needs B and B needs A at create time. I break it with separate rule resources.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20tf-cycle).

<a id="tf-provider-upgrade-break"></a>
### Provider major upgrade breaks the plan

*Pipeline console.* GitHub Actions, fails at Lint.

<details><summary>Failing log</summary>

```text
  1 09:12:03.621 ##[group]Run terraform plan
  2 09:12:04.467 terraform plan
  3 09:12:05.062 shell: /usr/bin/bash -e {0}
  4 09:12:05.760 ##[endgroup]
  5 09:12:06.417 .terraform.lock.hcl: hashicorp/aws 5.82.2 -> 6.2.0
  6 09:12:06.986 Error: Unsupported argument
  7 09:12:07.489   on s3.tf line 12, in resource "aws_s3_bucket" "logs":
  8 09:12:07.799   12:   acl = "log-delivery-write"
  9 09:12:08.487 An argument named "acl" is not expected here.
 10 09:12:08.545 versions.tf: aws = ">= 4.0"
 11 09:12:09.463 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The loose constraint let the lockfile jump to provider 6, which removed the acl argument. Lockfile moved majors and the argument is unsupported.
- Wrong: s3.tf has a typo. acl worked for years with the old provider.
- Wrong: Terraform core is too old. The error is about a provider argument.
- Wrong: The bucket was deleted. Plan failed before reading resources.

**Fix.**

- **Right:** Constrain aws to ~> 5.82, restore the lockfile and plan the major upgrade separately. Plans work and the upgrade is deliberate.
- Wrong: Delete the acl line. Changes bucket behaviour without review.
- Wrong: Delete the lockfile. Picks the newest again.
- Wrong: Run with -lock=false. Unrelated to versions.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A lockfile refresh that picked up a new major. | The version constraint allowed breaking upgrades. | Version constraints should match how much change you can absorb. |

**In plain words.** Terraform uses plugins called providers to talk to clouds. A big new version can rename or remove settings. If your rules allow any newer version, one day you get the big change and your code no longer fits.

**Step by step.**

1. versions.tf says aws >= 4.0
2. Someone runs terraform init -upgrade
3. The lockfile moves to provider 6
4. An argument removed in 5 now fails
5. The team pins to 5 and plans the upgrade

**Key terms.** Provider: A Terraform plugin for one API Version constraint: A rule like ~> 5.0 that limits allowed versions

**What you see.** After a lockfile update, plan fails with 'Unsupported argument' for an argument that worked for years.

**Why it happens.** A major provider release removed or moved arguments. The lockfile update pulled the new major because the version constraint allowed it.

**How to confirm it.** Compare provider versions in the lockfile diff. Read the provider upgrade guide for the removed argument.

**Going deeper (advanced).** The pessimistic constraint ~> 5.40 allows patch and minor updates within 5. Run plans for every environment in the upgrade pull request and check for unexpected diffs, not only errors. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Pin the provider to the previous major and re-plan.

**Fix for good.** Constrain providers to a major version. Upgrade majors in a dedicated pull request following the upgrade guide.

**Trade-offs.** Staying on old majors misses fixes. Planned upgrades keep it manageable.

> **Say it in an interview.** Provider majors break arguments. I constrain to a major and upgrade deliberately with the guide.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20tf-provider-upgrade-break).

<a id="ansible-not-idempotent"></a>
### Ansible playbook is not idempotent and changes every run

*Pipeline console.* Jenkins, fails at Integration tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.254 [Pipeline] stage
  2 09:12:03.544 [Pipeline] { (Integration tests)
  3 09:12:04.112 [Pipeline] sh
  4 09:12:04.241 + molecule test
  5 09:12:04.986 INFO     Running default > idempotence
  6 09:12:05.855 TASK [nginx : add gzip setting] ************ changed: [instance]
  7 09:12:06.157 RUNNING HANDLER [nginx : restart nginx] **** changed: [instance]
  8 09:12:06.956 CRITICAL Idempotence test failed because of the following tasks:
  9 09:12:07.647 *  => nginx : add gzip setting
 10 09:12:08.200 tasks/main.yml: shell: echo "gzip on;" >> /etc/nginx/conf.d/app.conf
 11 09:12:08.758 [Pipeline] }
 12 09:12:08.817 ERROR: script returned exit code 2
 13 09:12:09.063 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The task appends with shell echo so it changes the file on every run. Idempotence failed on the echo task.
- Wrong: nginx is broken. The restart succeeded.
- Wrong: Molecule is misconfigured. It correctly ran the playbook twice.
- Wrong: The handler is wrong. The handler only runs because the task changes.

**Fix.**

- **Right:** Use lineinfile or a template for the gzip setting. The second run reports no changes.
- Wrong: Add changed_when: false. Hides that the file grows each run.
- Wrong: Remove the restart handler. Real config changes stop applying.
- Wrong: Skip the idempotence step. Every run keeps restarting nginx.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A quick fix written with shell and echo. | Tasks described actions, not desired state. | Describe the end state, not the steps. |

**In plain words.** Configuration tools like Ansible should make a server look a certain way and then do nothing if it already looks right. If a task always does something, every run changes the server and restarts services for no reason.

**Step by step.**

1. A task appends a setting with echo to a config file
2. Each run adds the line again
3. Ansible marks the task changed
4. The handler restarts the service every run
5. Molecule's idempotence test catches it

**Key terms.** Idempotent: Running it again changes nothing if the state is already correct Handler: An Ansible task that runs when notified by a change

**What you see.** Every playbook run reports changed for the same tasks and restarts the service, even with no config change.

**Why it happens.** Tasks use shell commands that always run, such as appending a line with echo, instead of modules that check state. Handlers restart the service on every change.

**How to confirm it.** Run the playbook twice. The second run should report zero changes.

**Going deeper (advanced).** changed_when false hides changes rather than fixing them, so use it only for read-only commands. Check mode with diff shows what would change. Molecule's idempotence step is a cheap guard in CI. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Replace shell tasks with modules like lineinfile or template.

**Fix for good.** Add an idempotence check in CI with Molecule that runs twice and fails on changes.

**Trade-offs.** Modules sometimes lack an option you need. Use creates or changed_when with shell when you must.

> **Say it in an interview.** A playbook should converge. I test idempotence by running twice in CI and expecting no changes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ansible-not-idempotent).

<a id="ansible-wrong-inventory"></a>
### Ansible ran against the wrong hosts

*Pipeline console.* GitLab CI, fails at Deploy staging.

<details><summary>Failing log</summary>

```text
  1 09:12:03.745 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:03.963 Preparing the "docker" executor
  3 09:12:03.988 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:04.082 Executing "step_script" stage of the job script
  5 09:12:04.738 $ ansible-playbook -i inventories/ site.yml --limit web
  6 09:12:05.551 PLAY RECAP *********************************************************
  7 09:12:06.308 web-stg-01 : ok=14 changed=3 unreachable=0 failed=0
  8 09:12:07.127 web-prod-01 : ok=14 changed=3 unreachable=0 failed=0
  9 09:12:08.035 web-prod-02 : ok=14 changed=3 unreachable=0 failed=0
 10 09:12:08.695 guard: hosts outside environment "staging" were modified: web-prod-01, web-prod-02
 11 09:12:08.813 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The pipeline passed the whole inventories directory so the web group merged staging and prod hosts. The recap includes prod hosts and -i points at the directory.
- Wrong: The prod hosts were mislabelled as staging. Their names and inventory file are prod.
- Wrong: --limit web is wrong. It limited to web, which now spans both environments.
- Wrong: Ansible has a bug. Merging inventories is documented behaviour.

**Fix.**

- **Right:** Use one inventory per environment and separate credentials so staging runs cannot reach prod. The wrong target is unreachable.
- Wrong: Rename the prod group. The next shared name causes the same thing.
- Wrong: Add a confirmation prompt. People click yes.
- Wrong: Run playbooks only from laptops. Less control and audit.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Passing the inventory directory instead of one file. | Inventories were merged and credentials allowed access to every environment. | Make the wrong target unreachable. Unlikely is not enough. |

**In plain words.** Ansible's inventory is the list of servers to change. If you give it all the lists at once, a group name like web can include production machines too. A staging run then touches production.

**Step by step.**

1. Inventories live in inventories/staging and inventories/prod
2. The pipeline passes -i inventories/
3. Both define a web group
4. Ansible merges both groups into one
5. The staging run changes prod web servers

**Key terms.** Inventory: The list of hosts and groups Ansible manages Play recap: The summary of changes per host at the end of a run

**What you see.** A staging playbook run changed production hosts. The inventory group name matched in both files.

**Why it happens.** The pipeline passed a directory of inventories, so the web group included hosts from staging and prod files.

**How to confirm it.** The play recap lists prod host names. ansible-inventory --graph shows merged groups.

**Going deeper (advanced).** Use --limit and assert tasks that check an environment variable on each host. ssh credentials per environment through a vault or certificate authority block cross-environment access. Dry runs with --check --diff in the pipeline make targets visible before changes.

**Fix now.** Stop runs and revert changes on prod hosts.

**Fix for good.** One inventory per environment, separate credentials per environment and a check that refuses if hosts outside the target environment appear.

**Trade-offs.** Separate credentials add setup. They make the wrong-environment mistake impossible.

> **Say it in an interview.** Inventory scope is blast radius. I separate inventories and credentials per environment.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ansible-wrong-inventory).

<a id="cfn-update-rollback-failed"></a>
### CloudFormation stack stuck in UPDATE_ROLLBACK_FAILED

*Pipeline console.* GitHub Actions, fails at Deploy prod.

<details><summary>Failing log</summary>

```text
  1 09:12:03.613 ##[group]Run aws cloudformation deploy --stack-name orders-api --template-file out.yaml
  2 09:12:03.876 aws cloudformation deploy --stack-name orders-api --template-file out.yaml
  3 09:12:04.426 shell: /usr/bin/bash -e {0}
  4 09:12:05.041 ##[endgroup]
  5 09:12:05.377 An error occurred (ValidationError) when calling the CreateChangeSet operation: Stack:arn:aws:cloudformation:eu-west-1:111122223333:stack/orders-api is in UPDATE_ROLLBACK_FAILED state and can not be updated.
  6 09:12:05.944 last events: OrdersFunctionVersion UPDATE_FAILED: Function not found: arn:aws:lambda:...:function:orders-api:41
  7 09:12:06.286 CloudTrail: DeleteFunction version 41 by user ops-admin (console) 2 days ago
  8 09:12:06.916 ##[error]Process completed with exit code 254.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The rollback failed because a Lambda version the stack owned was deleted by hand. Rollback cannot find version 41 deleted from the console.
- Wrong: The template is invalid. The deploy was refused because of stack state.
- Wrong: The pipeline role lacks permissions. The error is a state validation error.
- Wrong: CloudFormation is down. It answered with a precise state.

**Fix.**

- **Right:** Continue the update rollback, skipping only the deleted version after confirming it is unused, then deploy and block console changes. The stack recovers and drift is prevented.
- Wrong: Delete the whole stack. Deletes the service.
- Wrong: Retry the deploy. The stack state blocks it.
- Wrong: Create a new stack with another name. Two stacks own similar resources.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A failed update on a stack with a manually deleted resource. | Resources owned by the stack were changed outside it. | Infrastructure owned by code should only be changed by code. |

**In plain words.** CloudFormation updates many cloud resources together and undoes them if something fails. If someone changed one of those resources by hand, the undo can fail too. The stack then gets stuck until a person sorts it out.

**Step by step.**

1. Someone deletes a Lambda version by hand
2. A stack update fails for another reason
3. CloudFormation tries to roll back to the deleted version
4. The rollback itself fails
5. The stack is stuck in UPDATE_ROLLBACK_FAILED

**Key terms.** Stack: A set of resources managed together by CloudFormation Continue update rollback: An operation to finish a stuck rollback

**What you see.** Deploys fail because the stack is in UPDATE_ROLLBACK_FAILED. No update can run.

**Why it happens.** An update failed, CloudFormation tried to roll back, and the rollback itself failed because a resource was changed or deleted outside the stack.

**How to confirm it.** Stack events show the rollback failure and the resource that could not be restored.

**Going deeper (advanced).** ContinueUpdateRollback accepts ResourcesToSkip, which marks resources as rolled back without touching them. Stack policies and SCPs can deny direct changes to stack resources. Drift detection shows manual changes before they cause this.

**Fix now.** Fix or recreate the drifted resource, then continue update rollback, skipping resources only if you understand the effect.

**Fix for good.** Block manual changes to stack resources, run drift detection and keep stacks small.

**Trade-offs.** Skipping resources in continue-rollback gets you unstuck and can leave state out of sync.

> **Say it in an interview.** UPDATE_ROLLBACK_FAILED usually means someone changed a resource by hand. I fix the resource, continue the rollback and stop manual changes.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20cfn-update-rollback-failed).

<a id="packer-ami-fails"></a>
### Packer AMI build fails on a provisioning step

*Pipeline console.* Jenkins, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.408 [Pipeline] stage
  2 09:12:03.530 [Pipeline] { (Build)
  3 09:12:04.084 [Pipeline] sh
  4 09:12:04.504 + packer build -var-file=prod.pkrvars.hcl base.pkr.hcl
  5 09:12:04.553 ==> amazon-ebs.base: Provisioning with shell script: scripts/upgrade.sh
  6 09:12:05.273     amazon-ebs.base: Configuration file '/etc/ssh/sshd_config'
  7 09:12:06.176     amazon-ebs.base:  ==> Modified (by you or by a script) since installation.
  8 09:12:06.964    amazon-ebs.base: *** sshd_config (Y/I/N/O/D/Z) [default=N] ? dpkg: error processing package openssh-server (--configure): end of file on stdin at conffile prompt
  9 09:12:07.691 ==> amazon-ebs.base: Script exited with non-zero exit status: 100
 10 09:12:08.478 [Pipeline] }
 11 09:12:08.603 ERROR: script returned exit code 1
 12 09:12:09.403 Finished: FAILURE
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** apt hit an interactive config prompt for sshd_config and the non-interactive build could not answer. dpkg failed at the conffile prompt.
- Wrong: The AWS credentials expired. The build launched and provisioned the instance.
- Wrong: openssh-server is broken upstream. It needs a config decision, not a fix.
- Wrong: The instance ran out of disk. The error is end of file on stdin.

**Fix.**

- **Right:** Set DEBIAN_FRONTEND=noninteractive and dpkg force-confold options in the script. The upgrade completes without prompts.
- Wrong: Remove the upgrade step. Images miss security updates.
- Wrong: Retry nightly until it passes. It prompts every time.
- Wrong: Build images by hand. Loses reproducibility.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An upstream package that added an interactive prompt. | Provisioning assumed no prompts and the source image was not pinned. | Automation must never wait for a human answer. |

**In plain words.** Packer builds machine images by starting a temporary server, running setup scripts and saving it. If a setup command stops to ask a question, nobody answers, and the build fails.

**Step by step.**

1. Packer starts from the latest base image
2. The script runs apt-get upgrade
3. A package asks whether to keep a modified config file
4. No answer arrives and the step fails
5. The team sets non-interactive options and pins the base

**Key terms.** Packer: A tool that builds machine images from templates Golden image: A prebuilt machine image used for all servers

**What you see.** The nightly golden image build fails with a provisioner error. Instances launched from the old image are fine.

**Why it happens.** The shell provisioner runs apt-get upgrade non-interactively but a package now asks a configuration question, so the command waits and fails, or the base AMI filter now matches a new image with a different default user.

**How to confirm it.** Read the provisioner output before the failure. Check which source AMI was selected.

**Going deeper (advanced).** DEBIAN_FRONTEND=noninteractive plus dpkg options force-confdef and force-confold handle config prompts. Use source_ami_filter with an owner and exact name or an SSM parameter for a known image. Build images through the same pipeline and promotion rules as containers.

**Fix now.** Set non-interactive frontends and pin the source AMI, then rebuild.

**Fix for good.** Pin source images by ID or owner and name, test images with a smoke launch and keep the last good image available.

**Trade-offs.** Pinned source images need updates. A filter for most recent drifts silently.

> **Say it in an interview.** Golden image builds are pipelines too. I pin sources, make provisioning non-interactive and smoke test the image.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20packer-ami-fails).

<a id="terraform-state-drift"></a>
### Real infrastructure drifts away from the Terraform code

*Delivery metrics.* Failure: Console changes leave the real infrastructure different from the code. Fix: Scheduled drift detection with alerts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manual change in the cloud console. | Infrastructure could be changed outside the pipeline and nothing compared reality with code. | If the code is the source of truth, check that reality agrees. |

**In plain words.** Infrastructure as code means your servers, networks and settings are described in files. The files are the plan. If someone changes the real thing by hand, the plan and the real thing disagree. The next time the tool runs, it may undo that hand change without warning.

**Step by step.**

1. Infrastructure is managed with Terraform.
2. During an incident, someone raises a timeout in the console.
3. The change is never written into the code.
4. Weeks later, someone applies an unrelated change.
5. The plan includes resetting the timeout and nobody reads it closely.
6. The apply runs and the old incident comes back.
7. The team adds daily drift detection and console guardrails.

**Key terms.** Drift: A difference between the real infrastructure and its code. Plan: Terraform's preview of what an apply would change. Import: Bringing an existing resource under Terraform management.

**What you see.** A routine apply wants to change things nobody touched. A security group rule disappears, a timeout is reset, and a service breaks after an unrelated change.

**Why it happens.** When people change infrastructure in the console or with scripts, the real state no longer matches the code. Terraform sees the difference on the next plan and tries to put things back. If nobody notices, the next apply silently undoes someone's emergency fix or applies an old setting.

**How to confirm it.** Run plan on a schedule with no code changes. Any diff is drift. Cloud audit logs show who changed the resource outside the pipeline.

**Going deeper (advanced).** Terraform's refresh-only plan shows drift without proposing changes. Platforms like Terraform Cloud and open tools can schedule drift checks. Not all attributes are tracked, so drift in unmanaged settings is invisible. Tag resources with the repository that owns them so you can find the code for any resource you see in the console.

**Fix now.** Read the plan carefully. Import or codify the manual change if it should stay, or revert it if it should not.

**Fix for good.** Run drift detection daily and alert on any diff. Restrict console write access in prod. Require that emergency changes get a follow-up pull request within a day.

**Trade-offs.** Locking down the console slows emergency response. Keep a break-glass role with alerts instead of leaving write access open to everyone.

> **Say it in an interview.** Drift means the code is lying. I run plan on a schedule, alert on any diff, restrict console writes and require a pull request for every emergency change.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20terraform-state-drift).

<a id="terraform-state-lock"></a>
### A stuck state lock blocks every infrastructure change

*Delivery metrics.* Failure: A crashed apply left the Terraform state locked. Fix: Lock timeouts, a runbook and owned state.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A Terraform run that crashed while holding the lock. | One large state with runs from many places and no runbook for stuck locks. | Every lock needs an owner and a documented way to break it safely. |

**In plain words.** Terraform keeps a file that records what it built, called the state. While it works, it locks the file so nobody else changes it at the same time. If a run crashes, the lock can stay behind like a key left in a door from the inside. Nobody else can get in until someone safely removes it.

**Step by step.**

1. A CI job starts a Terraform apply and takes the state lock.
2. The runner is killed halfway through.
3. The lock is never released.
4. Every later plan and apply fails with a lock error.
5. An urgent change waits while people argue about force-unlock.
6. Someone confirms the old job is dead and runs force-unlock.
7. The team writes a runbook and splits the state.

**Key terms.** State file: Terraform's record of the resources it manages. State lock: A lock that stops two runs from changing state at once. Force-unlock: Removing a lock by hand, safe only when the holder is gone.

**What you see.** Every plan and apply fails with 'error acquiring the state lock'. An urgent infrastructure fix cannot be applied.

**Why it happens.** Terraform locks the state while it works so two runs do not corrupt it. If a run crashes or a runner is killed, the lock may stay. Everyone else waits. People are rightly scared to force-unlock, because if the other run is still alive, state can be corrupted.

**How to confirm it.** Lock errors that name the lock ID, who holds it and when. The holding run is no longer active in CI.

**Going deeper (advanced).** Remote backends such as S3 with a lock table, or a managed backend, hold the lock. Large monolithic states make lock contention and blast radius worse, so split by service and environment. Tools such as Atlantis or managed runners serialise runs per workspace, which removes most lock fights and gives each lock a visible owner.

**Fix now.** Confirm the holding run is dead, then force-unlock with the lock ID. Run a plan to check state is sane.

**Fix for good.** Run Terraform only from CI, not laptops, so every lock has a traceable owner. Set lock timeouts so runs wait a bit instead of failing at once. Write a runbook for stuck locks. Split large states so one lock blocks less.

**Trade-offs.** Force-unlock is dangerous if used casually. The runbook must include checking that the holder is gone.

> **Say it in an interview.** A stuck state lock is a safety feature that outlived its owner. Before force-unlock I check that the run holding it is really dead.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20terraform-state-lock).

<a id="plan-replaces-resource"></a>
### A small change in the plan means destroy and recreate

*Delivery metrics.* Failure: Renaming one attribute forces the database to be replaced. Fix: Plan review with a guard that blocks destroy or replace.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change to an attribute that cannot be updated in place. | Plans were reviewed by eye and nothing machine-checked destructive actions. | Read the plan for what it removes first. |

**In plain words.** Some settings on cloud resources cannot be changed. To change them, Terraform deletes the old resource and makes a new one. For a web server that is fine. For a database it means the data is gone. The preview says so, but in a long preview it is easy to miss.

**Step by step.**

1. An engineer renames a database resource in the code.
2. The plan shows the database will be replaced.
3. The line is one among many and the reviewer misses it.
4. The apply deletes the old database and creates an empty one.
5. The app fails because its data is gone.
6. The team restores from backup and adds a destroy guard.

**Key terms.** Forces replacement: Terraform's note that a change needs destroy and recreate. prevent_destroy: A lifecycle setting that makes Terraform refuse to destroy a resource. Stateful resource: A resource that holds data, such as a database or volume.

**What you see.** An apply to rename a database instance runs. The plan said '1 to destroy, 1 to add'. The database is now empty and the app is down.

**Why it happens.** Some attributes cannot be changed in place. Changing them forces Terraform to destroy the resource and create a new one. In a long plan, the replace line is easy to miss. For stateful resources like databases or volumes, replacement means data loss.

**How to confirm it.** Plan output that marks a resource with forces replacement. Cloud events showing deletion of a stateful resource.

**Going deeper (advanced).** Machine-readable plan output can be checked with policy tools such as OPA or Sentinel for delete actions on chosen resource types. The moved block lets you rename resources in code without a replace. create_before_destroy helps for stateless resources but not for unique names or data. Snapshots before risky applies give you a quick restore point.

**Fix now.** Restore from the latest backup or snapshot. Stop further applies.

**Fix for good.** Add a policy that fails any plan which destroys or replaces stateful resources unless explicitly approved. Use prevent destroy lifecycle settings on critical resources. Show a summary of destructive actions at the top of every plan review.

**Trade-offs.** Guards block some legitimate replacements. Use an explicit override with a second reviewer.

> **Say it in an interview.** The scariest line in a plan is 'must be replaced'. I block destroy and replace of stateful resources by policy, add prevent destroy and surface destructive actions at the top of reviews.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20plan-replaces-resource).

<a id="module-upgrade-defaults"></a>
### A module upgrade quietly changes a default

*Delivery metrics.* Failure: A floating module version changes a default setting. Fix: Pin module and provider versions and read changelogs.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new module release with a changed default. | Unpinned module versions and reliance on defaults for important settings. | Pin what you depend on and be explicit about what matters. |

**In plain words.** A Terraform module is a reusable recipe for infrastructure. If you always use the newest version, you get whatever the author changed. Sometimes they change a default value, like a timeout. You did not change anything, but your infrastructure does.

**Step by step.**

1. The team uses a public module with no version pin.
2. The author releases a version with a new default timeout.
3. The next init downloads the new version.
4. A plan for an unrelated change also changes the timeout.
5. The reviewer approves without noticing.
6. Long-running client calls start failing.
7. The team pins module versions and sets timeouts explicitly.

**Key terms.** Module: A reusable package of Terraform resources. Provider: A plugin that talks to a cloud or service API. Dependency lockfile: Terraform's record of exact provider versions.

**What you see.** A plan for a tiny change also modifies load balancer timeouts and encryption settings. After apply, some clients fail.

**Why it happens.** If a module is referenced without a pinned version, the next init can fetch a new one. Module authors sometimes change defaults between versions. Every caller that did not set the value explicitly inherits the new default on their next apply.

**How to confirm it.** Plan diffs on attributes nobody changed. A changed module version in the init output or lockfile.

**Going deeper (advanced).** Terraform's lockfile covers providers but not modules, so modules need explicit version constraints. Registry modules support version ranges. Private module registries let a platform team publish vetted modules with changelogs. Run a plan in CI for every module upgrade pull request against each environment before merging.

**Fix now.** Pin the module to the previous version and re-plan.

**Fix for good.** Pin module and provider versions. Commit the dependency lockfile. Upgrade on purpose, read the changelog and review the plan. Set important values explicitly instead of relying on defaults.

**Trade-offs.** Pinning means you must schedule upgrades. A bot that opens upgrade pull requests keeps it manageable.

> **Say it in an interview.** Defaults are part of a module's API. I pin versions, upgrade deliberately and set important values explicitly so a new default cannot surprise me.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20module-upgrade-defaults).

<a id="manual-hotfix-overwritten"></a>
### The next apply overwrites last night's manual hotfix

*Delivery metrics.* Failure: An emergency console fix is reverted by a routine apply. Fix: Detect drift and codify every emergency change.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A routine apply after an emergency manual fix. | The fix lived only in the live system and the code still described the old state. | An emergency fix is not done until it is in the code. |

**In plain words.** In an emergency, someone fixes a setting directly in the cloud console. Terraform does not know about it. The next time anyone runs Terraform, it sees the setting is different from the code and puts it back, so the problem returns.

**Step by step.**

1. An incident is fixed at night by raising a limit in the console.
2. Everyone goes to bed relieved.
3. In the morning, another engineer applies an unrelated change.
4. The plan includes lowering the limit back to the code value.
5. The apply runs and the incident returns.
6. The team adds 'fix is in code' to the incident checklist.

**Key terms.** Console change: A change made by hand in the cloud provider's web interface. Reconcile: Make the real state match the desired state. Follow-up: An action item that must be done after an incident.

**What you see.** An incident from last night comes back exactly as before. The fix was a setting changed in the console. This morning someone applied Terraform for an unrelated reason.

**Why it happens.** Terraform makes reality match the code. A fix that lives only in reality is treated as drift and reverted. The person applying had no reason to know about it.

**How to confirm it.** Plan output that reverts a recently changed attribute. Audit logs that show the manual change and then the revert.

**Going deeper (advanced).** Some teams use a lifecycle ignore_changes block for attributes that are tuned at runtime, such as autoscaling desired counts, so Terraform does not fight the autoscaler. Use it narrowly, because ignored attributes are invisible to review. For GitOps systems the same pattern applies, with self-heal undoing manual kubectl edits.

**Fix now.** Reapply the fix in code and apply it through the pipeline.

**Fix for good.** Every manual change gets a pull request within a day. Drift detection alerts on any manual change. Post-incident checklists include 'is the fix in code'.

**Trade-offs.** Writing the change as code during an incident takes longer. Doing it the next morning is a good compromise as long as drift detection guards the gap.

> **Say it in an interview.** A fix that is not in code will be undone by the next apply. I require a follow-up pull request for every console change and alert on drift until it lands.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20manual-hotfix-overwritten).

<a id="count-index-shift"></a>
### Removing one item from a list recreates everything after it

*Delivery metrics.* Failure: Resources indexed by position shift when an item is removed. Fix: Use for_each with stable keys instead of count.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Removing an item from the middle of a list. | Resource identity depended on list position. | Give things stable names, not seat numbers. |

**In plain words.** Imagine people in a queue known only by their position. If the third person leaves, the fourth becomes third, the fifth becomes fourth, and so on. Terraform's count works like that. Remove one item and everything after it looks like a different item, so Terraform rebuilds them.

**Step by step.**

1. Users are created with count from a list of names.
2. Someone removes the second name from the list.
3. Every user after it moves up one index.
4. The plan shows changes or replacements for most users.
5. If applied, access keys and permissions are recreated.
6. The team switches to for_each keyed by name.

**Key terms.** count: A Terraform argument that creates N copies addressed by number. for_each: A Terraform argument that creates one copy per key. moved block: Code that tells Terraform a resource changed address.

**What you see.** An engineer removes one user from a list. The plan wants to destroy and recreate most of the other users and their access.

**Why it happens.** With count, resources are addressed by position in a list. Removing an item shifts the positions of every item after it. Terraform sees different settings at each index and changes or replaces them, which can cut access or break dependent resources.

**How to confirm it.** A plan where a small list change touches many indexed resources. Resource addresses with numeric indexes.

**Going deeper (advanced).** The same issue appears with lists in many tools, such as positional Helm values or ordered config arrays. In Terraform, moved blocks are declarative and reviewable, unlike manual state mv commands. A CI check that fails on plans with many replacements from a small diff catches this class of mistake early.

**Fix now.** Do not apply. Add the item back or use state move commands to fix addresses.

**Fix for good.** Use for_each with stable string keys so each resource has a fixed address. Migrate existing count resources with moved blocks.

**Trade-offs.** Migrating from count to for_each takes careful state moves. Do it once, with a plan that shows no changes at the end.

> **Say it in an interview.** count ties identity to position, so removing an item shifts everything after it. I use for_each with stable keys and moved blocks to migrate.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20count-index-shift).

<a id="destroy-wrong-workspace"></a>
### Destroy runs in the production workspace by mistake

*Delivery metrics.* Failure: A cleanup meant for a test workspace targets prod. Fix: Policy as code that blocks destroy in prod.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A destroy command run with the wrong workspace selected. | Humans could run destructive commands against prod from a laptop. | Design so the wrong command in the wrong place fails safely. |

**In plain words.** A workspace in Terraform is like a folder for one environment. If you think you are in the test folder but are really in the production folder, a delete command deletes production. The fix is to make that command impossible against production from a normal laptop.

**Step by step.**

1. An engineer wants to clean up a test environment.
2. Their shell still has the prod workspace selected.
3. They run destroy and confirm without reading closely.
4. Production resources start being deleted.
5. Alerts fire and the run is stopped.
6. Restoring takes hours.
7. The team moves applies to CI and adds a destroy policy.

**Key terms.** Workspace: A separate state in Terraform, often one per environment. Policy as code: Rules written as code and checked by machine. Two-person rule: A control that needs two people to approve a risky action.

**What you see.** An engineer tears down a test environment from a laptop. Production resources begin disappearing.

**Why it happens.** Workspaces, profiles and directories look alike. A shell left pointing at prod, a wrong environment variable or a copied command is enough. Destroy does exactly what it is told.

**How to confirm it.** Cloud audit logs showing deletions by a human identity in prod. The terminal history of the person running the command.

**Going deeper (advanced).** Account-level separation is stronger than workspace separation, because prod credentials are simply not available on the laptop. Service control policies can deny deletes on critical resource types except from a pipeline role. Plan files can be signed and only signed plans applied. Compare with the AWS S3 2017 incident, where a mistyped input in an established playbook removed far more capacity than intended.

**Fix now.** Stop the run. Restore from backups and recreate from code.

**Fix for good.** Run applies only from CI. Use separate accounts and credentials for prod. Block destroy in prod by policy, with a two-person override. Show the target environment loudly in prompts and plans.

**Trade-offs.** Removing laptop applies slows down some experiments. Use separate sandbox accounts where people can do anything.

> **Say it in an interview.** Humans will eventually type the right command in the wrong place. I make prod applies CI-only, separate prod credentials and block destroy by policy.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20destroy-wrong-workspace).

<a id="provider-version-drift"></a>
### A new provider version changes how a resource is read

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A runner downloads a newer provider. | No committed provider lockfile, so every run could pick a different provider. | Tool versions are inputs. Pin them like dependencies. |

**In plain words.** Terraform uses plugins called providers to talk to clouds. Providers get new versions. If each run grabs the newest, the same code can produce a different plan from one day to the next. Pinning the version keeps runs predictable.

**Step by step.**

1. The repository has no committed provider lockfile.
2. A new provider version is released.
3. The next CI run downloads it.
4. The plan shows many unexpected changes.
5. Engineers waste time chasing changes they did not make.
6. The team commits the lockfile and schedules upgrades.

**Key terms.** Provider: A Terraform plugin for a specific API. Lockfile: A file recording exact versions and hashes. Breaking change: A change that requires users to update their code.

**What you see.** Plans that were clean yesterday now show changes on dozens of resources. Nothing in the code changed. The CI runner downloaded a new provider.

**Why it happens.** Providers translate code to cloud API calls. A new provider may read an attribute differently, add new defaults or deprecate fields. Without a lockfile, each run can use a different provider, so plans change between runs.

**How to confirm it.** Provider versions in the init output differ between runs. The dependency lockfile is missing or not committed.

**Going deeper (advanced).** The Terraform lockfile records provider hashes per platform, so runners on different operating systems need all relevant hashes. Provider mirrors make runs independent of the public registry. Major provider upgrades often come with state upgrades that cannot be undone, so back up state before upgrading.

**Fix now.** Pin the provider to the previous version and re-plan.

**Fix for good.** Commit the dependency lockfile. Upgrade providers through pull requests with plans for every environment. Read changelogs for breaking changes.

**Trade-offs.** Pinned providers miss new features and fixes until you upgrade. Schedule regular upgrades so they stay small.

> **Say it in an interview.** Provider upgrades are code changes even if no file changes. I commit the lockfile and upgrade on purpose with a plan per environment.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20provider-version-drift).

<a id="secrets-in-state"></a>
### Secrets sit in plain text in the Terraform state

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A security review or a leak of the state bucket. | State was treated as ordinary config with broad read access. | Know where your secrets actually end up. It is rarely only where you meant to put them. |

**In plain words.** Terraform remembers details about everything it creates, in a file called state. Some of those details are secrets, like database passwords. Hiding them on screen does not remove them from the file. So whoever can read the file can read the passwords.

**Step by step.**

1. Terraform creates a database with a generated password.
2. The password is saved in the state file.
3. The state bucket is readable by many engineers and jobs.
4. A review finds the password in plain text.
5. The team restricts access and rotates the password.
6. New databases get passwords from a secret manager instead.

**Key terms.** State: Terraform's record of managed resources and their attributes. Sensitive value: A value hidden from Terraform's output but still stored in state. Secret manager: A service that stores and controls access to secrets.

**What you see.** A security review finds database passwords and private keys readable in the state file. Many people and CI jobs can read the state bucket.

**Why it happens.** Terraform stores resource attributes in state, including sensitive ones like generated passwords. Marking a value sensitive hides it from plan output but not from state. Anyone who can read state can read the secrets.

**How to confirm it.** Search state files for known secret attributes. List who can read the state storage.

**Going deeper (advanced).** Remote backends support encryption at rest and access logging. Splitting state per environment also splits access. Managed identity and IAM database authentication can remove passwords entirely. Some tools encrypt state client-side so even storage admins cannot read it.

**Fix now.** Restrict access to the state storage and rotate exposed secrets.

**Fix for good.** Encrypt state at rest and limit read access to the pipeline. Generate secrets in a secret manager and pass references, not values, where possible. Use ephemeral values in newer Terraform versions that never persist.

**Trade-offs.** Keeping secrets out of state can mean more moving parts. Treat state as a secret store anyway, because some values will always end up there.

> **Say it in an interview.** Terraform state is a secrets file whether you like it or not. I encrypt it, restrict access to the pipeline and keep secret values in a secret manager.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20secrets-in-state).

<a id="monolithic-state"></a>
### One giant state file for everything

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Years of adding resources to one root module. | Nobody designed state boundaries, so everything grew into one root module. | Make it impossible for a small change to touch something big. |

**In plain words.** If all your infrastructure lives in one Terraform file, every change has to look at everything, and a mistake can reach anything. Splitting it into smaller pieces means each change only sees and touches its own part.

**Step by step.**

1. A startup puts all infrastructure in one Terraform project.
2. It grows to thousands of resources.
3. Plans get slow and teams wait for each other's locks.
4. A small change accidentally includes a database setting.
5. The team realises any change can touch anything.
6. They split state by service and environment.

**Key terms.** Root module: The top-level Terraform configuration that owns a state. Remote state data: Reading outputs from another state. Lifecycle: How often a resource changes and who changes it.

**What you see.** Every plan takes fifteen minutes and touches hundreds of resources. A typo in a DNS change could in theory modify the production database.

**Why it happens.** Putting all infrastructure in one state means every run reads and can change everything. Plans are slow, locks are contended and the blast radius of every change is the whole estate.

**How to confirm it.** Count resources per state. Measure plan time. Check how many teams share one lock.

**Going deeper (advanced).** Good boundaries follow ownership and change rate: networking changes rarely, app resources often. Tools such as Terragrunt or stacks help orchestrate many states. Moving resources between states needs import and removal steps that should show no real changes when done right.

**Fix now.** Use targeted plans carefully for urgent changes and plan a split.

**Fix for good.** Split state by service, environment and lifecycle. Share data between states through outputs or data sources. Give each state an owner.

**Trade-offs.** Many small states need wiring between them and can drift in how they are managed. Templates and a platform workflow keep them consistent.

> **Say it in an interview.** State boundaries are blast radius boundaries. I split state by service, environment and lifecycle so each change can only touch what it should.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20monolithic-state).

<a id="config-drift"></a>
### Config drift: every server is a little different

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Years of manual edits on long-lived servers. | Servers were mutable and edits did not flow back to a source of truth. | If servers can be edited by hand, they will be, and they will drift. |

**In plain words.** If people log in to servers and change settings by hand, after a while no two servers are the same. Then a bug happens on one server and not another, and nobody knows why. Building every server from the same recipe, and never editing it by hand, keeps them all alike.

**Step by step.**

1. A team runs long-lived servers.
2. Engineers fix small issues by editing config on the box.
3. The edits are not recorded anywhere else.
4. Years later the fleet has many config variants.
5. A bug appears only on some servers.
6. The team rebuilds servers from one template and blocks hand edits.

**Key terms.** Snowflake server: A server with unique, undocumented changes. Immutable infrastructure: Replacing servers instead of changing them. Source of truth: The one place that defines what something should be.

**What you see.** A bug appears on some servers but not others. Comparing them shows different config values, edited by hand over the years.

**Why it happens.** When people edit config on live servers, each server collects its own history. The fleet stops being uniform. Bugs become intermittent and hard to reproduce, and new servers built from the template behave differently from old ones.

**How to confirm it.** Diff config across hosts or pods. Compare live config with the source of truth.

**Going deeper (advanced).** Config management tools such as Ansible or Puppet can enforce state, but drift creeps in through anything they do not manage. Containers and immutable images reduce drift by design, though config maps and environment variables can still differ between clusters. Hash the effective config and expose it as a metric to spot outliers quickly.

**Fix now.** Rebuild the odd servers from the template.

**Fix for good.** Manage config from one source of truth and apply it automatically. Use immutable infrastructure, so changes mean new servers, not edits. Detect and alert on drift.

**Trade-offs.** Immutable servers make quick experiments harder. Use feature flags or a test environment for those.

> **Say it in an interview.** Hand-edited servers drift into unique snowflakes. I manage config from one source and replace servers instead of editing them.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20config-drift).

---

## Versioning and release

<a id="duplicate-tag"></a>
### Release fails: tag already exists

*Pipeline console.* GitHub Actions, fails at Push image.

<details><summary>Failing log</summary>

```text
  1 09:12:03.779 ##[group]Run git push origin v3.2.0
  2 09:12:04.355 git push origin v3.2.0
  3 09:12:04.594 shell: /usr/bin/bash -e {0}
  4 09:12:04.624 ##[endgroup]
  5 09:12:05.282 computed next version from v3.1.9 with feat commits -> v3.2.0
  6 09:12:05.771 To https://github.com/acme/sdk.git
  7 09:12:06.202  ! [rejected]        v3.2.0 -> v3.2.0 (already exists)
  8 09:12:07.003 error: failed to push some refs to 'https://github.com/acme/sdk.git'
  9 09:12:07.226 run #771 pushed v3.2.0 eleven seconds earlier
 10 09:12:08.035 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Two parallel release runs computed the same version and the other one pushed it first. Run 771 pushed v3.2.0 seconds earlier.
- Wrong: The token cannot push tags. Another run pushed successfully with the same token.
- Wrong: Someone tagged by hand. The tag came from run 771.
- Wrong: The version tool is broken. It computed correctly from the state it saw.

**Fix.**

- **Right:** Queue release jobs with a concurrency group and rerun this one. Each release sees the latest tag.
- Wrong: Force push the tag. Rewrites a published release.
- Wrong: Delete v3.2.0 and retry. Breaks consumers who already pulled it.
- Wrong: Add a random suffix to versions. Breaks semantic versioning for consumers.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Two merges a minute apart. | Version numbers were computed concurrently from shared state. | Anything that hands out unique numbers needs serialisation. |

**In plain words.** Each release gets a new version number, usually one more than the last. If two releases start at the same moment, both look at the same last number and pick the same next one. Only one can win.

**Step by step.**

1. Two pull requests merge a minute apart
2. Two release jobs start
3. Both read v3.1.9 as latest
4. Both jobs compute v3.2.0
5. The second push fails with tag already exists

**Key terms.** Release tag: A git tag that marks a released version Concurrency group: A rule that runs jobs with the same key one at a time

**What you see.** The release job fails when pushing tag v3.2.0 because it already exists. Two release runs computed the same version.

**Why it happens.** Two merges triggered release jobs in parallel. Both read the latest tag v3.1.9 and computed v3.2.0. The first pushed it, the second failed.

**How to confirm it.** Two release runs at the same time with the same computed version.

**Going deeper (advanced).** Semantic release tools assume serial runs. Queue the release workflow with cancel-in-progress false. Never move or delete an existing release tag to fix a collision, because consumers may already depend on it.

**Fix now.** Rerun the second release so it computes the next version.

**Fix for good.** Serialise release jobs with a concurrency group that queues, and compute versions inside that serialised job.

**Trade-offs.** Serialised releases are slower when merges are frequent. Correct versions matter more.

> **Say it in an interview.** Two release jobs read the same latest tag at the same time. Serialise the release job.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20duplicate-tag).

<a id="semver-breaking-minor"></a>
### A breaking change shipped as a minor version

*Pipeline console.* GitHub Actions, fails at Lint.

<details><summary>Failing log</summary>

```text
  1 09:12:03.032 ##[group]Run npx api-extractor run --local && semver-guard
  2 09:12:03.871 npx api-extractor run --local && semver-guard
  3 09:12:04.468 shell: /usr/bin/bash -e {0}
  4 09:12:05.309 ##[endgroup]
  5 09:12:05.951 Error: API report changed: removed function formatCurrency(amount: number): string
  6 09:12:06.129 semver-guard: public API removal requires a MAJOR bump but next version is 2.4.0 (from commit type feat)
  7 09:12:06.828 commit 8a1f: "feat: simplify API" (no BREAKING CHANGE footer)
  8 09:12:07.488 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A public function was removed but the commit type only triggers a minor bump. The guard reports removal with next version 2.4.0.
- Wrong: api-extractor is misconfigured. It correctly detected a removed function.
- Wrong: Consumers pinned wrong ranges. Caret ranges are standard and trust semver.
- Wrong: The release token is missing. The failure is the API check.

**Fix.**

- **Right:** Mark the commit as a breaking change so the release becomes 3.0.0, or keep the function deprecated. The version tells consumers the truth.
- Wrong: Disable the semver guard. The broken minor ships.
- Wrong: Tell consumers to pin exact versions. Pushes the burden onto every user.
- Wrong: Release as a patch. Even more wrong.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A commit message without the breaking change marker. | Version bumps depended on humans labelling commits correctly. | Let tooling verify the promise your version number makes. |

**In plain words.** Version numbers like 2.4.0 have meaning. The first number changes when things break. If a breaking change ships as 2.4.0, everyone who accepts any 2.x update gets broken automatically.

**Step by step.**

1. A maintainer removes a deprecated function
2. The commit says feat: simplify API
3. The release tool bumps the minor version to 2.4.0
4. Consumers with ^2.3.0 upgrade on their next install
5. Their builds fail on the missing function

**Key terms.** Semantic versioning: MAJOR.MINOR.PATCH where major means breaking Caret range: A dependency range like ^2.3.0 that accepts minor and patch updates

**What you see.** Consumers on a caret range upgrade automatically and their builds break. The library released 2.4.0 with a removed function.

**Why it happens.** Semantic versioning says breaking changes need a new major. The release tool computed a minor because the commit message said feat instead of marking a breaking change.

**How to confirm it.** Diff the public API between versions. Look at the commit messages that drove the version.

**Going deeper (advanced).** Tools such as api-extractor, japicmp, cargo-semver-checks and go apidiff compare public APIs. Conventional commits mark breaking changes with an exclamation mark or a BREAKING CHANGE footer. Deprecate first, remove in the next major.

**Fix now.** Restore the function in 2.4.1 and release the removal as 3.0.0.

**Fix for good.** Run an API compatibility check in CI that fails on removals without a major bump.

**Trade-offs.** Strict API checks slow down some refactors. They protect every consumer.

> **Say it in an interview.** Semver is a promise to consumers. I check the public API in CI so a breaking change cannot ship as a minor.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20semver-breaking-minor).

<a id="hotfix-not-merged-back"></a>
### Hotfix shipped on the release branch and regressed later

*Pipeline console.* GitLab CI, fails at Smoke tests.

<details><summary>Failing log</summary>

```text
  1 09:12:03.766 Running with gitlab-runner 17.5.2 (1ff9b1a6)
  2 09:12:04.266 Preparing the "docker" executor
  3 09:12:05.109 Using docker image registry.example.com/ci/toolbox:2026.01
  4 09:12:05.718 Executing "step_script" stage of the job script
  5 09:12:06.013 $ npm run smoke -- --env staging
  6 09:12:06.340 ✗ export large report does not crash (regression test for INC-2231)
  7 09:12:07.107   Error: RangeError: Maximum call stack size exceeded
  8 09:12:07.442 git branch -r --contains 5e7a1c0 (hotfix for INC-2231) -> origin/release/4.2
  9 09:12:07.480 release/4.3 was cut from main
 10 09:12:08.389 ERROR: Job failed: exit code 1
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The hotfix exists only on release/4.2 and 4.3 was cut from main without it. The fix commit is not on main.
- Wrong: A new bug with the same symptom. The same regression test fails the same way.
- Wrong: Staging data changed. The crash is a code bug fixed in 4.2.1.
- Wrong: The test is flaky. It fails deterministically.

**Fix.**

- **Right:** Cherry-pick the hotfix to main, ship 4.3.1 and automate merge-back pull requests. The fix lives on main and future releases keep it.
- Wrong: Re-apply the fix only on release/4.3. The same mistake repeats for 4.4.
- Wrong: Skip the regression test. The crash ships.
- Wrong: Roll back to 4.2.1. Loses the new release's features.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An urgent fix applied only to the release branch. | No process ensured fixes reached the main line. | A fix that is not on main is a fix with an expiry date. |

**In plain words.** Teams sometimes fix a bug on the branch that is live, to ship quickly. If they forget to copy the fix to the main branch, the next release, which comes from main, brings the bug back.

**Step by step.**

1. A crash is found in release 4.2
2. The fix lands only on release/4.2
3. 4.2.1 ships with the fix
4. 4.3 is cut from main without it
5. The crash returns in 4.3

**Key terms.** Release branch: A branch for stabilising and patching one release Cherry-pick: Copying a commit onto another branch

**What you see.** A bug fixed by a hotfix two weeks ago is back in the new release.

**Why it happens.** The hotfix was committed only to the release branch. main never got it, so the next release cut from main reintroduced the bug.

**How to confirm it.** git branch --contains on the hotfix commit shows it is not on main.

**Going deeper (advanced).** Trunk-based teams avoid this by fixing on main and cherry-picking down. Bots can open merge-back pull requests automatically when a release branch gets a commit. A test for the bug is the best guard, because it fails on main until the fix arrives.

**Fix now.** Cherry-pick the hotfix to main and ship a patch.

**Fix for good.** Land fixes on main first and cherry-pick to release branches, or automate merge-back pull requests and block releases until they merge.

**Trade-offs.** Fix-forward on main first can be slower in an emergency. An automated merge-back keeps speed and safety.

> **Say it in an interview.** Hotfixes must flow back to main. I fix on main and cherry-pick, or automate the merge-back.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20hotfix-not-merged-back).

<a id="build-number-collision"></a>
### Two pipelines produce the same build number

*Pipeline console.* GitHub Actions, fails at Push image.

<details><summary>Failing log</summary>

```text
  1 09:12:03.541 ##[group]Run docker push registry.example.com/api:1.8.0-build.512
  2 09:12:03.719 docker push registry.example.com/api:1.8.0-build.512
  3 09:12:04.138 shell: /usr/bin/bash -e {0}
  4 09:12:04.333 ##[endgroup]
  5 09:12:05.217 tag 1.8.0-build.512 is immutable and already exists with digest sha256:77ad... (pushed 2025-06-02 by jenkins)
  6 09:12:05.999 this build digest: sha256:e19c...  commit 4c1e9a2
  7 09:12:06.352 github.run_number = 512 (counter started at 1 after CI migration)
  8 09:12:06.788 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The new CI's run counter restarted so build 512 collides with an old Jenkins build. The existing tag is from Jenkins and run_number restarted.
- Wrong: The registry is broken. Immutability correctly refused an overwrite.
- Wrong: The image is identical. The two digests are different.
- Wrong: Docker login failed. The registry answered with an immutability error.

**Fix.**

- **Right:** Include the commit SHA in the build identifier and keep tags immutable. Every build label is unique and traceable.
- Wrong: Turn off tag immutability. The old build gets overwritten silently.
- Wrong: Add 1000 to the run number. Collisions just move.
- Wrong: Retry the push. The tag still exists.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Migrating CI systems, which reset the run counter. | Identifiers depended on a counter that was not globally unique. | Identifiers must be unique across everything that can produce them. |

**In plain words.** Many teams label builds with a running number. If the counter starts over, for example after moving to a new CI system, new builds reuse old numbers. Two different builds end up with the same label.

**Step by step.**

1. The team moves from Jenkins to GitHub Actions
2. The run counter starts at 1 again
3. Build 512 now exists twice
4. A deploy references build 512
5. The old artifact is deployed

**Key terms.** Build number: A label identifying one build Immutable tag: A tag that cannot be overwritten in the registry

**What you see.** Two different builds are both labelled 1.8.0-build.512. A deploy picked the wrong one.

**Why it happens.** Build numbers come from a per-pipeline counter. Two pipelines in different projects, or a reset counter after a migration, produce the same numbers for the same version.

**How to confirm it.** Compare artifact digests and commits for the same build label.

**Going deeper (advanced).** A format like 1.8.0+build.512.sha.4c1e9a2 stays readable and unique. Registry immutability settings refuse a second push of the same tag, which turns a silent overwrite into a visible failure. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Deploy by digest and retag one build uniquely.

**Fix for good.** Include the commit SHA in build identifiers and make artifact tags immutable.

**Trade-offs.** SHA based versions are less pretty. They are unique.

> **Say it in an interview.** Build numbers should be unique and traceable. I include the commit SHA and make tags immutable.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20build-number-collision).

<a id="release-branch-drift"></a>
### Release branch drifted far from main

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.287 ##[group]Run git cherry-pick 9f3e2a1
  2 09:12:03.894 git cherry-pick 9f3e2a1
  3 09:12:04.491 shell: /usr/bin/bash -e {0}
  4 09:12:04.904 ##[endgroup]
  5 09:12:05.491 branch release/3.x: 412 commits behind main, created 9 months ago
  6 09:12:05.890 CONFLICT (content): Merge conflict in src/auth/session.ts
  7 09:12:06.176 CONFLICT (modify/delete): src/auth/legacy-token.ts deleted in HEAD and modified in 9f3e2a1
  8 09:12:06.615 error: could not apply 9f3e2a1... fix: validate session expiry
  9 09:12:06.982 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The release branch is 9 months and 412 commits behind main so the fix does not apply cleanly. Conflicts in files that changed on both sides.
- Wrong: git is corrupted. git reported normal conflicts.
- Wrong: The fix commit is broken. It applies cleanly to main.
- Wrong: Permissions block the cherry-pick. Conflicts are local.

**Fix.**

- **Right:** Backport by hand with tests now, then shorten release branch life and limit supported versions. The fix ships and drift shrinks.
- Wrong: Merge main into release/3.x. Ships months of unreleased features to a patch release.
- Wrong: Skip the security fix on 3.x. Leaves supported customers vulnerable.
- Wrong: Use git cherry-pick --strategy ours. Silently drops the fix.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Keeping an old release branch alive for a large customer. | Release branches lived for months with independent changes. | Every long-lived branch is a second product to maintain. |

**In plain words.** A release branch is a copy of the code for one version. The longer it lives, the more it differs from the main code. After a while, copying a fix from main to the old branch means rewriting it.

**Step by step.**

1. Release 3.x is branched off main
2. Months of refactors land on main
3. 3.x gets its own small fixes
4. A security fix on main must go to 3.x
5. The cherry-pick conflicts everywhere

**Key terms.** Backport: Applying a fix to an older version Divergence: The amount two branches differ

**What you see.** A small fix cannot be cherry-picked to the release branch without many conflicts. The release branch is months old.

**Why it happens.** Long-lived release branches accumulate their own fixes and main moves on. The code diverges until changes no longer apply cleanly in either direction.

**How to confirm it.** Count commits between the branch point and main. Cherry-picks produce conflicts in files changed on both sides.

**Going deeper (advanced).** Measure branch age and number of backports. Publish a support policy with how many versions get fixes and for how long. Feature flags let one main line serve customers who need different behaviour, reducing the need for branches.

**Fix now.** Backport the fix by hand and test it on the release branch.

**Fix for good.** Keep release branches short-lived, release from main often and support fewer old versions.

**Trade-offs.** Supporting old versions is sometimes required. Limit the number of active release branches.

> **Say it in an interview.** Long-lived release branches diverge and make every fix expensive. I keep them short and release from main often.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20release-branch-drift).

---

## Git workflows

<a id="lockfile-merge-conflict"></a>
### Merge conflict in package-lock.json

*Pipeline console.* GitHub Actions, fails at Install deps.

<details><summary>Failing log</summary>

```text
  1 09:12:03.597 ##[group]Run npm ci
  2 09:12:04.480 npm ci
  3 09:12:04.932 shell: /usr/bin/bash -e {0}
  4 09:12:05.420 ##[endgroup]
  5 09:12:06.165 npm ERR! code EINTEGRITY
  6 09:12:06.882 npm ERR! sha512-Q8k2... integrity checksum failed when using sha512: wanted sha512-Q8k2... but got sha512-7Zt9... (4183 bytes)
  7 09:12:07.792 git log -1: "resolve conflicts" (package-lock.json edited by hand)
  8 09:12:08.207 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The lockfile was hand-merged and now has a wrong integrity hash. EINTEGRITY right after a manual conflict resolution.
- Wrong: The registry served a tampered package. The mismatch came from the edited lockfile.
- Wrong: npm cache corruption. CI starts with a clean cache.
- Wrong: Node version mismatch. Integrity is independent of Node.

**Fix.**

- **Right:** Take main's lockfile, rerun npm install and commit the regenerated file. The lockfile is consistent.
- Wrong: Delete integrity fields. Removes tamper protection.
- Wrong: Use npm install in CI. Hides the broken lockfile.
- Wrong: Clear the cache and retry. The file is still wrong.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Two pull requests that both changed dependencies. | A machine-generated file was merged by hand. | Regenerate generated files, do not merge them. |

**In plain words.** A lockfile is written by a tool, not by people. When two changes touch it, git shows a conflict. Editing it by hand usually breaks it. The safe way is to take one version and let the tool rebuild it.

**Step by step.**

1. Two branches add different dependencies
2. Rebasing produces lockfile conflicts
3. A developer edits the conflict markers by hand
4. The lockfile has a mismatched integrity hash
5. npm ci fails in the CI install step

**Key terms.** Conflict markers: The lines git inserts to show both versions of a conflict Integrity hash: A checksum in the lockfile for each package

**What you see.** Every rebase hits conflicts in package-lock.json. Someone resolved one by hand and npm ci now fails.

**Why it happens.** Lockfiles change in many places when dependencies change. Hand-merging the conflict markers produces an invalid or inconsistent file.

**How to confirm it.** npm ci fails with invalid JSON or integrity errors after a conflict resolution.

**Going deeper (advanced).** npm can resolve lockfile conflicts automatically when you run npm install with conflict markers present. Yarn and pnpm have similar behaviour. A .gitattributes merge driver can do it during merges. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Take the main version of the lockfile and rerun npm install to re-apply your package.json changes.

**Fix for good.** Never hand-edit lockfile conflicts. Configure a merge driver or regenerate. Keep dependency changes in small, separate pull requests.

**Trade-offs.** Regenerating may update transitive versions slightly. Review the diff.

> **Say it in an interview.** Never hand-merge a lockfile. Take one side and regenerate.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20lockfile-merge-conflict).

<a id="rebase-gone-wrong"></a>
### A rebase dropped commits from a feature branch

*Pipeline console.* GitHub Actions, fails at Build.

<details><summary>Failing log</summary>

```text
  1 09:12:03.706 ##[group]Run go build ./...
  2 09:12:04.164 go build ./...
  3 09:12:04.771 shell: /usr/bin/bash -e {0}
  4 09:12:05.019 ##[endgroup]
  5 09:12:05.050 internal/billing/invoice.go:12:2: no required module provides package example.com/shop/internal/tax; to add it:
  6 09:12:05.245 git log --oneline origin/feature/invoices -5 (after force push): 3 commits, previously 5
  7 09:12:05.469 reflog: HEAD@{3}: rebase -i (start)  HEAD@{4}: commit: add tax package
  8 09:12:05.643 ##[error]Process completed with exit code 2.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The interactive rebase dropped the commit that added the tax package. The branch lost two commits and the reflog shows add tax package before the rebase.
- Wrong: Go modules are misconfigured. The package is local and missing.
- Wrong: main removed the tax package. The package was added on this branch.
- Wrong: CI checked out the wrong branch. It is the branch after the force push.

**Fix.**

- **Right:** Reset to the pre-rebase head from the reflog, redo the rebase and push with force-with-lease. The commits are back.
- Wrong: Rewrite the tax package from memory. Wastes time and may differ.
- Wrong: Delete the branch and start over. Loses work that the reflog can recover.
- Wrong: Rerun the CI workflow. The dropped code is still missing.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An interactive rebase with dropped lines. | History rewriting on a branch without checking the result. | Git rarely loses data. The reflog remembers. |

**In plain words.** Rebasing rewrites the list of changes on a branch. If you remove a line by mistake during it, that change disappears from the branch. Git keeps a private log of where branches pointed, so you can usually get it back.

**Step by step.**

1. A developer runs an interactive rebase to tidy commits
2. They delete lines they think are duplicates
3. Two real commits are dropped
4. They force push the branch
5. CI fails because a file from the dropped commits is missing

**Key terms.** Interactive rebase: Editing, reordering or dropping commits on a branch Reflog: Git's local record of where references pointed

**What you see.** After an interactive rebase and force push, two days of commits are missing from the pull request. CI fails on a missing file.

**Why it happens.** During interactive rebase the developer deleted lines they thought were duplicates. Those commits are gone from the branch, though git still keeps them in the reflog.

**How to confirm it.** Compare the pull request commit list before and after. git reflog shows the old branch head.

**Going deeper (advanced).** git reflog and git reset --hard to the previous head recovers locally. On the server, platform events or another clone have the old commits. force-with-lease refuses to overwrite if the remote moved, which protects collaborators.

**Fix now.** Reset the branch to the old head from the reflog, then rebase carefully.

**Fix for good.** Prefer merge or simple rebase for shared branches. Use force-with-lease. Keep branches short.

**Trade-offs.** Rebasing keeps history clean and is easy to get wrong. Choose per team and protect shared branches.

> **Say it in an interview.** Lost commits after a rebase are almost always in the reflog. I recover from there and use force-with-lease.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20rebase-gone-wrong).

<a id="protected-branch-blocks"></a>
### Bot cannot push to a protected branch

*Pipeline console.* GitHub Actions, fails at Push image.

<details><summary>Failing log</summary>

```text
  1 09:12:03.535 ##[group]Run git push origin HEAD:main
  2 09:12:04.252 git push origin HEAD:main
  3 09:12:05.068 shell: /usr/bin/bash -e {0}
  4 09:12:05.472 ##[endgroup]
  5 09:12:05.861 remote: error: GH006: Protected branch update failed for refs/heads/main.
  6 09:12:05.897 remote: error: Changes must be made through a pull request. 2 of 2 required status checks are expected.
  7 09:12:06.668 ! [remote rejected] HEAD -> main (protected branch hook declined)
  8 09:12:06.782 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The bot pushes straight to main, which now requires pull requests and checks. GH006 says changes must be made through a pull request.
- Wrong: The bot token expired. That gives authentication errors.
- Wrong: There is a merge conflict. The rejection is from protection rules.
- Wrong: GitHub is down. It returned a specific rule error.

**Fix.**

- **Right:** Make the bot open a pull request and enable auto-merge when checks pass. Automation follows the same gates.
- Wrong: Remove protection from main. Humans can skip review too.
- Wrong: Give the bot an admin personal token. Broad, long-lived power.
- Wrong: Retry the push. The rule still applies.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Enabling branch protection on main. | The automation assumed it had direct push rights on main. | Automation should follow the same path as humans. |

**In plain words.** Branch protection stops anyone from changing the main branch without a review and passing checks. A robot that used to write directly to main is now stopped too.

**Step by step.**

1. The team protects main with required checks
2. A version bump bot pushes directly
3. GitHub rejects the push
4. The release process stalls
5. The bot is changed to open pull requests with auto-merge

**Key terms.** Protected branch: A branch with rules for pushes and merges Bypass list: Identities allowed to skip protection

**What you see.** An automation that bumps versions on main fails with 'protected branch hook declined'.

**Why it happens.** main requires pull requests and status checks. The bot pushes directly. Protection applies to it too.

**How to confirm it.** The push error mentions protected branch rules.

**Going deeper (advanced).** GitHub Apps can be granted bypass in rulesets with fine scope, which is safer than a personal token with admin rights. Signed bot commits and required checks on bot pull requests keep the audit trail clean.

**Fix now.** Have the bot open a pull request instead, or grant a narrow bypass to a dedicated app identity.

**Fix for good.** Design automation to go through pull requests with checks. Keep bypass lists short and audited.

**Trade-offs.** Pull requests from bots add noise. Auto-merge on green keeps it cheap.

> **Say it in an interview.** Branch protection should apply to bots too. I make automation open pull requests and auto-merge on green.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20protected-branch-blocks).

<a id="signed-commits-required"></a>
### Merge blocked: commits must be signed

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.040 ##[group]Run branch protection
  2 09:12:03.113 branch protection
  3 09:12:03.875 shell: /usr/bin/bash -e {0}
  4 09:12:04.126 ##[endgroup]
  5 09:12:04.861 Merging is blocked: Commits must have verified signatures.
  6 09:12:05.188 3 commits: 2 Unverified (no signature), 1 Verified
  7 09:12:05.662 git log --show-signature -2 -> No signature
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** Two commits were made without a signing key and the branch requires signatures. The commits show no signature.
- Wrong: The key expired. There is no signature at all.
- Wrong: CI checks failed on the pull request. The block is a signature rule.
- Wrong: The reviewer did not approve. The message is about signatures.

**Fix.**

- **Right:** Configure signing and re-sign the commits with a rebase. All commits verify and merge is allowed.
- Wrong: Ask an admin to bypass. Defeats the rule.
- Wrong: Disable signature requirement. Weakens provenance for everyone.
- Wrong: Open a new pull request with the same commits. They are still unsigned.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Committing from a new machine. | Signing was required by the server and not configured on the client. | Make required setup part of onboarding, not discovery. |

**In plain words.** Signing a commit is like signing a letter. It proves the change came from you. Some repositories only accept signed changes. A new laptop without your signing key makes unsigned changes, which are refused.

**Step by step.**

1. The repository requires signed commits
2. A developer gets a new laptop
3. They commit without configuring signing
4. The pull request shows unverified commits
5. Merge is blocked until they re-sign

**Key terms.** Commit signing: Attaching a cryptographic signature to a commit Unverified: The platform cannot confirm the commit's signature

**What you see.** A pull request cannot merge because some commits are unverified. The developer's new laptop has no signing key.

**Why it happens.** The repository requires signed commits. Commits from the new machine were not signed, so the platform marks them unverified.

**How to confirm it.** The pull request commits show Unverified. git log --show-signature shows no signature.

**Going deeper (advanced).** git rebase --exec 'git commit --amend --no-edit -S' re-signs a range. SSH signing uses existing SSH keys and is easier than GPG. Squash merges create a new commit signed by the platform, which some teams rely on.

**Fix now.** Set up signing on the laptop and re-sign the commits with a rebase.

**Fix for good.** Document signing setup in onboarding, support SSH signing and verify locally with a hook.

**Trade-offs.** Signing adds setup. It ties commits to a verified identity.

> **Say it in an interview.** Required signing proves who made a commit. When it blocks, I set up a key and re-sign with a rebase.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20signed-commits-required).

<a id="large-file-rejected"></a>
### Push rejected: file exceeds the size limit

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.916 ##[group]Run git push origin feature/report-export
  2 09:12:04.711 git push origin feature/report-export
  3 09:12:05.516 shell: /usr/bin/bash -e {0}
  4 09:12:05.933 ##[endgroup]
  5 09:12:06.206 remote: error: File data/export-2026-01.sql is 412.37 MB; this exceeds GitHub's file size limit of 100.00 MB
  6 09:12:06.654 remote: error: GH001: Large files detected. You may want to try Git Large File Storage - https://git-lfs.github.com.
  7 09:12:07.417 ! [remote rejected] feature/report-export -> feature/report-export (pre-receive hook declined)
  8 09:12:07.639 local log: a91e add export dump, c3d0 remove export dump
  9 09:12:07.700 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** The dump is still in an earlier unpushed commit even though a later commit deleted it. Log shows add then remove, and the server sees the file.
- Wrong: The remote is down. It ran a pre-receive hook.
- Wrong: The branch is protected. The hook complains about file size.
- Wrong: LFS is misconfigured. The file was never in LFS.

**Fix.**

- **Right:** Rewrite the unpushed commits to drop the dump and add a large file pre-commit hook. The push contains no large object.
- Wrong: Delete the file again. History still has it.
- Wrong: Zip the file and push. Still too big and still in history.
- Wrong: Force push the branch. The size limit applies to force pushes too.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Committing a dataset by accident. | There was no local guard against committing large files. | Catch big files before they enter history. |

**In plain words.** Code hosts refuse very large files. If you added a big file and then deleted it in a later commit, the big file is still in the earlier commit. The push contains both, so it is still refused.

**Step by step.**

1. A developer commits a 400 MB dump
2. They notice and delete it in a new commit
3. git push sends both commits
4. The server rejects the large object
5. They rewrite the local commits to remove it

**Key terms.** Push: Sending local commits to the remote History rewrite: Changing existing commits, for example to remove a file

**What you see.** git push fails with "this exceeds GitHub's file size limit of 100.00 MB". Removing the file in a new commit does not help.

**Why it happens.** The large file is in an earlier commit. The push includes that commit. Deleting it later leaves it in history.

**How to confirm it.** The error names the file and commit. git rev-list with object sizes finds it.

**Going deeper (advanced).** git filter-repo removes files from history. For unpushed commits, an interactive rebase or reset and recommit is simpler. Pre-commit hooks like check-added-large-files stop it at the source. In a review, ask how the pipeline would have caught this earlier, and add that check.

**Fix now.** Rewrite the unpushed commits to remove the file, then move it to LFS or an artifact store.

**Fix for good.** Add a pre-commit size check and track large file types with LFS.

**Trade-offs.** Rewriting pushed history disrupts others. Rewrite only unpushed commits when possible.

> **Say it in an interview.** A large file in any commit blocks the push. I remove it from unpushed history and use LFS for big files.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20large-file-rejected).

<a id="pre-receive-secret-block"></a>
### Push blocked: secret detected by push protection

*Pipeline console.* GitHub Actions, fails at Checkout.

<details><summary>Failing log</summary>

```text
  1 09:12:03.023 ##[group]Run git push origin feature/webhooks
  2 09:12:03.503 git push origin feature/webhooks
  3 09:12:03.878 shell: /usr/bin/bash -e {0}
  4 09:12:04.597 ##[endgroup]
  5 09:12:04.740 remote: error: GH013: Repository rule violations found for refs/heads/feature/webhooks.
  6 09:12:04.874 remote: - GITHUB PUSH PROTECTION
  7 09:12:05.521 remote:   Push cannot contain secrets
  8 09:12:06.279 remote:   —— Stripe API Key ——
  9 09:12:06.381 remote:     locations:
 10 09:12:06.543 remote:       - commit: 6be41f0  path: test/fixtures/webhook.json:7
 11 09:12:07.414 ##[error]Process completed with exit code 1.
```

</details>

<details><summary>Diagnosis and fix options (answers)</summary>

**Diagnosis.**

- **Right:** A real-format Stripe key is in a test fixture and push protection blocked it. The rule names the key type, file and commit.
- Wrong: The branch is protected. The rule is push protection for secrets.
- Wrong: The fixture is too large. The block is about a secret.
- Wrong: GitHub is misreading JSON. It detected a key pattern.

**Fix.**

- **Right:** Remove the key from the commit, use an obviously fake value and revoke the real key. The push succeeds and nothing leaks.
- Wrong: Mark it as a false positive and push. A real key enters history.
- Wrong: Base64 encode the key in the fixture. Hides it from the scanner, not from people.
- Wrong: Push to a different branch. The same rule applies.

</details>

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Copying a real key into a test fixture. | Real credentials were used where fake data belonged. | Test data should look fake on purpose. |

**In plain words.** Many code hosts check every push for things that look like passwords or keys. If they find one, they stop the push before it becomes part of shared history. That gives you a chance to remove it.

**Step by step.**

1. A developer pastes a real API key into a test fixture
2. They commit the file and push
3. Push protection detects the key format
4. The push is blocked by the server
5. They remove it from the commit and revoke the key

**Key terms.** Push protection: Server-side scanning that blocks pushes containing secrets Revoke: Invalidate a credential so it no longer works

**What you see.** git push fails because push protection found an access key in a test fixture.

**Why it happens.** The platform scans pushed commits for known secret formats and blocks them. A real-looking key was committed in a test file.

**How to confirm it.** The error names the secret type, file and commit.

**Going deeper (advanced).** Even blocked secrets may have been exposed locally or in other tools, so revoke real keys anyway. Allowlisting a detection should need a reason. Tools like gitleaks in pre-commit catch more formats before the push.

**Fix now.** Remove the secret from the unpushed commits. If it is real, revoke it.

**Fix for good.** Use obviously fake values in tests, run secret scanning in pre-commit, and keep real secrets in a secret manager.

**Trade-offs.** Allowing the push as a false positive is possible but should be rare and recorded.

> **Say it in an interview.** Push protection blocking a secret is the system working. I remove it from history and revoke it if it was real.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pre-receive-secret-block).

<a id="long-lived-branches"></a>
### Long-lived feature branches and merge hell

*Delivery metrics.* Failure: Features live on branches for weeks before they merge. Fix: Trunk-based development with short branches and flags.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A big feature developed on its own branch for weeks. | Integration is delayed, so conflicts and design drift pile up out of sight. There is no habit of small merges or flags for unfinished work. | Integrate early and often. The pain of merging grows faster than the size of the branch. |

**In plain words.** A branch is a private copy of the code where you can work without disturbing others. The longer you stay on it, the more the main code moves on without you. When you finally come back, your work and everyone else's work no longer fit, and fixing that takes days. Merging small pieces every day keeps the gap tiny.

**Step by step.**

1. A team starts a large feature on a new branch.
2. Other teams keep merging changes to main every day.
3. After three weeks the branch is hundreds of commits behind.
4. The merge shows dozens of conflicts and a huge diff.
5. Reviewers skim because the change is too big to read carefully.
6. The merge lands and a logic conflict breaks a feature in production.
7. The team spends days untangling which change caused what.

**Key terms.** Trunk: The main branch that everyone integrates into, often called main. Merge conflict: Two changes touch the same lines and git cannot combine them on its own. Feature flag: A switch in the code that hides unfinished work from users.

**What you see.** Every merge to main is a fight. Pull requests have hundreds of files and take days to review. Lead time is measured in weeks and the release after a big merge often breaks.

**Why it happens.** A branch that lives for weeks drifts away from main. Every day it stays open, other people change the same code. The merge then has many conflicts, and the conflicts that git does not flag are the dangerous ones, where both sides compile but the logic no longer fits. Review quality drops as the diff grows, so bugs slip through in the biggest and riskiest changes.

**How to confirm it.** Measure branch age and pull request size. Look at the time from first commit to merge. Count merge conflicts and the share of incidents that follow a large merge. A lead time chart with long flat waits and sudden jumps is the signature.

**Going deeper (advanced).** DORA research links trunk-based development with better delivery performance. The mechanism is batch size. Small batches have fewer interactions, shorter review and an obvious suspect when something fails. Semantic conflicts, where both sides merge cleanly but the result is wrong, are the real risk, and only tests on the merged result catch them. A merge queue tests each change on top of the latest main before it lands. Branch by abstraction lets you replace a large component on trunk without a long branch.

**Fix now.** Break the open branch into smaller pull requests that can merge on their own. Merge main into it daily until it lands.

**Fix for good.** Move to trunk-based development. Branches live a day or two. Unfinished work merges behind a feature flag that is off. Keep pull requests small and review them the same day. Use a merge queue so main stays green.

**Trade-offs.** Trunk-based work needs good tests and feature flags, and flags add their own complexity. Some regulated teams need release branches. Those can still be short and cut from a healthy trunk.

> **Say it in an interview.** Long-lived branches hide integration risk until the worst moment. I keep branches to a day or two, put unfinished work behind flags, and keep pull requests small so review is real and lead time is short.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20long-lived-branches).

<a id="force-push-main"></a>
### A force push wipes history on main

*Delivery metrics.* Failure: Someone force pushes an old local branch over main. Fix: Branch protection: no force push, required checks.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A developer force pushes to the wrong branch from an old local copy. | The branch that everyone depends on had no protection, so one command could rewrite shared history. | Guardrails beat good intentions. Make the dangerous command impossible on shared branches. |

**In plain words.** Git keeps a history of every change. Normally you only add to that history. A force push says 'replace what is on the server with what I have'. If what you have is old, you just erased other people's work from the shared branch. Branch protection is a setting that refuses this command on important branches.

**Step by step.**

1. A developer has an old copy of main on their laptop.
2. They rebase some work and run git push with the force flag.
3. The remote main now points at their old history.
4. Two days of merged commits disappear from main.
5. Pipelines and deploys that reference those commits fail.
6. The team freezes merges and searches for the correct last commit.
7. Someone restores main from a CI log and turns on branch protection.

**Key terms.** Force push: A push that overwrites the remote branch even if it loses commits. Branch protection: Repository rules that block risky actions on chosen branches. Reflog: Git's local record of where branches pointed, useful for recovery.

**What you see.** Commits from the last two days vanish from main. CI is confused, deploys fail because the commit they reference no longer exists, and people are rebasing in panic.

**Why it happens.** A force push replaces the remote branch with your local copy. If your local copy is old, every commit made since then disappears from the branch. Nothing is deleted from the server right away, but nobody can see those commits on main, and every pipeline that pointed at them breaks. The pipeline stops while people work out what the correct history is.

**How to confirm it.** The repository audit log shows a forced update on main. Commit counts drop. Pipelines fail with unknown revision errors. Developers report that their merged work is gone.

**Going deeper (advanced).** Force-with-lease is safer than force because it refuses to overwrite commits you have not seen, but it is still a footgun on shared branches. Hosting platforms keep unreachable commits for a while and expose push events in the audit log, which is the fastest recovery source. Signed commits and required linear history make tampering visible. Rulesets can apply protection across all repositories in an organization so new repositories are safe by default.

**Fix now.** Freeze merges. Find the last good commit from the audit log, a CI log or anyone's local clone, and push it back. Re-apply any commits that landed after.

**Fix for good.** Protect main and release branches. Block force pushes and deletion. Require pull requests and passing checks. Limit who can bypass and log every bypass.

**Trade-offs.** Protection slows down emergency fixes a little. Keep a documented break-glass path with an audit trail instead of leaving the branch open.

> **Say it in an interview.** Main is a shared production asset, so I protect it like one. No force push, no deletion, required checks and a logged break-glass path.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20force-push-main).

<a id="codeowners-bottleneck"></a>
### One code owner blocks every merge

*Delivery metrics.* Failure: One person must approve every change to a shared folder. Fix: Review rotation, wider owners and a review SLA.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The single owner of a shared folder goes on holiday. | Ownership was assigned to a person, not a team, and nobody measured review wait time. | Any required step with one human in it is a single point of failure for delivery. |

**In plain words.** Many teams require an expert to approve changes to important code. That is good for quality. But if only one person can approve, all changes wait for them. It is like a shop with one cashier. When the cashier takes a break, the line goes out the door.

**Step by step.**

1. A shared library has one named code owner.
2. Every service team changes that library now and then.
3. The owner reviews in batches when they find time.
4. The owner goes on leave for a week.
5. Pull requests pile up with peer approval but no owner approval.
6. Teams start copying the library to avoid the wait.
7. The team adds a second owner group and a rotation.

**Key terms.** CODEOWNERS: A file that maps paths in a repository to required reviewers. Review SLA: A target for how fast a pull request gets its first review. Lead time: Time from a commit to that commit running in production.

**What you see.** Pull requests sit approved by peers but waiting for one specific person. When that person is on leave, nothing in that part of the code ships for a week.

**Why it happens.** A CODEOWNERS file makes a named person or team a required reviewer for some paths. If only one human owns a busy path, every change waits in their queue. Their review time becomes the lead time for everyone. The bottleneck is invisible until that person is busy, sick or on holiday.

**How to confirm it.** Look at time waiting for review per reviewer. One name with a long queue is the sign. Check CODEOWNERS for paths owned by a single person and for very broad patterns like the whole repository.

**Going deeper (advanced).** Little's law applies to review. The queue length equals arrival rate times wait time, so one slow reviewer creates a long queue fast. Copying code to avoid a slow owner is a signal that ownership is hurting more than helping. Use ownership for accountability and knowledge sharing, and use automated checks for the rules that do not need a human. Some platforms can auto-assign from a team with load balancing, which spreads the work.

**Fix now.** Add a second owner for the busy paths today. Ask the owner to clear the queue or delegate.

**Fix for good.** Owners are teams, not individuals. Teams run a review rotation with a target time to first review. Narrow the patterns so owners only gate code they really own. Track review wait time as a delivery metric.

**Trade-offs.** More owners can mean less deep knowledge per review. Pair the rotation with good docs and tests so any owner can judge a change.

> **Say it in an interview.** Review is a queue. If one person owns a busy path, their calendar becomes your lead time. I make teams the owners, run a rotation and measure time to first review.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20codeowners-bottleneck).

<a id="monorepo-build-all"></a>
### The monorepo builds and tests everything on every change

*Delivery metrics.* Failure: Every commit triggers a full build of the whole repository. Fix: Build and test only what the change affects.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The repository grows past the point where a full build fits between commits. | The pipeline treats the repository as one unit and has no knowledge of the dependency graph. | CI time should be proportional to what changed. If it is proportional to the repository, it will only get worse. |

**In plain words.** A monorepo is one big repository that holds many apps and libraries. It makes sharing code easy. But if the build system tests every app every time anyone changes anything, a tiny fix waits behind a giant test run. Smart build tools work out which parts your change can affect and test only those.

**Step by step.**

1. The company moves many services into one repository.
2. The pipeline is a simple script that builds everything.
3. As the repository grows, a full run goes from ten minutes to ninety.
4. Commits arrive faster than runs finish, so a queue forms.
5. Engineers wait hours for a green build on tiny changes.
6. Some start skipping CI or batching unrelated work together.
7. The team adopts affected-target builds and the queue drains.

**Key terms.** Monorepo: One repository that holds many projects. Affected targets: The projects whose inputs changed and so must be rebuilt and retested. Remote cache: A shared store of build outputs keyed by their inputs.

**What you see.** A one-line change to a README takes an hour and a half to get through CI. The queue grows all day and engineers wait for green builds instead of shipping.

**Why it happens.** A monorepo holds many projects in one repository. A naive pipeline rebuilds and retests every project on every commit. Pipeline time grows with the size of the whole repository, not the size of the change. Once one run takes longer than the gap between commits, the queue never empties.

**How to confirm it.** Compare pipeline duration with the number of files changed. If small changes take as long as big ones, the pipeline is not using the dependency graph. Queue length that grows through the working day is the second sign.

**Going deeper (advanced).** Tools such as Bazel, Nx, Pants and Turborepo model the build as a graph of targets with declared inputs. Hashing inputs gives a cache key, so a target with unchanged inputs is fetched, not rebuilt. The weak point is undeclared inputs like environment variables or files read at runtime. Hermetic builds close that gap. The blast radius of a shared library change is a separate problem: many targets are affected at once, so plan those changes and run them through a merge queue.

**Fix now.** Add path filters so pipelines for unrelated folders do not run. Give the pipeline more runners while you fix it.

**Fix for good.** Use a build tool that knows the dependency graph and can compute affected targets. Cache results remotely so unchanged targets are reused. Run the full suite on a schedule instead of on every commit.

**Trade-offs.** Affected-only builds depend on a correct graph. A missing dependency edge means a broken project is not tested. Keep a nightly full run as a safety net.

> **Say it in an interview.** In a monorepo the pipeline must scale with the change, not with the repository. I use the dependency graph to build only affected targets, cache remotely and keep a nightly full run.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20monorepo-build-all).

<a id="large-binary-git"></a>
### Large binaries committed to git slow every clone

*Delivery metrics.* Failure: Datasets and build outputs are committed to the repository. Fix: Move large files to LFS or an artifact store.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Someone commits a large dataset or build output. | No size limit and no agreed home for large files, so git became the default storage. | Every byte in git history is paid for by every clone, forever. |

**In plain words.** Git remembers every version of every file. For text files that is cheap because it stores only the differences. For big files like videos, models or zip files it stores a full copy each time they change. Soon the repository is huge, and every new download is slow.

**Step by step.**

1. A developer commits a 500 MB test dataset.
2. The dataset is updated a few times over the next months.
3. Repository size grows by gigabytes.
4. Every CI job clones the full history before building.
5. Pipeline duration grows and the queue starts to back up.
6. The team moves the files to LFS and adds a size check.

**Key terms.** Git LFS: An extension that keeps large files outside the main git history. Shallow clone: A clone that fetches only recent commits. Blob: Git's stored copy of a file's content.

**What you see.** Clones take many minutes and the repository is gigabytes in size. Every CI job spends most of its time downloading history before it even starts building.

**Why it happens.** Git stores every version of every file forever. A large binary changed ten times is stored ten times, and git cannot diff binaries well. Every fresh clone downloads the whole history. CI runners usually start from a fresh clone, so the cost is paid on every job.

**How to confirm it.** Check repository size and the largest objects in history with git tooling. Look at the clone step duration in CI logs. A clone step that dominates the job is the sign.

**Going deeper (advanced).** Partial clone and sparse checkout reduce what a client downloads, and many hosts support them. A history rewrite with git filter-repo can remove old large blobs but changes every commit hash after the point of the change, so signed tags and references in tickets break. Pre-receive hooks or platform push rules can reject large files at the server, which is stronger than a CI check because it stops the file from entering history at all.

**Fix now.** Use shallow clones in CI to fetch only the latest commit. Cache the repository on runners.

**Fix for good.** Move large files to Git LFS or an artifact store and keep only pointers in git. Add a size check in CI that blocks new large files. If history is already huge, plan a careful history rewrite with everyone informed.

**Trade-offs.** History rewrites break every existing clone and every open pull request. LFS adds a second storage system to manage and pay for.

> **Say it in an interview.** Git is for source, not for big binaries. I keep large files in LFS or an artifact store, block them with a size check, and use shallow clones in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20large-binary-git).

<a id="monorepo-shared-lib-blast"></a>
### A shared library change breaks forty services at once

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A small behaviour change in a widely used library. | Consumers pick up library changes immediately and nothing tests them against the change before it lands. | Before changing shared code, ask who depends on it and test them too. |

**In plain words.** Teams often share common code like logging or authentication helpers. That saves effort. But when you change shared code, you change it for everyone at once. A change that is fine for your service can break another team's service that used it differently.

**Step by step.**

1. A team changes how a shared logger formats errors.
2. Their own tests pass and the change merges.
3. Every service rebuilds with the new library on its next commit.
4. Services that parse log lines for alerts stop matching.
5. Some services fail at startup because of a changed default.
6. Teams across the company open incidents at the same time.
7. The library change is reverted and consumer tests are added.

**Key terms.** Reverse dependency: A project that depends on the one you are changing. Blast radius: How much breaks when one change goes wrong. Deprecation: Marking something as going away before you remove it.

**What you see.** A small change to a common logging library merges. Within the hour, deploys of many unrelated services start failing or behaving oddly.

**Why it happens.** In a monorepo, or with internal libraries pinned to latest, every consumer picks up the change on its next build. The author tested their own use. Other consumers relied on behaviour the author did not know about. The blast radius of the change is every service that depends on the library.

**How to confirm it.** Failures across many services that share one dependency. The first failing build of each service includes the same library commit.

**Going deeper (advanced).** Hyrum's law says every observable behaviour of an API will be relied on by somebody, given enough users. That is why shared library changes surprise authors. Large monorepo shops run global presubmits for core libraries using the dependency graph and large-scale change tooling. For polyrepos, a dependency bot with consumer test runs gives similar safety at lower cost.

**Fix now.** Revert the library change. Rebuild the affected services.

**Fix for good.** Know the reverse dependency graph and run consumer tests when a shared library changes. Version shared libraries and roll changes out to consumers in waves. Keep library APIs small and deprecate before removing.

**Trade-offs.** Versioning slows the spread of fixes as well as bugs. Running every consumer's tests is expensive. Pick the trade-off per library based on how many depend on it.

> **Say it in an interview.** A shared library has the blast radius of all its consumers. I test reverse dependencies and roll out library changes in waves.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20monorepo-shared-lib-blast).

---

## Supply chain and security

<a id="unpinned-action-compromised"></a>
### A third-party CI action is compromised and your pipeline runs it

*Delivery metrics.* Failure: A popular action's version tag now points to malicious code. Fix: Pin actions to a full commit SHA and review updates.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An attacker gains write access to a popular action and moves its tags. | Pipelines ran mutable references to third-party code with access to secrets. | Anything your pipeline runs is part of your supply chain. Pin it and limit what it can reach. |

**In plain words.** CI pipelines often reuse small building blocks written by other people, called actions. You usually refer to them by a version name like v4. That name is just a label the author can move. If a bad actor takes over the author's account, they can point the label at harmful code, and your pipeline runs it with your secrets.

**Step by step.**

1. Your workflow uses a third-party action at tag v4.
2. An attacker gets a token with write access to the action's repository.
3. The attacker moves the v4 tag to a malicious commit.
4. Your next pipeline run fetches and executes that commit.
5. The malicious step reads secrets from the runner and prints or sends them.
6. A security advisory is published days later.
7. You rotate secrets, pin to a SHA and review which jobs had access.

**Key terms.** Action: A reusable step in a CI workflow, often from a public repository. SHA pinning: Referencing code by its full commit hash, which cannot be moved. Secret: A credential such as a token or password stored for use by the pipeline.

**What you see.** Nothing changed in your repository, but a security advisory says an action you use was compromised. Your workflow logs from the last day may contain your secrets.

**Why it happens.** A workflow that references an action by a tag like v4 runs whatever commit that tag points to today. Tags can be moved. If an attacker gets write access to the action's repository, they can move the tag to malicious code. Every pipeline that uses the tag runs it on the next trigger, with access to the secrets and tokens of that job.

**How to confirm it.** Watch security advisories for the actions you use. Inventory every third-party action and the reference style across repositories. Look in job logs for unexpected output, encoded blobs or network calls.

**Going deeper (advanced).** A full commit SHA is immutable, but a pinned action can still call other actions or download scripts by tag, so check what the action itself pulls in. Some platforms support allowlists at the organization level and a policy that requires SHA pins. Short-lived OIDC credentials reduce the value of stolen tokens. Workflows triggered by pull requests from forks should never get secrets. Audit which workflows have write permissions on the repository token.

**Fix now.** Stop the affected workflows. Rotate every secret those jobs could read. Check logs for leaked values and delete exposed logs. Pin to a known good commit.

**Fix for good.** Pin third-party actions to a full commit SHA. Let a bot propose updates so changes are reviewed. Allowlist which actions can run. Give jobs the least permissions and short-lived credentials so a compromise has less to steal.

**Trade-offs.** SHA pins do not get fixes automatically, so you need an update bot and the habit of reviewing it. Allowlists add friction for teams that want to try new actions.

> **Say it in an interview.** A tag is a pointer someone else controls. I pin third-party actions to commit SHAs, update them through reviewed pull requests, allowlist actions and keep job permissions minimal so a compromise has little to take.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20unpinned-action-compromised).

<a id="typosquatting"></a>
### A typosquatted package sneaks into the build

*Delivery metrics.* Failure: A developer installs a package with a name one letter off. Fix: Dependency review and an allowlist for new packages.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A mistyped install command or a copied snippet. | Any developer could add any package from a public registry with no review. | New dependencies deserve the same review as new code, because they are new code. |

**In plain words.** Public package stores let anyone publish. A trick called typosquatting is publishing a harmful package with a name almost the same as a famous one. If you type the name wrong, you get the fake. It might even work like the real one while it quietly steals your passwords.

**Step by step.**

1. An attacker publishes a package with a near-miss name.
2. A developer mistypes the name in an install command.
3. The package's install script runs on the laptop and in CI.
4. The script copies environment variables to a remote server.
5. Tests pass because the package also wraps the real one.
6. A reviewer or scanner spots the odd name and install script.
7. The team removes it, rotates tokens and adds dependency review.

**Key terms.** Typosquatting: Publishing a package with a name close to a popular one to catch typos. Install script: Code a package runs automatically when it is installed. Allowlist: A list of things that are permitted. Everything else is blocked.

**What you see.** A new dependency with a name very close to a popular one appears in a pull request. It works, but it also runs an install script that contacts an unknown server.

**Why it happens.** Attackers publish packages whose names look like popular ones, with a typo or a swapped dash. A tired developer or a copied command installs the wrong one. Install scripts run with the developer's or the runner's permissions, so the package can steal tokens or plant code.

**How to confirm it.** Review new dependencies in every pull request. Compare names against known popular packages. Look for install scripts, low download counts and recent creation dates.

**Going deeper (advanced).** Related attacks include dependency confusion, where a public package shadows a private package with the same name, and starjacking, where a package points to a popular repository to look trustworthy. Scoped namespaces and registry configuration that pins private names to the private registry close the confusion gap. Provenance attestations let you check that a package was built from a stated source repository.

**Fix now.** Remove the package, rotate credentials on any machine that installed it and check for persistence.

**Fix for good.** Require review for new dependencies with an automated diff of added packages. Route installs through a mirror with an allowlist or malware scanning. Disable install scripts by default where the ecosystem allows it.

**Trade-offs.** Allowlists slow down adding legitimate packages. Keep the review quick and documented so people do not route around it.

> **Say it in an interview.** Adding a dependency is giving code execution to a stranger. I review new packages, route installs through a scanned mirror and disable install scripts by default.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20typosquatting).

<a id="secret-committed"></a>
### A cloud key is committed to the repository

*Delivery metrics.* Failure: A developer commits a long-lived cloud access key. Fix: Secret scanning in pre-commit, CI and push protection.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A key pasted into a config file for a quick test. | Long-lived keys existed and nothing blocked them from reaching git. | Revoke first. History is forever, so assume any committed secret is public. |

**In plain words.** A secret is a password or key that lets software talk to a service. If it ends up in your code repository, everyone with access to the code has it too. If the repository is public, automated bots find it within minutes. Removing it later does not help, because git remembers old versions.

**Step by step.**

1. A developer adds a cloud key to a config file to test quickly.
2. The file is committed and pushed.
3. The repository is public, or later becomes public.
4. A bot finds the key and starts launching machines.
5. The provider sends a leak alert or the bill spikes.
6. The team revokes the key and checks what it was used for.
7. Push protection and short-lived credentials are rolled out.

**Key terms.** Secret scanning: Automated search for credentials in code and history. Push protection: A server check that rejects pushes containing secrets. Revocation: Making a credential stop working.

**What you see.** A provider emails you that a key was found in a public repository. Or the cloud bill shows instances you never launched in a region you never use.

**Why it happens.** Keys in source code spread everywhere the code goes: forks, clones, CI logs and backups. Deleting the line does not remove it from history. Bots scan public repositories constantly and use new keys within minutes. A long-lived key with broad permissions is the worst case.

**How to confirm it.** Secret scanning on the repository and history. Provider leak notifications. Cloud audit logs showing the key used from unknown addresses.

**Going deeper (advanced).** Rotate rather than only revoke when other systems depend on the key, and check every place the key could have been cached. Scanners combine pattern matching for known token formats with entropy checks for generic secrets. Many providers run partner programs that auto-revoke tokens found in public code. A history rewrite helps with hygiene but not with exposure, because clones and forks keep the old commits.

**Fix now.** Revoke the key first, then investigate. Check audit logs for its use. Remove it from history only after it is revoked.

**Fix for good.** Turn on push protection that blocks commits with secrets. Run secret scanning in pre-commit hooks and CI. Replace long-lived keys with short-lived federated credentials. Keep secrets in a secret manager, never in files.

**Trade-offs.** Scanners have false positives that annoy developers. Tune them and allow documented exceptions rather than turning them off.

> **Say it in an interview.** A committed secret is compromised, full stop. I revoke first, investigate second, and prevent it with push protection and short-lived credentials so there are fewer long-lived keys to leak.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20secret-committed).

<a id="secrets-in-ci-logs"></a>
### A debug step prints secrets into CI logs

*Delivery metrics.* Failure: A script echoes its environment into the job log. Fix: Register secrets for masking and never print the environment.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A debugging step that prints the environment. | Masking was relied on as the only control and logs were widely readable. | Logs are data. Treat what goes into them as if it will be read by the wrong person. |

**In plain words.** CI systems try to hide secrets in their logs by replacing them with stars. That only works if the secret appears exactly as stored. If a script prints all its settings, or changes the secret's format, the hiding fails and the real value appears in a log that many people can read.

**Step by step.**

1. A build fails and a developer adds a step that prints the environment.
2. The environment includes a database password.
3. Masking catches some values but misses an encoded one.
4. The log is kept for months and readable across the organization.
5. Someone notices the password while debugging another issue.
6. The team rotates the password and removes the step.

**Key terms.** Masking: Replacing known secret values with stars in logs. Shell tracing: A shell mode that prints every command with its arguments. Retention: How long data is kept before deletion.

**What you see.** Someone notices a database password in plain text in a build log. The logs are readable by everyone in the organization and kept for ninety days.

**Why it happens.** CI systems mask secrets they know about, but only in the exact form they were given. Printing the whole environment, a base64 encoded value or a secret built from parts bypasses masking. Logs are often widely readable and long-lived, and public repositories may have public logs.

**How to confirm it.** Search logs for known secret formats. Look for steps that print the environment or enable shell tracing. Secret scanners can scan log archives too.

**Going deeper (advanced).** Attacks on CI often aim at logs. Malicious steps encode secrets twice so masking cannot match them, then print them. Public repositories with public logs make this an exfiltration path with no network call. Some CI systems support adding a mask at runtime for values created during the job. Restrict who can view logs for release jobs, and separate build jobs that need no secrets from deploy jobs that do.

**Fix now.** Rotate the exposed secret. Delete the affected logs. Remove the debug step.

**Fix for good.** Register every secret with the CI system so it is masked. Mask derived values too. Ban environment dumps and shell tracing in shared templates. Limit log access and retention.

**Trade-offs.** Less logging makes debugging harder. Log what you need, never the credentials.

> **Say it in an interview.** Masking only catches the exact string, so I never print environments, register derived values as secrets, and treat logs as sensitive with limited access and retention.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20secrets-in-ci-logs).

<a id="overly-broad-ci-token"></a>
### The CI token can do anything

*Delivery metrics.* Failure: Every job gets an admin token for the cloud and the repository. Fix: Least-privilege, short-lived tokens per job.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A compromised step in any job. | One broad, long-lived credential shared by every job. | Assume any job can be compromised and limit what it could do. |

**In plain words.** A token is a key that lets the pipeline do things. If you hand every pipeline step the master key to everything, then a problem in any step, even a small test, can open every door. Giving each step only the keys it needs limits the damage.

**Step by step.**

1. The team creates one admin token for CI to keep things simple.
2. Every job, including pull request tests, can read it.
3. A test dependency is compromised.
4. Its install script reads the admin token from the environment.
5. The attacker uses it to change production infrastructure.
6. The team rotates the token and moves to per-job federated roles.

**Key terms.** Least privilege: Giving only the permissions needed for the task. OIDC federation: Exchanging a CI identity for short-lived cloud credentials without stored keys. Environment protection: Rules such as approvals before a job can use production secrets.

**What you see.** A test job that only needed to read code had admin rights to production. After a dependency compromise, the attacker used that token to create users and change infrastructure.

**Why it happens.** It is easy to give CI one admin credential that works for everything. Then every job, including those that run untrusted code like pull request tests, holds that power. Any compromise of any step becomes a compromise of production.

**How to confirm it.** List the permissions of every token and role CI uses. Check which jobs actually use which permissions. Cloud access analysis tools can show unused permissions.

**Going deeper (advanced).** OIDC trust policies must be specific. A cloud role that trusts any repository in an organization, or any branch, can be assumed by a pull request from a fork or a test branch. Bind the trust to the exact repository, branch or environment claim. The repository token's default permissions should be read-only, with jobs asking for write explicitly. Review trust policies like firewall rules.

**Fix now.** Rotate the token and scope it down. Remove secrets from jobs that run untrusted code.

**Fix for good.** Give each job only what it needs. Use OIDC federation so cloud roles are short-lived and bound to a repository, branch and environment. Separate build jobs from deploy jobs. Require approval for production environments.

**Trade-offs.** Many narrow roles are more work to manage. Start with the biggest risks: production write access and anything reachable from pull requests.

> **Say it in an interview.** Every CI job is a place an attacker might run code. I give jobs short-lived, narrowly scoped credentials bound to the branch and environment, and keep production deploy rights away from build and test jobs.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20overly-broad-ci-token).

<a id="self-hosted-runner-compromise"></a>
### A persistent self-hosted runner is backdoored

*Delivery metrics.* Failure: A job leaves a backdoor on a long-lived runner that later jobs use. Fix: Ephemeral runners, one fresh machine per job.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An untrusted job runs on a shared long-lived runner. | Runners were reused across trust levels and never reset. | Build machines should be cattle that live for one job, not pets. |

**In plain words.** A runner is the computer that builds your code. If the same computer is reused for every job and never wiped, one bad job can leave something behind that affects every later job. A fresh computer for each job means nothing carries over.

**Step by step.**

1. A team runs a few self-hosted runners that live for months.
2. Public pull requests are allowed to run on them.
3. An attacker opens a pull request that replaces a build tool on the runner.
4. The pull request is closed, but the change stays on the machine.
5. A release build runs on the same runner and uses the poisoned tool.
6. The release contains a backdoor while the source stays clean.
7. The team moves to ephemeral runners and separate pools.

**Key terms.** Self-hosted runner: A CI runner you operate yourself instead of using the provider's. Ephemeral: Created for one use and destroyed afterwards. Trust level: How much you trust the code a job runs.

**What you see.** Release builds contain code nobody wrote. The source repository is clean. The runner that built them has a strange process and a modified tool on its path.

**Why it happens.** A long-lived runner keeps files and processes between jobs. If any job runs untrusted code, for example a pull request from a fork, it can modify the runner. Later jobs, including release builds with signing keys, run on a poisoned machine.

**How to confirm it.** Compare runner disk images with a known baseline. Look for processes that outlive jobs. Check whether public repositories or fork pull requests can use self-hosted runners.

**Going deeper (advanced).** This is the build-system variant of the attack seen in major supply chain compromises, where the build environment, not the source, was altered. SLSA build levels ask for isolated, ephemeral builds and signed provenance. Autoscaling controllers for Kubernetes or cloud instances make ephemeral runners practical. Network egress limits on build runners stop exfiltration and downloads from unknown hosts.

**Fix now.** Take the runner offline, keep it for forensics and rebuild artifacts on clean runners. Rotate secrets that jobs on it could read.

**Fix for good.** Use ephemeral runners that are created for one job and destroyed after. Never let untrusted code run on runners that build releases. Separate runner pools by trust level.

**Trade-offs.** Ephemeral runners start slower and lose local caches. Use a remote cache and prebuilt images to win the speed back.

> **Say it in an interview.** A persistent runner is shared state between jobs of different trust levels. I use ephemeral runners, split pools by trust and keep fork pull requests far from release runners.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20self-hosted-runner-compromise).

<a id="unsigned-artifacts"></a>
### Nobody can prove an image came from your pipeline

*Delivery metrics.* Failure: Images are pushed by many people and tools without signatures. Fix: Sign images in CI and verify signatures at admission.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An audit or an incident asks where an image came from. | The cluster trusted the registry and the registry trusted anyone with push access. | Trust should be checked at the point of use, not assumed from the location. |

**In plain words.** A signature on software is like a wax seal on a letter. It shows who sent it and that nobody changed it on the way. If your pipeline signs every image it builds, and the cluster only runs signed images, then an image built on someone's laptop or altered in the registry will be refused.

**Step by step.**

1. Several people and tools can push images to the registry.
2. A developer pushes a quick fix image built on a laptop.
3. Production runs it with no record of how it was built.
4. An auditor asks for proof of origin for every running image.
5. The team cannot answer for several images.
6. Signing in CI and verification at admission are rolled out.

**Key terms.** Image signature: A cryptographic signature attached to a container image. Provenance: A signed record of how and where an artifact was built. Admission policy: A rule the cluster checks before it accepts a workload.

**What you see.** During a security review you are asked which images in production came from CI and which were pushed by hand. There is no way to tell.

**Why it happens.** A registry accepts any image from anyone with push rights. Without a signature from the pipeline, a hand-built or tampered image looks the same as a real one. The cluster runs whatever it is told to run.

**How to confirm it.** List images running in production and check for signatures and provenance. Look at registry audit logs for pushes that did not come from CI identities.

**Going deeper (advanced).** Sigstore's cosign supports keyless signing with short-lived certificates bound to an OIDC identity, recorded in a transparency log. Verification should check the identity and issuer. If it only checks that a signature exists, any signer passes. Policy engines such as Kyverno or Sigstore policy-controller can enforce this. Sign the digest, not the tag, because tags move.

**Fix now.** Restrict push rights to the CI identity. Rebuild and redeploy anything with unknown origin.

**Fix for good.** Sign images in CI, for example with keyless signing tied to the pipeline identity. Attach provenance and an SBOM. Verify signatures with an admission policy so the cluster refuses unsigned images.

**Trade-offs.** Admission verification adds a dependency on the policy engine and can block deploys if misconfigured. Start in audit mode and keep a break-glass path.

> **Say it in an interview.** Signing answers 'did this come from our pipeline'. I sign in CI, attach provenance and verify at admission, starting in audit mode before enforcing.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20unsigned-artifacts).

<a id="base-image-cves"></a>
### Old base images carry hundreds of known vulnerabilities

*Delivery metrics.* Failure: Services build on base images that have not been updated in a year. Fix: Scan images and rebuild on patched bases automatically.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A widely exploited vulnerability in a common library. | Images were built once and never rebuilt, with no inventory of which bases were in use. | Patching is a delivery problem. If rebuilding is hard, you will not patch. |

**In plain words.** A container image starts from a base, like a small operating system. When the base gets security fixes, your image does not change until you build it again. Images that nobody rebuilds keep their old holes forever.

**Step by step.**

1. Services are built on a base image and deployed.
2. Some services do not change for months, so they are never rebuilt.
3. Security fixes land in the upstream base.
4. Running images still contain the old libraries.
5. A serious vulnerability is announced in one of them.
6. Nobody can quickly list which services are affected.
7. The team adds scanning, an inventory and automatic rebuilds.

**Key terms.** Base image: The image that a container image is built on top of. CVE: A public identifier for a known security vulnerability. Distroless: A minimal image with only the app and its runtime dependencies.

**What you see.** A scanner reports hundreds of known vulnerabilities across production images. One of them is being exploited in the wild. Nobody knows which services use the affected base.

**Why it happens.** Base images are frozen at build time. If a service has not been rebuilt in months, it still contains old libraries, even if the base image upstream was patched. Without scanning and automatic rebuilds, vulnerabilities pile up quietly.

**How to confirm it.** Scan images in the registry and running in clusters. Group findings by base image. Check the build date of each running image.

**Going deeper (advanced).** Scanners report many vulnerabilities that are not reachable in your code. Prioritise by exploitability, exposure and whether a fix exists. VEX documents can mark findings as not affected. SBOMs stored next to images make 'which services contain library X' a query instead of a project. Rebuilds should promote through the same pipeline as code changes, not bypass it.

**Fix now.** Rebuild the most exposed services on a patched base and redeploy them first.

**Fix for good.** Use a small set of approved base images owned by a platform team. Rebuild dependents automatically when a base is patched. Scan in CI and in the registry. Prefer minimal or distroless bases with fewer packages.

**Trade-offs.** Automatic rebuilds create many deploys. You need good tests and progressive delivery so routine rebuilds are boring.

> **Say it in an interview.** An image is a snapshot that ages. I keep few approved bases, rebuild dependents when a base is patched, scan continuously and keep images minimal.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20base-image-cves).

<a id="oidc-trust-too-broad"></a>
### The cloud role trusts every branch and every fork

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A pipeline run from a branch that should not deploy. | A wildcard trust policy accepted more identities than intended. | Federation moves the secret into the trust policy. Review it like one. |

**In plain words.** Modern pipelines can log in to the cloud without a stored password. The pipeline shows an ID card that says which repository and branch it is. The cloud decides whether to accept that card. If the cloud accepts any card from your company, then any branch, even an experimental one, can act as production.

**Step by step.**

1. The team moves from stored keys to OIDC federation.
2. The trust policy accepts any branch in the repository.
3. A contributor opens a branch that changes the workflow.
4. The workflow runs and assumes the production role.
5. It can now change production resources.
6. The team binds the role to a protected environment with approval.

**Key terms.** Trust policy: The rule that says who may assume a cloud role. Subject claim: The part of the CI token that names the repository and branch. Audience: The intended receiver of a token, which the cloud should check.

**What you see.** A pull request from a contributor's branch was able to assume the production deploy role. The pipeline had no stored keys, so everyone thought it was safe.

**Why it happens.** OIDC federation swaps a CI identity token for cloud credentials. The cloud role's trust policy decides which tokens are accepted. If it checks only the organization, or uses a wildcard for the branch, then any repository or branch in scope can assume it, including ones that run untrusted code.

**How to confirm it.** Read every role trust policy that accepts CI tokens. Look for wildcards in the subject claim and missing audience checks. Review cloud audit logs for role assumptions from unexpected branches.

**Going deeper (advanced).** Different CI systems put different values in the subject claim, such as the branch, the tag, the environment or the pull request. Environment-based claims are strongest when the environment requires approval and only runs from protected branches. Some clouds support extra condition keys such as the workflow file or job, which lets you pin a role to one reusable deploy workflow.

**Fix now.** Tighten the trust policy to the exact repository and the protected branch or environment.

**Fix for good.** Bind production roles to a protected environment claim that needs approval. Use separate roles for plan and apply. Check trust policies with policy as code. Alert on assumptions from unexpected subjects.

**Trade-offs.** Tight trust policies need updating when repositories or environments are renamed. That small cost is the point of the control.

> **Say it in an interview.** Removing stored keys is half the job. The trust policy decides who can become the role, so I bind it to the exact repository and a protected environment.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20oidc-trust-too-broad).

<a id="dependency-confusion"></a>
### Dependency confusion: the public package wins

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An attacker publishes a public package with an internal name. | Resolution mixed public and private sources with no rule for which one owns a name. | Every package name needs exactly one source of truth. |

**In plain words.** Companies often have private packages next to public ones. If the installer looks in both places and takes the newest version it finds, a stranger can publish a public package with your private name and a huge version number. Your builds would then grab the stranger's package.

**Step by step.**

1. Your company uses an internal package called acme-utils.
2. The name leaks in a public file.
3. An attacker publishes acme-utils version 99 publicly.
4. Builds check both registries and pick the higher version.
5. The attacker's install script runs in CI.
6. The team scopes internal names to the private registry.

**Key terms.** Scope: A namespace prefix for packages, such as an organization name. Registry: A server that hosts packages. Resolution: How the package manager decides which version and source to use.

**What you see.** Builds start pulling a package with the same name as your internal one, but from the public registry and with a higher version number.

**Why it happens.** Package managers configured with both a private and a public registry may pick the highest version across both. An attacker who learns an internal package name can publish it publicly with a big version number. Builds then fetch the attacker's package.

**How to confirm it.** Check resolved package sources in lockfiles. Search public registries for your internal package names. Look for unexpected install scripts.

**Going deeper (advanced).** Each ecosystem handles this differently. npm scopes, Python index configuration, and Maven repository ordering all have traps. A single proxy that fronts both private and public registries and refuses public packages with internal names is the most reliable fix. Lockfiles with integrity hashes also block silent source changes.

**Fix now.** Pin the internal package to the private registry and rebuild. Investigate machines that installed the public copy.

**Fix for good.** Use scoped names for internal packages and configure the scope to resolve only from the private registry. Register your scope publicly so nobody else can. Route all installs through one proxy with clear rules.

**Trade-offs.** Migrating to scoped names touches many projects. Do it once and enforce it for new packages.

> **Say it in an interview.** If resolution can pick public over private for the same name, an attacker can win. I use scoped internal names pinned to the private registry and one proxy with clear rules.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20dependency-confusion).

<a id="sbom-missing"></a>
### A new vulnerability is announced and nobody knows where the library is

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A widely used library vulnerability is announced. | No inventory of what is inside each artifact. | You cannot patch what you cannot find. |

**In plain words.** An SBOM is an ingredients list for software. It says which libraries and versions are inside a program. When a library turns out to have a dangerous flaw, you search the ingredients lists instead of opening every box by hand.

**Step by step.**

1. A serious flaw is announced in a popular library.
2. Leadership asks which products use it.
3. Teams search their code, but the library comes in through other libraries.
4. Some images contain a copy nobody knew about.
5. The answer takes days and is still incomplete.
6. The team starts generating and indexing SBOMs in CI.

**Key terms.** SBOM: Software bill of materials, a list of components in an artifact. SPDX and CycloneDX: Two common SBOM formats. Transitive: Pulled in indirectly by another dependency.

**What you see.** A critical library vulnerability is in the news. Leadership asks which services are affected. Teams spend days grepping repositories and container images.

**Why it happens.** Without a software bill of materials for each artifact, the question 'what is inside this image' needs a manual search. Transitive dependencies and vendored copies hide in places nobody looks.

**How to confirm it.** Try to answer 'which running services include library X version Y' in under an hour. If you cannot, you have this gap.

**Going deeper (advanced).** Generate SBOMs from the built artifact rather than the manifest, so vendored and system packages appear. Attach them as signed attestations so they cannot be swapped. Combine with VEX to record which findings do not apply. Some regulations and customers now ask for SBOMs, which makes this a delivery requirement as well as a security one.

**Fix now.** Scan running images with a tool that lists packages, and start from the internet-facing services.

**Fix for good.** Generate an SBOM for every artifact in CI and store it next to the image. Index SBOMs so you can query by package. Link artifacts to running workloads.

**Trade-offs.** SBOMs are only useful if they are complete and queryable. Generating them without an index gives you files nobody reads.

> **Say it in an interview.** When the next big library vulnerability lands, the question is where it is running. I generate SBOMs in CI, index them and link them to what is deployed.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20sbom-missing).

---

## GitOps and Kubernetes delivery

<a id="gitops-broken-manifest"></a>
### GitOps syncs a broken manifest to every cluster at once

*Delivery metrics.* Failure: A bad change in the shared base syncs to all clusters. Fix: Sync one cluster first, check health, then the rest.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A mistake in a shared base or common overlay. | Every cluster tracked the same branch with auto-sync and no staging. | Fast global propagation needs a canary, even when the change is just YAML. |

**In plain words.** GitOps means a robot in each cluster watches a git repository and makes the cluster match it. That is great for consistency. But if a mistake lands in git, every robot copies the mistake into its cluster at the same time. Letting one cluster go first gives you a chance to catch it.

**Step by step.**

1. All clusters sync from the main branch of one repository.
2. A shared base file gets a wrong image name.
3. The pull request passes a basic lint and merges.
4. Every cluster syncs the change within minutes.
5. Pods crash in all regions at once.
6. The team reverts the commit and waits for the syncs.
7. They add staged promotion between clusters.

**Key terms.** GitOps: Running infrastructure from git, with controllers that apply what git says. Overlay: A set of changes on top of a shared base, often per environment. Auto-sync: Applying changes from git automatically without a human.

**What you see.** A pull request to a shared base folder merges. Within minutes every cluster has crash-looping pods, in every region.

**Why it happens.** GitOps controllers apply what is in git, fast and everywhere. That is the feature. If a shared base or a common overlay is wrong, every cluster that uses it gets the mistake at about the same time. There is no canary between git and the fleet unless you build one.

**How to confirm it.** Sync events in every cluster at the same commit. Failures that start at the same time across regions.

**Going deeper (advanced).** Promotion can be done with separate branches or folders per wave, or with a tool that updates the revision per cluster after health checks. Argo CD ApplicationSets with progressive syncs and Flux with dependencies between Kustomizations both support waves. Render every overlay in CI and run schema and policy checks on the output, because the bug is usually in the combination, not the base.

**Fix now.** Revert the commit in git and let the controllers sync again. Pause auto-sync if the revert is slow.

**Fix for good.** Stage syncs. Point one cluster or environment at a new revision first, check health, then promote to the rest. Render and validate manifests in CI. Keep shared bases small and review changes to them carefully.

**Trade-offs.** Staged syncs slow down urgent fixes too. Allow a fast path that still goes through one cluster first.

> **Say it in an interview.** GitOps makes git a global deploy button. I stage syncs by cluster with health checks between them and validate rendered manifests in CI.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20gitops-broken-manifest).

<a id="helm-values-drift"></a>
### Helm values in prod drift from staging

*Delivery metrics.* Failure: Prod has extra values nobody remembers adding. Fix: One chart, one values base, small explicit overlays.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A chart upgrade that interacts with a prod-only value. | Per-environment values grew without review. | Know exactly how prod differs from where you test. |

**In plain words.** Helm charts are templates for Kubernetes apps, filled in with values. Each environment can have its own values. Over time prod collects extra values that staging never had. When you upgrade the chart, staging works fine but prod, with its extra values, breaks.

**Step by step.**

1. A prod incident is fixed by setting a value only in prod.
2. Staging never gets that value.
3. A new chart version changes how that value is used.
4. The upgrade passes in staging.
5. In prod the value now produces a broken config.
6. The team adds rendered diffs per environment in CI.

**Key terms.** Helm chart: A package of Kubernetes templates. Values file: Settings that fill in a chart's templates. Rendered manifest: The final Kubernetes YAML after templates and values are combined.

**What you see.** A chart upgrade that worked in staging breaks in prod. Prod sets a value that staging does not, and the new chart treats it differently.

**Why it happens.** Each environment collects its own overrides over time. Some were for incidents, some for experiments. Nobody tests the combination of a new chart with prod's unique values until prod.

**How to confirm it.** Diff rendered manifests of staging and prod for the same chart version. Look for values only one environment sets.

**Going deeper (advanced).** Tools such as helm diff and argocd app diff show the rendered change per environment. Storing rendered manifests in git, sometimes called the rendered manifests pattern, makes every change reviewable as plain YAML. Schema files for values catch typos and type mistakes.

**Fix now.** Roll back the chart in prod and compare rendered output.

**Fix for good.** Keep a shared values base and small, explicit per-environment overlays. Render and diff every environment in CI for each chart change. Remove values nobody can explain.

**Trade-offs.** Some differences between environments are real, such as sizes and endpoints. Keep them in a small, documented list.

> **Say it in an interview.** Staging only predicts prod if their differences are small and known. I render and diff every environment in CI and keep overlays minimal.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20helm-values-drift).

<a id="admission-webhook-blocks-deploys"></a>
### A failing admission webhook blocks every deploy

*Delivery metrics.* Failure: The policy webhook is down and set to fail closed. Fix: Fail open for non-critical webhooks, with a short timeout.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Webhook pods crash or become unreachable. | A fail-closed webhook with broad scope and no exemption for itself. | A gate must not be able to lock itself in. |

**In plain words.** Kubernetes can ask a helper program to approve each change before saving it. If the helper is down and the rule says 'reject when unsure', every change is rejected. If the helper's own repair is also a change, you cannot even fix the helper.

**Step by step.**

1. A policy engine runs as an admission webhook.
2. Its failure policy is set to reject on error.
3. A node failure takes down its pods.
4. The API server cannot reach the webhook.
5. All deploys and pod creations are rejected.
6. The webhook cannot be redeployed because it also covers its namespace.
7. An admin removes the webhook config and restores service.

**Key terms.** Admission webhook: A service the API server calls to approve or change objects. Failure policy: What happens when the webhook cannot answer: fail or ignore. Fail closed: Reject when the check cannot run.

**What you see.** Every deploy fails with 'failed calling webhook'. Nothing can be created or updated, including the fix for the webhook itself.

**Why it happens.** Admission webhooks check objects before the API server stores them. If a webhook is set to fail closed and its pods are down, the API server rejects every matching request. If the webhook covers its own namespace, you cannot even redeploy it.

**How to confirm it.** API errors naming the webhook. Webhook pods not ready. Failure policy set to Fail.

**Going deeper (advanced).** Namespace and object selectors limit what the webhook sees. timeoutSeconds caps the wait. The API server metrics show webhook latency and rejections. Some policy engines can run in audit mode, which records violations without blocking. Built-in ValidatingAdmissionPolicy runs inside the API server and removes the network hop for many policies.

**Fix now.** Exempt the system and webhook namespaces, or temporarily change the failure policy, then fix the webhook pods.

**Fix for good.** Use fail open with a short timeout for webhooks that are not security-critical. Exclude kube-system and the webhook's own namespace. Run webhooks with several replicas and a disruption budget. Alert on webhook latency and errors.

**Trade-offs.** Fail open means some objects skip policy while the webhook is down. For security-critical policies keep fail closed but make the webhook highly available.

> **Say it in an interview.** A fail-closed webhook is a single point of failure for the whole control plane. I scope it tightly, exclude system namespaces, run it highly available and fail open where policy is not critical.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20admission-webhook-blocks-deploys).

<a id="crd-upgrade-ordering"></a>
### Custom resources are applied before their CRD exists

*Delivery metrics.* Failure: Manifests using a new CRD version sync before the CRD. Fix: Apply CRDs in an earlier wave than their users.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A chart or operator upgrade that adds or changes CRDs. | The delivery tool had no ordering between definitions and their users. | Dependencies between objects must be explicit in delivery. |

**In plain words.** Kubernetes lets you add new kinds of objects with a definition called a CRD. Before you can create an object of that kind, the definition must exist. If both arrive at the same time and the objects come first, Kubernetes says it has never heard of that kind and rejects them.

**Step by step.**

1. An operator upgrade adds a new CRD version.
2. GitOps syncs all manifests in one pass.
3. Custom resources using the new version are sent first.
4. The API server rejects them as unknown.
5. The CRD lands later, but the sync is already marked failed.
6. The team moves CRDs to an earlier sync wave.

**Key terms.** CRD: Custom resource definition, which adds a new object type to Kubernetes. Sync wave: An ordered stage in an Argo CD sync. Operator: A controller that manages an app using custom resources.

**What you see.** A sync fails with 'no matches for kind'. Half the objects applied, half did not. A controller is running with a new version but its custom resources are missing.

**Why it happens.** Custom resources need their definition to exist first. If a GitOps sync applies everything at once, or in the wrong order, the API server rejects objects whose kind it does not know yet. Upgrades that change CRD versions can also leave old and new versions mixed.

**How to confirm it.** Sync errors with no matches for kind or unknown version. CRD versions that differ from what the controller expects.

**Going deeper (advanced).** Helm installs CRDs from the crds folder only on first install and never upgrades them, which surprises many teams. Flux Kustomization dependsOn and Argo CD sync waves give explicit order. Conversion webhooks between CRD versions add another dependency that must be up before objects are read.

**Fix now.** Apply the CRDs alone, then re-sync the rest.

**Fix for good.** Put CRDs in their own sync wave or Kustomization that runs first. Upgrade CRDs before controllers. Test upgrades in a cluster with the old versions installed.

**Trade-offs.** Separate waves make syncs slower and add configuration. They make failures clear and partial applies rare.

> **Say it in an interview.** Order matters in Kubernetes. CRDs first, then controllers, then custom resources. I encode that order in sync waves and test upgrades from the old version.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20crd-upgrade-ordering).

<a id="k8s-upgrade-removed-api"></a>
### A cluster upgrade removes an API your manifests still use

*Delivery metrics.* Failure: The upgraded cluster no longer serves an old API version. Fix: Scan for deprecated APIs and migrate before upgrading.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A minor version upgrade that removes old APIs. | Deprecation warnings were ignored and upgrades were not rehearsed with real workloads. | Read the warnings before they become errors. |

**In plain words.** Kubernetes changes over time. Old ways of describing objects are first marked as going away, then removed. If your files still use the old way when you upgrade, they stop working. Tools can scan your files and warn you before the upgrade.

**Step by step.**

1. Manifests use an old API version that still works.
2. The API server logs deprecation warnings nobody reads.
3. The cluster is upgraded to a version that removed it.
4. Deploys using the old version fail.
5. An old controller also stops reconciling.
6. The team adds deprecation scans to the upgrade checklist.

**Key terms.** API version: The version of a Kubernetes object type, like apps/v1. Deprecation: A notice that something will be removed in a future release. Upgrade rehearsal: Doing the upgrade in a non-prod cluster first with real workloads.

**What you see.** After a Kubernetes upgrade, deploys of some services fail and a controller stops working. The manifests use an API version the new release removed.

**Why it happens.** Kubernetes deprecates and later removes old API versions. Manifests, charts and controllers that still use them work until the upgrade, then fail. Deprecation warnings were printed for months but nobody read them.

**How to confirm it.** Apply errors that name an unknown API version. API server metrics for requests to deprecated APIs before the upgrade. Deprecation scanning tools.

**Going deeper (advanced).** Removed APIs are only one kind of upgrade risk. Changed labels and defaults also bite, as in the Reddit 2023 incident where a removed node label broke a networking component's selector. Tools such as kubent and pluto scan for deprecated APIs. The apiserver_requested_deprecated_apis metric shows live use. Managed providers publish upgrade insights that list clients calling removed APIs.

**Fix now.** Update the manifests to the supported version and re-sync. If a controller is broken, upgrade it.

**Fix for good.** Scan manifests and live clusters for deprecated APIs before every upgrade. Track API server deprecation metrics. Upgrade one non-prod cluster first and run the full delivery flow on it. Keep charts and operators current.

**Trade-offs.** Upgrade prep takes time every few months. Skipping it turns a routine upgrade into an incident.

> **Say it in an interview.** Kubernetes upgrades are delivery changes. I scan for removed APIs, read the changelog for behaviour changes and upgrade a non-prod cluster first with real deploys running.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20k8s-upgrade-removed-api).

<a id="kustomize-overlay-mistake"></a>
### A kustomize patch silently applies to the wrong objects

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A patch with a target broader than intended. | Reviewers saw the patch, not its effect on rendered manifests. | Review the output too, not only the instructions. |

**In plain words.** Kustomize lets you take a base set of files and patch them for each environment. A patch says 'find objects like this and change them'. If the 'like this' is too broad, it changes many objects. You only see that if you look at the final result.

**Step by step.**

1. An engineer adds a patch to lower memory for one service.
2. The patch targets all Deployments by kind.
3. The pull request diff shows a small patch file.
4. Reviewers approve it.
5. Every deployment gets the lower limit.
6. Pods across the namespace are killed for memory.
7. CI now posts rendered diffs on every pull request.

**Key terms.** Kustomize: A tool that builds Kubernetes YAML from a base plus patches. Patch target: The rule that selects which objects a patch changes. Render: Produce the final YAML from templates or overlays.

**What you see.** A patch meant for one deployment changes resource limits on every deployment in the overlay. Pods start getting killed for memory.

**Why it happens.** Kustomize patches can target objects by kind, name or labels. A broad target, or one that matches nothing after a rename, changes more or less than intended. The output is only visible if you render it.

**How to confirm it.** Render the overlay and diff it with the previous commit. Look for patches with broad targets.

**Going deeper (advanced).** Kustomize components and replacements reduce copy and paste but make the effect of a change harder to see. Tools such as flux build and kustomize build in CI plus a diff against main make review practical. Checking rendered manifests into git is another way to make every change explicit.

**Fix now.** Revert the patch and re-sync.

**Fix for good.** Render every overlay in CI and post the diff on the pull request. Use specific patch targets. Add policy checks on rendered output, such as limits and required labels.

**Trade-offs.** Rendered diffs can be long. Summarise changes by object so reviewers see the scope at a glance.

> **Say it in an interview.** Kustomize is easy to get wrong because the result is not in the diff. I render overlays in CI and review the rendered diff as well as the patch.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20kustomize-overlay-mistake).

<a id="namespace-deletion-cascade"></a>
### Pruning deletes a namespace and everything inside it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A refactor that moves manifests. | Pruning applied to high-impact objects with no preview or protection. | Deletes deserve more review than adds. |

**In plain words.** GitOps tools can remove things from the cluster when they are removed from git. That keeps things tidy. But a namespace is like a folder, and deleting it deletes everything inside. A simple file move in git can look like a delete to the tool.

**Step by step.**

1. A team reorganises folders in the GitOps repository.
2. The namespace manifest moves to a path the controller does not watch.
3. The controller sees the namespace as removed.
4. Pruning deletes the namespace.
5. Every workload and secret inside is deleted.
6. The team restores from git and backups and protects namespaces.

**Key terms.** Prune: Delete objects that are no longer in the desired state. Cascade delete: Deleting a parent object deletes its children too. Finalizer: A hook that runs before an object is fully deleted.

**What you see.** A folder is moved in the GitOps repository. The controller prunes what it no longer sees, including a namespace. All workloads and secrets in it are gone.

**Why it happens.** GitOps controllers with pruning delete objects that are no longer in git. A namespace deletion cascades to every object inside. A refactor that moves or renames a folder can look like a deletion to the controller.

**How to confirm it.** Controller events showing prune of a namespace. Sync of a commit that moved files.

**Going deeper (advanced).** Argo CD supports a Prune=false sync option per resource and Flux supports a prune disabled annotation. Backups with a tool such as Velero cover what git cannot, such as persistent volumes. A CI check that lists objects a sync would delete makes prunes visible in review.

**Fix now.** Restore the manifests in git and re-sync. Restore data from backups for anything stateful.

**Fix for good.** Mark namespaces and stateful objects to never be pruned. Require extra review for changes that remove namespaces. Preview prunes in CI.

**Trade-offs.** Disabling prune for some objects leaves orphans that need manual cleanup. That is safer than accidental deletion.

> **Say it in an interview.** Pruning is a delete button driven by git. I protect namespaces and stateful objects from prune and preview deletions before they happen.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20namespace-deletion-cascade).

<a id="argo-self-heal-fight"></a>
### On-call scales up by hand and GitOps scales it back down

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manual change during an incident. | The incident runbook did not account for the GitOps controller. | Know which automation will fight you before you need to fight a fire. |

**In plain words.** A GitOps robot keeps the cluster the same as git. If you change the cluster by hand, the robot changes it back. During an emergency that is the last thing you want. The fix is to make the emergency change in git, or to tell the robot to pause.

**Step by step.**

1. A traffic spike overloads a service.
2. On-call scales the deployment by hand.
3. The GitOps controller sees a difference from git.
4. Self-heal sets the replicas back to the git value.
5. The overload continues and confusion grows.
6. Someone commits the new replica count and the fix sticks.

**Key terms.** Self-heal: Automatically reverting the cluster to the state in git. Reconcile loop: The controller's repeating cycle of compare and fix. ignoreDifferences: A setting that tells the controller to ignore some fields.

**What you see.** During an incident, someone scales a deployment from four to twenty pods. A minute later it is back at four. The incident gets worse.

**Why it happens.** GitOps self-heal makes the cluster match git and undoes manual changes. That is good in normal times. In an incident, it fights the humans. Unless the change goes through git, the controller wins.

**How to confirm it.** Controller events reverting replicas or config right after a manual change.

**Going deeper (advanced).** If an HPA owns replicas, remove replicas from the manifest or ignore that field, otherwise GitOps and the HPA fight all the time. Same for fields set by mutating webhooks. Runbooks should name the pause command and who may run it, with an alert if a pause lasts too long.

**Fix now.** Commit the change to git, or pause auto-sync for that app with a note.

**Fix for good.** Make emergency changes through git with a fast merge path. Let an autoscaler own replica counts and ignore that field in GitOps. Document how to pause sync safely and how to resume.

**Trade-offs.** Pausing sync is easy to forget to undo. Alert on apps paused for longer than a set time.

> **Say it in an interview.** Self-heal will undo your incident fix. I make git the fast path for emergencies, let autoscalers own replicas and document how to pause and resume sync.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20argo-self-heal-fight).

---

## Deploys and releases

<a id="no-automated-rollback"></a>
### The canary catches it and then waits for a human

*Delivery metrics.* Failure: The canary is failing but rollback needs a person. Fix: Roll back automatically when analysis fails.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A canary failure at a time when nobody is watching. | Rollback was a manual step, so mitigation depended on a person being available. | Make the safe action automatic and the risky action manual. |

**In plain words.** A canary that finds a problem should pull back right away, like a smoke detector that also opens the windows. If it only beeps and waits, the small group of users on the bad version keep having a bad time until a person wakes up.

**Step by step.**

1. A bad release goes to the canary group.
2. Analysis sees errors rise and marks the canary as failed.
3. The deploy tool pauses and waits for approval.
4. The page goes to an engineer who is asleep.
5. Canary users keep failing for most of an hour.
6. The team enables automatic rollback on failed analysis.

**Key terms.** Automated rollback: Reverting a deploy without a human when health checks fail. Canary analysis: Comparing canary and baseline metrics to pass or fail a release. Roll forward: Fixing a problem by shipping a new version instead of reverting.

**What you see.** The canary has been failing for forty minutes. The alert fired, but the on-call engineer was asleep and the deploy tool waited politely for approval.

**Why it happens.** A canary limits blast radius, but if rollback is manual, the bad version keeps serving its share of users until someone acts. At night or during a busy incident that can be a long time. Detection without action is only half a safety net.

**How to confirm it.** Canary analysis status failed while the canary stays in service. Time from analysis failure to rollback in deploy history.

**Going deeper (advanced).** Rollback is only safe if the previous version is compatible with current data and config. Expand and contract migrations and backward compatible APIs keep rollback available. Store the last known good version explicitly so rollback does not depend on a human picking the right tag. Measure time to rollback as part of time to restore.

**Fix now.** Roll back the canary now.

**Fix for good.** Make rollback automatic when analysis fails. Treat rollback as the default safe action and require a human only to roll forward. Test the rollback path regularly.

**Trade-offs.** Automatic rollback can flap if analysis is noisy. Tune thresholds and require several failing intervals before acting.

> **Say it in an interview.** Detection without action is half a control. When canary analysis fails, the system rolls back on its own and a human decides later whether to try again.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20no-automated-rollback).

<a id="canary-wrong-metric"></a>
### The canary watches CPU while users get errors

*Delivery metrics.* Failure: Canary analysis checks CPU and memory, not request success. Fix: Judge the canary on user-facing success and latency.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A bug that returns errors without using more CPU. | Canary analysis measured resource health instead of user experience. | Measure what users feel. Machines can be healthy while users suffer. |

**In plain words.** A canary test is only useful if you look at the right thing. Checking whether the server is busy tells you little. Checking whether user requests succeed tells you what matters. A server can be calm and still give every user an error.

**Step by step.**

1. The canary analysis is set up to check CPU and memory.
2. A release has a bug that rejects some valid requests quickly.
3. CPU and memory stay normal on the canary.
4. Analysis passes and the rollout continues in steps.
5. Soon the whole fleet returns errors for those requests.
6. Users report it and the team rolls back by hand.
7. Request success rate is added to the analysis.

**Key terms.** SLI: Service level indicator, a measure of what users experience. False negative: A check that passes when something is actually wrong. Rollout step: One increase in the share of traffic on the new version.

**What you see.** The canary passed and the rollout continued to the whole fleet. Checkout requests failed for a share of users the whole time. CPU and memory looked perfect.

**Why it happens.** A canary is only as good as the signal it watches. Many bugs do not change CPU or memory. They return wrong answers or errors quickly. If analysis looks only at resource metrics, the canary passes a broken release and the rollout carries it everywhere.

**How to confirm it.** Compare the analysis metrics with the incident symptoms. If users saw errors that the analysis did not measure, the canary was blind.

**Going deeper (advanced).** Per-endpoint metrics matter because an error on a rare endpoint is invisible in the global average. Weighting by business value helps. Some failures need longer bake times, such as memory leaks or nightly jobs. Combine short automated analysis with longer soak periods for risky changes. Treat each escaped defect as a test of the canary, not only of the code.

**Fix now.** Roll back manually. Add request success rate to the analysis before the next deploy.

**Fix for good.** Base canary analysis on service level indicators: success rate and latency per important endpoint, and business signals like checkouts per minute. Include log error rates. Review the analysis after every escaped bug.

**Trade-offs.** More metrics mean more chances of false failures. Pick a few strong SLIs and require consistent failure over time.

> **Say it in an interview.** A canary that watches the wrong metric gives false confidence. I judge canaries on the SLIs users feel, success rate and latency per endpoint, plus a business signal.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20canary-wrong-metric).

<a id="partial-deploy"></a>
### The deploy missed one server and old code woke up

*Delivery metrics.* Failure: One server still runs the old binary when the new flag turns on. Fix: Verify every host runs the same version before enabling.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A deploy step silently fails on one host. | No post-deploy version check and a flag reused for a new meaning while old code still listened. | Check that the deploy actually happened everywhere before you rely on it. |

**In plain words.** When you update many servers, it is easy to miss one. Usually that is a small problem. But if the new version uses an old switch for a new purpose, the forgotten server still thinks the switch means the old thing, and does the old thing. One server can then do a lot of damage.

**Step by step.**

1. A team prepares a release that reuses an old configuration flag.
2. A technician deploys the new code to the servers.
3. One server is missed and keeps the old code.
4. The flag is switched on for the new feature.
5. The old code on the missed server runs a retired behaviour.
6. That server causes damage until someone finds it.
7. The team adds fleet-wide version checks and removes dead code.

**Key terms.** Partial deploy: A deploy that reached only some of the servers. Immutable infrastructure: Replacing servers with new ones instead of changing them in place. Dead code: Code that should no longer run but is still in the program.

**What you see.** A new feature is enabled and most servers behave correctly. One server behaves in a completely unexpected way and causes a large share of the damage.

**Why it happens.** Manual or script-based deploys can silently skip a host. If the new release reuses a flag or message that used to mean something else, the old code on the skipped host reacts to it in the old way. The fleet now runs two versions with different meanings for the same signal.

**How to confirm it.** Version reported by each host does not match. Errors concentrated on one host. Deploy logs with a failed or missing step.

**Going deeper (advanced).** This is the pattern behind the Knight Capital loss in 2012, as described in the SEC order on that case. Version skew is normal during any rolling deploy, so new and old versions must be compatible in both directions while both run. Feature activation should be a separate step from code rollout, gated on a fleet-wide version check.

**Fix now.** Turn the feature off. Take the odd host out of service. Then deploy it properly.

**Fix for good.** Verify every host after deploy and refuse to enable features until versions match. Use immutable infrastructure so hosts are replaced, not updated. Never reuse flags or message types for new meanings. Remove dead code.

**Trade-offs.** Verification adds a step and can block a rollout because of one broken host. That is the desired behaviour.

> **Say it in an interview.** Mixed versions plus a reused flag is a classic disaster. I verify versions across the fleet before enabling anything, replace hosts instead of patching them and never reuse a flag for a new meaning.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20partial-deploy).

<a id="flag-without-kill-switch"></a>
### The new feature has a flag but no way to turn it off fast

*Delivery metrics.* Failure: A feature is on for everyone and the only way back is a redeploy. Fix: Wrap risky paths in a runtime kill switch.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new feature that misbehaves under real traffic. | The flag was evaluated at startup, so it could not act as an emergency brake. | Every risky launch needs an off switch that works in seconds. |

**In plain words.** A feature flag is a switch in your code. A kill switch is a flag you can flip while the app is running, so a bad feature turns off right away. If the switch only works after a restart, it is too slow to stop an emergency.

**Step by step.**

1. A team launches a new feature behind a flag.
2. The flag is read from a file when the app starts.
3. The feature is turned on for everyone.
4. It overloads a backend and errors climb.
5. Turning the flag off needs a new deploy of every pod.
6. Impact lasts as long as the redeploy takes.
7. The team moves to runtime flag evaluation with a tested off path.

**Key terms.** Feature flag: A switch that controls whether code runs. Kill switch: A flag designed to disable a feature instantly in an emergency. Safe default: The behaviour used when the flag service cannot be reached.

**What you see.** A new recommendation feature overloads a backend. The team knows exactly what to disable, but the flag is read at startup, so turning it off needs a full redeploy.

**Why it happens.** Flags read once at start, or baked into config files, cannot act as an emergency brake. When the new path misbehaves, every minute spent redeploying is a minute of impact. A kill switch only works if it changes behaviour at runtime, everywhere, in seconds.

**How to confirm it.** Look at how flags are evaluated. If changes need a restart or deploy, they are not kill switches. Time a flag change from click to effect.

**Going deeper (advanced).** Flag SDKs cache rules locally and stream updates, so evaluation is fast and survives a flag service outage. The default value in code must be the safe one, usually the old behaviour. A flag SDK that has never been initialised in production is itself a risky new path, so turn on the SDK separately and watch it before relying on it. Flag debt is real, so give every flag an owner and a removal date.

**Fix now.** Redeploy with the feature disabled, or block the endpoint at the edge.

**Fix for good.** Evaluate flags at runtime from a flag service with streaming updates and a safe default if the service is down. Wrap every risky new path in a kill switch. Test turning it off before launch.

**Trade-offs.** Runtime flags add a dependency and code paths. Clean up flags after launch so they do not pile up as debt.

> **Say it in an interview.** A flag that needs a redeploy is not a kill switch. I evaluate flags at runtime with safe defaults, wrap risky paths and rehearse turning them off before launch.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20flag-without-kill-switch).

<a id="hotfix-bypasses-pipeline"></a>
### The hotfix skipped the pipeline and broke something else

*Delivery metrics.* Failure: An urgent fix is copied to prod by hand with no tests. Fix: A fast lane that runs critical tests in minutes.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An incident with pressure to fix fast. | The only safe path was slow, so the unsafe path won under pressure. | Make the safe way the fastest way, especially in emergencies. |

**In plain words.** In an emergency it is tempting to skip checks and fix things directly. But checks exist because rushed fixes are often wrong. A good team has a quick emergency route that still runs the most important checks, so nobody has to choose between fast and safe.

**Step by step.**

1. Prod is failing and a fix is ready.
2. The full pipeline takes forty minutes.
3. An engineer copies the fix to prod servers by hand.
4. The fix has a typo in an unrelated code path.
5. A second feature breaks and a second incident starts.
6. The team builds a hotfix fast lane with critical tests.

**Key terms.** Hotfix: An urgent fix shipped outside the normal release cycle. Fast lane: A short, still-gated pipeline for urgent changes. Break glass: An audited emergency path that bypasses normal controls.

**What you see.** During an incident, someone pushed a fix straight to prod to save time. The original bug is gone, but a new one appeared in another feature.

**Why it happens.** Under pressure, the normal pipeline feels too slow, so people skip it. The skipped steps were there for a reason. A fix made in a hurry, without tests or review, has a higher chance of being wrong. Now there are two incidents.

**How to confirm it.** Production changes with no matching pipeline run. Artifacts in prod with no build record. A new failure right after a manual change.

**Going deeper (advanced).** A fast lane is a different selection of the same pipeline steps: build, critical tests, a short canary and an automatic rollback. It keeps provenance and audit trails, which a manual copy loses. Track how often break-glass is used, since frequent use means the normal path is too slow.

**Fix now.** Roll the manual change back through the pipeline or ship a proper fix through it.

**Fix for good.** Build a fast lane for hotfixes that runs the critical tests and a canary in minutes. Make the fast lane faster than the manual path, so nobody needs to bypass. Block direct prod changes and keep an audited break-glass path.

**Trade-offs.** A fast lane runs fewer tests, so it carries more risk than the full pipeline. It still carries far less risk than no pipeline.

> **Say it in an interview.** If the pipeline is too slow for an emergency, people will bypass it. I build a fast lane that keeps the critical checks and is faster than doing it by hand.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20hotfix-bypasses-pipeline).

<a id="big-batch-release"></a>
### A quarterly release ships three months of changes at once

*Delivery metrics.* Failure: Hundreds of changes ship together in one release. Fix: Small batches shipped continuously.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A scheduled release of many weeks of work. | Infrequent releases caused by fear, which makes each release bigger and riskier. | If it hurts, do it more often, in smaller pieces. |

**In plain words.** If you ship one change and something breaks, you know what to blame. If you ship three hundred changes together and something breaks, you have three hundred suspects. Small, frequent releases are less scary than big, rare ones.

**Step by step.**

1. The team releases once a quarter.
2. Hundreds of commits pile up between releases.
3. Release day ships them all together.
4. Several things break in ways that interact.
5. Nobody can quickly tell which change is to blame.
6. Rollback removes every new feature and angers stakeholders.
7. The team moves toward weekly, then daily releases.

**Key terms.** Batch size: How many changes ship together. Deploy versus release: Deploy puts code in prod, release turns it on for users. Bisect: Search for a bad change by testing halves of a range.

**What you see.** Release day is a war room. Something always breaks and nobody can tell which of the hundreds of changes caused it. Rolling back undoes every feature at once.

**Why it happens.** Risk grows with batch size. More changes mean more interactions, and when something fails, the search space is huge. Rollback is all or nothing. Teams then fear releases, so they release less often, which makes the next batch bigger.

**How to confirm it.** Count changes per release and incidents per release. A high change failure rate with infrequent deploys is the pattern.

**Going deeper (advanced).** DORA metrics show that elite performers deploy often with low change failure rates, which contradicts the intuition that speed costs stability. The link is batch size. Smaller batches also make code review effective and shorten feedback loops. Release trains are a middle ground for teams that need a schedule, as long as the train leaves often.

**Fix now.** Bisect the release with feature flags or partial reverts to find the culprit.

**Fix for good.** Ship small changes continuously. Each deploy has a few changes, so failures have one or two suspects and rollback is cheap. Use flags to separate deploy from release.

**Trade-offs.** Continuous delivery needs automated tests and deploys you trust. Building that takes investment, but it removes the release day crunch.

> **Say it in an interview.** Big batches make every failure a mystery and every rollback a loss. I ship small batches often and separate deploy from release with flags.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20big-batch-release).

<a id="progressive-delivery"></a>
### Progressive delivery: rings, percentages and automatic gates

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A desire to ship faster without breaking things. | A binary deploy model with no intermediate stages. | Expose a little, watch, then expose more. |

**In plain words.** Progressive delivery means giving a new version to more people step by step. First the team itself, then a few customers, then a region, then everyone. At each step a machine checks that things look good before taking the next step.

**Step by step.**

1. A change is deployed to internal users first.
2. Automated checks look at errors and latency.
3. The change goes to 5 percent of traffic.
4. After a bake time with good metrics, it goes to one region.
5. Then it goes to all regions.
6. If any check fails, it rolls back automatically.

**Key terms.** Ring: A group of users or servers that gets a change at the same stage. Bake time: Time spent watching a stage before moving on. Traffic shifting: Moving a share of requests from one version to another.

**What you see.** A team wants to ship daily but is afraid of breaking big customers. Every release is either all users or none.

**Why it happens.** Without steps between zero and everyone, every deploy carries the full blast radius. Progressive delivery adds stages: internal users, a small share of traffic, a region, then everyone, with automated checks between each stage. Each stage exposes a bit more and gives the system a chance to say stop.

**How to confirm it.** Look at the deploy strategy. If there is no stage smaller than the full fleet, you do not have progressive delivery.

**Going deeper (advanced).** Combine code rollout and feature rollout. Code goes out with flags off through rings, then features are turned on through their own percentages. Cells, where each cell is an isolated copy of the stack serving a subset of customers, make rings natural and limit blast radius by design. Global config and control planes need the same treatment, because they bypass code rings.

**Fix now.** Add one canary stage with a manual check while you automate.

**Fix for good.** Define rings: internal, small percentage, one region or cell, everyone. Gate each ring on automated SLI checks and bake time. Use flags for feature exposure and traffic shifting for code rollout.

**Trade-offs.** Each ring adds time. Tune bake time per risk level. Low-risk changes can move fast, risky ones wait longer.

> **Say it in an interview.** Progressive delivery turns every deploy into a series of small bets. I use rings with automated gates and bake time sized to the risk of the change.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20progressive-delivery).

<a id="schema-drift-envs"></a>
### Staging and prod schemas have drifted apart

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manual hotfix in the prod database. | Schema changes could bypass the migration system. | If a change does not go through the pipeline, the pipeline cannot be trusted. |

**In plain words.** Ideally staging and production databases have the same structure. If someone changes production by hand, the two drift apart. Then a change tested in staging may fail in production because production is not what you think.

**Step by step.**

1. During an incident, someone adds an index in prod by hand.
2. The change is never written as a migration.
3. Months later a migration adds the same index.
4. It runs fine in staging, where the index does not exist.
5. In prod it fails because the index already exists.
6. The team adds schema diffing and blocks manual DDL.

**Key terms.** Schema: The structure of a database: tables, columns and indexes. Migration: A versioned script that changes the schema. Schema diff: A comparison of two schemas that lists differences.

**What you see.** A migration runs fine in staging and fails in prod with 'column already exists'. Someone added it by hand in prod months ago.

**Why it happens.** When people fix things directly in a database, environments drift. Migrations assume a starting state that is no longer true. Tests in staging then prove little about prod.

**How to confirm it.** Diff the schemas of each environment with a tool. Compare migration history tables. Look for objects that no migration created.

**Going deeper (advanced).** Declarative schema tools compute the migration from a desired schema, which handles drift better than ordered scripts but needs careful review of destructive diffs. Migration history tables only record what the tool did, not manual changes, so diff the live schema, not the history.

**Fix now.** Write a migration that is safe for both states, for example with if-not-exists checks, and reconcile the difference.

**Fix for good.** Apply all schema changes through migrations. Block manual DDL in prod except through break-glass. Run a scheduled schema diff and alert on drift.

**Trade-offs.** Strict migration discipline slows emergency fixes. Allow break-glass, but require a follow-up migration that records the change.

> **Say it in an interview.** Schema drift makes staging a lie. I apply every change through migrations, block manual DDL and diff schemas on a schedule.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20schema-drift-envs).

<a id="migration-coupled-to-deploy"></a>
### Every deploy runs migrations at startup

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rollout of many replicas with a new migration. | Schema changes were coupled to app startup. | One change, one place to run it. |

**In plain words.** Some apps change the database structure every time they start. That is fine with one copy. With ten copies starting together, all ten try to make the same change at once. They get in each other's way and the release gets stuck.

**Step by step.**

1. The app runs pending migrations on startup.
2. A deploy starts ten new pods together.
3. All ten try to apply the same migration.
4. Some wait on locks and some fail.
5. Readiness probes fail and the rollout stalls.
6. The team moves migrations into a separate pre-deploy job.

**Key terms.** Startup path: The code that runs when an app starts. Race condition: A bug where the result depends on which of several actions happens first. Pre-deploy job: A task that runs once before the main rollout.

**What you see.** Ten new pods start at once and all try to run the same migration. Some fail, some deadlock, and the deploy stalls.

**Why it happens.** Running migrations in the app's startup path means every replica tries to change the schema. Without a lock, they race. With a lock, startup waits. A slow migration then blocks every pod from becoming ready, and a failed one blocks the deploy.

**How to confirm it.** Migration logs from many pods at the same time. Readiness failures during migrations. Lock waits on the migration history table.

**Going deeper (advanced).** Kubernetes jobs or Helm hooks can run migrations once per release. Argo CD sync waves and Flux dependencies can order the job before the deployment. The app should check that the schema is at least the version it needs and refuse to start otherwise, which turns a confusing runtime error into a clear startup one.

**Fix now.** Scale to one pod, let the migration finish, then scale up.

**Fix for good.** Run migrations as a separate pipeline step or a one-off job before the app rollout. Make migrations backward compatible so app and schema can change in either order.

**Trade-offs.** A separate step adds pipeline complexity. It makes failures clearer and keeps startup fast.

> **Say it in an interview.** Migrations are a deploy step, not a startup task. I run them once, before the rollout, and keep them compatible with the running version.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20migration-coupled-to-deploy).

---

## Process and culture

<a id="deploy-without-markers"></a>
### Nobody can tell which deploy broke prod

*Delivery metrics.* Failure: Errors rise and there is no record of what changed. Fix: Deploy markers on dashboards and a change log tied to alerts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A bad change among many changes in one afternoon. | Changes were scattered across tools with no shared timeline. | The fastest diagnosis is a list of what changed right before it broke. |

**In plain words.** When something breaks, the first question is 'what changed?'. If deploys and setting changes appear as lines on your graphs, you can see right away that errors started just after a certain change. Without those lines, you are guessing.

**Step by step.**

1. Several teams deploy during the afternoon.
2. A config change and a flag flip happen too.
3. Errors rise at a specific minute.
4. On-call has no single view of changes.
5. People ask around in chat for twenty minutes.
6. The culprit is found and rolled back.
7. Change events are added to every dashboard.

**Key terms.** Deploy marker: A line on a graph showing when a deploy happened. Change event: A record of any change to production. Version tag: A label on metrics and logs showing which version produced them.

**What you see.** Errors rise at 14:05. Three teams deployed that afternoon, a config changed and a flag flipped. Nobody can see which happened at 14:04.

**Why it happens.** Most incidents follow a change. If changes are not recorded in one place and shown on the dashboards, the first and most useful question, 'what changed', takes a long time to answer. Time to restore grows while people guess.

**How to confirm it.** Ask how long it takes to list every change in the last hour across code, config, flags and infrastructure. If it is more than a minute, this is a gap.

**Going deeper (advanced).** Tag metrics with version so a canary comparison and a post-deploy regression are a group-by away. Correlate change events with alert start times automatically and show the top suspects in the alert itself. Include changes made by automation, such as autoscalers and controllers, as well as people.

**Fix now.** Ask in chat who changed what and roll back the most likely change.

**Fix for good.** Send an event for every deploy, config change, flag change and infrastructure apply to your observability tool. Show them as markers on dashboards. Add the version to every metric and log so errors can be grouped by version.

**Trade-offs.** Change events from many tools need some plumbing and a common format. It pays back on the first incident.

> **Say it in an interview.** Most incidents follow a change, so 'what changed' must be one query. I send every deploy, config, flag and infra change as an event and tag telemetry with the version.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20deploy-without-markers).

<a id="dora-metrics"></a>
### Measuring delivery with DORA metrics

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A request to show that delivery is improving. | Deploy and incident data were not connected, so delivery performance was invisible. | Measure speed and stability together, or you will trade one for the other without noticing. |

**In plain words.** DORA metrics are four numbers that describe how well a team delivers software. How often you deploy, how long a change takes to reach users, how often a deploy causes a problem and how quickly you recover. Together they show whether you are both fast and safe.

**Step by step.**

1. Leadership asks how delivery is going.
2. Teams have no shared data to answer.
3. The platform team starts recording deploy events.
4. They link incidents to the deploys that caused them.
5. They compute the four metrics per team.
6. Bottlenecks like slow reviews become visible and fixable.

**Key terms.** Deployment frequency: How often code is deployed to production. Lead time for changes: Time from commit to running in production. Change failure rate: Share of deploys that cause a failure needing remediation.

**What you see.** Leadership asks whether delivery is getting better. Teams answer with feelings and story points.

**Why it happens.** Without shared metrics, delivery improvement is a matter of opinion. The DORA metrics are deployment frequency, lead time for changes, change failure rate and time to restore. They balance speed and stability so you cannot game one without hurting another.

**How to confirm it.** Try to compute the four metrics for a team for last month. If you cannot, the data is missing.

**Going deeper (advanced).** The DORA research, now published yearly in the State of DevOps report, found that the best performers do well on all four at once. Newer reports also discuss reliability and rework rate. Define each metric precisely, for example whether lead time starts at first commit or at merge. This lab shows the four metrics live so you can see how each failure moves them.

**Fix now.** Start with deployment frequency and change failure rate from deploy logs and incident records.

**Fix for good.** Collect deploy events, commit times and incident links automatically. Report the four metrics per team over time. Use them to find bottlenecks, not to rank people.

**Trade-offs.** Metrics used as targets get gamed. Use them for learning and trends, together with what teams tell you.

> **Say it in an interview.** I use the four DORA metrics as a balanced view of speed and stability, collected automatically, and I use them to find bottlenecks rather than to rank teams.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20dora-metrics).

<a id="release-health-checks"></a>
### The deploy is green but the release is broken

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release that starts but does not work. | The pipeline's definition of success did not include user-facing behaviour. | Define done as 'users can do the thing', not 'the job finished'. |

**In plain words.** A pipeline turning green means all its steps ran. It does not mean the app works for users. A quick automatic test after each deploy, like logging in and buying something, checks what really matters.

**Step by step.**

1. A release changes the login flow.
2. All pipeline steps succeed and pods are healthy.
3. The login page fails for every user.
4. Support tickets arrive before any alert.
5. The team rolls back the release.
6. Synthetic login checks are added as a deploy gate.

**Key terms.** Smoke test: A quick check that the most basic functions work. Synthetic transaction: A scripted user flow run against production. Bake window: Time spent watching a release before declaring it done.

**What you see.** The pipeline shows every step green. Pods are running. Users cannot log in.

**Why it happens.** Pipelines usually check that the deploy ran, not that the service works. A pod that starts and passes a shallow probe can still fail every real request. Without a post-deploy check of user-facing behaviour, the pipeline declares success while users fail.

**How to confirm it.** Compare pipeline success with error rate and synthetic checks after deploys. Green pipelines followed by incidents are the pattern.

**Going deeper (advanced).** Post-deploy checks belong in the same tool that does rollback, so failure leads to action automatically. Run synthetic checks from outside your network to catch DNS, CDN and certificate problems. Tag synthetic traffic so it does not pollute business metrics.

**Fix now.** Roll back and add a smoke test for the broken path.

**Fix for good.** Add post-deploy verification: synthetic transactions for key user flows and SLI checks over a bake window. Fail and roll back the deploy if they fail.

**Trade-offs.** Synthetic checks need upkeep and test accounts. Keep them few and focused on the most important flows.

> **Say it in an interview.** A green pipeline means the deploy ran, not that it works. I verify releases with synthetic checks of key flows and SLI checks before calling them done.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20release-health-checks).

<a id="pipeline-observability"></a>
### Nobody monitors the pipeline itself

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Slow decay in pipeline speed and reliability. | CI had no metrics, no baselines and no owner watching it. | What engineers use every day deserves the same monitoring as what customers use. |

**In plain words.** We watch production closely but often ignore the pipeline that delivers to it. If the pipeline gets slower bit by bit, nobody notices until it is painful. Measuring how long builds take and how often they fail shows problems early.

**Step by step.**

1. A pipeline takes ten minutes.
2. Over months new steps are added.
3. It slowly grows to forty minutes.
4. Failure rate creeps up from flaky steps.
5. Engineers complain but there is no data.
6. The platform team adds pipeline metrics and SLOs.

**Key terms.** Pipeline SLO: A target for pipeline speed or reliability. Failure reason: A category for why a pipeline run failed. Baseline: A normal value to compare changes against.

**What you see.** The pipeline has been getting slower for months. Failure rate crept up. Nobody noticed until engineers complained.

**Why it happens.** Teams monitor production carefully and treat CI as a black box. Pipeline duration, queue time and failure reasons are rarely tracked. Slow decay goes unseen because there is no baseline.

**How to confirm it.** Ask for pipeline duration and success rate trends for the last six months. If there is no chart, this is the gap.

**Going deeper (advanced).** OpenTelemetry can trace CI pipelines, giving a span per step, which makes slow steps obvious. Classify failures into infra, flaky test, real test failure and config so you know who should fix them. Developer experience surveys complement the numbers.

**Fix now.** Export pipeline run data and chart duration, queue time and failures by reason.

**Fix for good.** Treat the delivery platform as a production service with SLOs for queue time, duration and availability. Alert on regressions. Review the top failure reasons regularly.

**Trade-offs.** Instrumenting CI takes effort. The delivery platform is used by every engineer every day, so its health pays back widely.

> **Say it in an interview.** The pipeline is a production system for engineers. I give it SLOs for queue time, duration and availability, and I track failure reasons.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pipeline-observability).

<a id="cab-vs-guardrails"></a>
### A weekly change board approves every deploy

*Delivery metrics.* Failure: Every change waits for a weekly change advisory board. Fix: Automated guardrails approve standard changes.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every change needs a slot at the weekly board. | Safety was delegated to a distant meeting instead of being built into the pipeline. | Build safety into the path, not into a meeting next to the path. |

**In plain words.** A change advisory board is a group that meets to approve changes. It sounds safe. But if it meets once a week, every change waits up to a week. The people in the room often cannot judge the details. Automatic checks in the pipeline can do most of that job, faster and more consistently.

**Step by step.**

1. A company requires board approval for every production change.
2. The board meets every Tuesday.
3. A bug fix written on Wednesday waits six days.
4. Teams batch many changes into each request.
5. The board approves almost everything without deep review.
6. Big batches fail more often.
7. The company moves standard changes to automated guardrails.

**Key terms.** CAB: Change advisory board, a group that approves changes. Standard change: A pre-approved, low-risk, repeatable change type. Guardrail: An automated check that keeps changes safe.

**What you see.** A one-line fix waits five days for the change advisory board. The board approves everything anyway. Changes pile up, so each release is bigger.

**Why it happens.** A board that meets weekly turns every change into a weekly batch. Reviewers far from the code cannot judge most changes, so approval becomes a formality. Research on delivery performance has found that external approval boards are not associated with lower change failure rates, while they clearly slow delivery.

**How to confirm it.** Measure time waiting for approval and the board's rejection rate. A low rejection rate with long waits means the board adds delay without much safety.

**Going deeper (advanced).** The book Accelerate and the DORA research reported that heavyweight external change approval was negatively correlated with delivery performance and not correlated with lower change failure rates. Lightweight peer review plus automation did better. ITIL 4 itself moved toward change enablement with delegated authority. Audit needs are met by recording who approved what in the tooling, which is stronger evidence than a meeting.

**Fix now.** Pre-approve standard, low-risk change types so they skip the board.

**Fix for good.** Replace manual approval with automated guardrails: peer review, tests, policy as code, progressive delivery and automatic rollback. Keep human review for truly high-risk changes, done by people close to the system.

**Trade-offs.** Regulators and auditors may expect approvals. Automated controls with an audit trail usually satisfy them better than meeting minutes.

> **Say it in an interview.** Weekly approval boards slow delivery and do not reduce failures much. I replace them with peer review and automated guardrails with an audit trail, and keep human review for the rare high-risk change.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20cab-vs-guardrails).

<a id="platform-as-product"></a>
### The platform team builds tools nobody uses

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A platform launch without user involvement. | The platform team measured output, not adoption or developer outcomes. | If nobody uses it, it does not exist. |

**In plain words.** A platform team builds shared tools for other engineers. If they build without asking what engineers need, they may build something nobody wants. Treating other engineers as customers, asking them, and measuring if they use the tool keeps the work useful.

**Step by step.**

1. A platform team designs a new deploy tool alone.
2. They announce it and ask teams to migrate.
3. Teams find it does not fit their workflow.
4. Most keep their old scripts.
5. The platform team interviews users and changes the design.
6. Adoption grows once the tool solves real problems.

**Key terms.** Platform team: A team that builds shared tools and infrastructure for other teams. Adoption: How many intended users actually use a product. Developer experience: How easy and pleasant it is for engineers to do their work.

**What you see.** The platform team ships a new deploy system. Six months later most teams still use their own scripts.

**Why it happens.** A platform built without talking to its users solves the platform team's problems, not the developers'. Mandates without value lead to workarounds. Adoption is the real measure of a platform.

**How to confirm it.** Measure adoption per team and time to first deploy on the platform. Ask developers what blocks them.

**Going deeper (advanced).** Team Topologies describes platform teams as providing a self-service X-as-a-service to stream-aligned teams, reducing their cognitive load. Useful platform metrics include time to first deploy for a new service, share of services on the golden path and developer satisfaction. Keep thin, well-documented interfaces so teams can extend the platform without forking it.

**Fix now.** Interview three teams and fix their top blocker.

**Fix for good.** Run the platform as a product: user research, a roadmap, docs, support and adoption metrics. Make the platform the easiest path, not the mandated one.

**Trade-offs.** Product thinking takes time away from building. Building the wrong thing takes more.

> **Say it in an interview.** A platform is a product with internal customers. I measure adoption and developer time saved, talk to users and make the golden path the easiest one.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20platform-as-product).

<a id="golden-paths"></a>
### Every team builds its own pipeline from scratch

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new service needs to go to production. | No shared, supported starting point for new services. | Make the safe, standard way the fastest way to start. |

**In plain words.** A golden path is a ready-made road for a common task. Instead of every team figuring out how to build, test, deploy and monitor a new service, they start from a template that already does it well. They can leave the road if they really need to.

**Step by step.**

1. A team needs a new service.
2. They copy bits from three other services.
3. Setup takes weeks and some controls are missed.
4. The platform team creates a service template.
5. New services reach production in a day.
6. Updates to the template reach every service that uses it.

**Key terms.** Golden path: A supported, recommended way to do a common task. Template repository: A starter project with standard setup. Escape hatch: A way to go beyond the standard when needed.

**What you see.** Starting a new service takes three weeks of pipeline, monitoring and security setup. Each team does it differently.

**Why it happens.** Without a paved road, every team solves the same problems again, with uneven quality. Security and reliability controls are missing in some services because nobody had time.

**How to confirm it.** Time to first production deploy for a new service. Variance in controls across services.

**Going deeper (advanced).** Developer portals such as Backstage often host golden path templates and a service catalog. The hard part is not creating the template, it is keeping existing services in sync with it. Tools that apply template updates as pull requests, or shared reusable workflows referenced by version, solve that.

**Fix now.** Write a template repository from the best existing service.

**Fix for good.** Offer golden paths: templates for common service types with CI, deploy, monitoring and security built in. Keep them optional but much easier than the alternative. Update them centrally.

**Trade-offs.** Golden paths fit common cases. Leave an escape hatch for teams with real needs, and learn from why they used it.

> **Say it in an interview.** A golden path makes the right way the easy way. I provide templates with delivery, observability and security built in, keep an escape hatch and improve the path from feedback.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20golden-paths).

<a id="ticket-ops"></a>
### Every infrastructure request is a ticket and a wait

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A routine request filed as a ticket. | Infrastructure changes required a specific team's manual work. | Automate the request you see most, then the next one. |

**In plain words.** Ticket ops means that to get anything, you write a ticket and wait for another team. Most of the wait is just the ticket sitting in a queue. If the request is common and simple, letting people do it themselves with safe tools removes the wait.

**Step by step.**

1. Developers file tickets for every new database or queue.
2. The infrastructure team handles them by hand.
3. Tickets wait days for someone to pick them up.
4. The infrastructure team spends all its time on tickets.
5. They automate the top three request types.
6. Wait time drops and the team has time for real projects.

**Key terms.** Ticket ops: Getting work done only through tickets to another team. Self-service: Users doing a task themselves with provided tools. Toil: Manual, repetitive work that automation could do.

**What you see.** A developer needs a new queue. They file a ticket. It takes four days. Most of that time the ticket waits for someone to read it.

**Why it happens.** When infrastructure is only changeable by one team through tickets, that team becomes a queue. Most tickets are routine and could be automated. The wait time dominates lead time for anything that needs infrastructure.

**How to confirm it.** Count tickets by type and measure wait versus work time. A few types making up most tickets is the signal to automate.

**Going deeper (advanced).** Measure flow efficiency, the share of lead time when work is actively done. Ticket queues often show under 10 percent. Self-service through pull requests to an infrastructure repository keeps review and audit while removing the queue. Cost and quota guardrails prevent runaway self-service.

**Fix now.** Automate the single most common ticket type.

**Fix for good.** Offer self-service through code, templates or a portal with guardrails built in. The platform team builds and owns the automation instead of doing the work by hand.

**Trade-offs.** Self-service needs good guardrails or it creates sprawl and risk. Policy as code and cost limits make it safe.

> **Say it in an interview.** Ticket ops turns a team into a queue. I automate the common requests as self-service with guardrails and let the platform team own the automation instead of the tickets.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ticket-ops).

<a id="pipeline-on-call"></a>
### Nobody is on call for the pipeline

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A CI outage during working hours. | No real-time ownership of the delivery platform. | Shared tools need named owners at all times they are used. |

**In plain words.** If the build system breaks and nobody is watching it, everyone waits until someone notices. Having a person on duty for the pipeline, with alerts, means problems are fixed quickly before they waste everyone's morning.

**Step by step.**

1. The build system has an outage early in the day.
2. There are no alerts for it.
3. Engineers report it in a chat channel.
4. The platform team is in a planning meeting.
5. Two hours pass before anyone acts.
6. The company adds a pipeline on-call rotation.

**Key terms.** Internal platform: Tools and services built for a company's own engineers. Status page: A page that shows the health of a service. Business-hours on-call: On-call that covers working hours only.

**What you see.** CI breaks at 9 AM. Engineers post in a channel. By 11 AM someone from the platform team notices. Two hours of work across the company is lost.

**Why it happens.** The delivery platform is used by everyone and owned by nobody in real time. Without on-call and alerts, outages are reported by frustrated users, not by monitoring.

**How to confirm it.** Time from a CI outage to the first response. How CI outages are first noticed.

**Going deeper (advanced).** Multiply engineers blocked by hours lost to see the cost of a CI outage, which often exceeds a customer-facing incident in pure time. Pipeline SLOs for availability and queue time make alerting objective. Clear escalation to the CI vendor for hosted parts helps when the outage is not yours to fix.

**Fix now.** Name an owner for today and pin a status message in the channel.

**Fix for good.** Put the delivery platform on a business-hours on-call rotation at least. Alert on pipeline SLOs. Publish a status page for CI.

**Trade-offs.** On-call for internal tools is another load on the platform team. It is cheap compared with idle engineers across the company.

> **Say it in an interview.** The pipeline is production for engineers. I give it an on-call rotation, SLO alerts and a status page.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20pipeline-on-call).

<a id="delivery-toil"></a>
### Release managers spend days on manual release steps

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every release, every week, done by hand. | Release work grew by adding manual checks instead of automation. | If you do it every release, the pipeline should do it. |

**In plain words.** Toil is boring, repeated work that a computer could do. Release toil is following a long checklist by hand every release. It is slow, and people make mistakes when bored. Automating the checklist makes releases faster and safer.

**Step by step.**

1. Releases follow a long manual checklist.
2. Each incident adds another step.
3. Releases take a full day of one person's time.
4. A step is missed and a release breaks.
5. The team writes the checklist as pipeline steps.
6. Releases now take minutes and follow the same steps every time.

**Key terms.** Toil: Manual, repetitive, automatable work that scales with load. Bus factor: How many people could leave before a process stops working. Release automation: Pipeline steps that do release tasks without humans.

**What you see.** Each release needs a person to update a spreadsheet, tag repositories, edit config in three places and post updates. It takes a day and errors are common.

**Why it happens.** Manual release steps are slow, error-prone and depend on a few people. They grow over time as each incident adds another check to the list. The work is toil, repetitive and automatable.

**How to confirm it.** Time spent per release on manual steps. Mistakes traced to manual steps. The bus factor of the release process.

**Going deeper (advanced).** Google's SRE book defines toil and recommends keeping it below half of an engineer's time. Semantic release tools can generate versions and changelogs from commit messages. Checklists are a good first step because they reveal what to automate, but they should be a stepping stone.

**Fix now.** Write down every step and automate the one that causes most mistakes.

**Fix for good.** Automate the whole release: tagging, changelogs, config and notifications in the pipeline. Set a toil budget and track hours spent.

**Trade-offs.** Automation takes time to build and needs maintenance. Manual toil costs that time again every release.

> **Say it in an interview.** Manual release steps are toil with error risk. I list them, automate the riskiest first and track toil hours as a metric.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20delivery-toil).

---

## AI-assisted delivery

<a id="ai-code-passes-review"></a>
### AI-generated code looks right and passes a quick review

*Delivery metrics.* Failure: A large generated change merges after a skim review. Fix: Same tests, review depth and canary for generated code.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A large AI-written change reviewed quickly. | Review and testing did not scale with the volume and fluency of generated code. | Code you did not write still needs to be code you understand. |

**In plain words.** AI tools can write a lot of code fast, and it often looks neat. That can make reviewers relax. But neat is not the same as correct. The same checks, tests and careful rollout that protect human code must protect AI code too.

**Step by step.**

1. An engineer asks an assistant to write a feature.
2. It produces a large, tidy change with tests.
3. The reviewer skims and approves.
4. The tests check the code's own logic, not the real rules.
5. In prod, a case the tests missed fails.
6. The team requires smaller changes and requirement-based tests.

**Key terms.** Generated code: Code written by an AI tool. Requirement-based test: A test derived from what the feature must do, not from the code. Review depth: How carefully a change is actually examined.

**What you see.** A big pull request written mostly by an AI assistant merges quickly. It reads well and tests pass. In prod an edge case fails that the tests never covered.

**Why it happens.** Generated code is fluent, so it looks trustworthy. Large generated diffs are hard to review, and reviewers skim. The tests may also be generated and check the code's own assumptions rather than the real requirement.

**How to confirm it.** Pull request size and review time. Tests that only assert what the code does, not what users need. Incidents in generated code paths.

**Going deeper (advanced).** Mutation testing checks whether tests catch injected bugs, which reveals weak generated tests. Static analysis and type checks catch some classes of generated mistakes cheaply. Track change failure rate for changes with heavy AI assistance separately for a while to learn where extra care is needed.

**Fix now.** Roll back and add tests for the missed case.

**Fix for good.** Hold generated code to the same gates as any code: small pull requests, real review, tests written from requirements and canary rollout. Ask authors to explain the change in their own words.

**Trade-offs.** Slower review reduces the speed gain from AI tools. Keeping changes small gives back most of that speed.

> **Say it in an interview.** AI makes writing code cheap but review and verification are still expensive. I keep generated changes small, test against requirements and ship through the same canary as any change.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ai-code-passes-review).

<a id="agent-broad-permissions"></a>
### A coding agent has admin rights to production

*Delivery metrics.* Failure: An agent with admin credentials runs a destructive command. Fix: Least-privilege, short-lived credentials for agents.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An ambiguous instruction to an agent. | The agent inherited a human's broad production credentials. | Give automation the smallest key that does the job. |

**In plain words.** A coding agent is an AI that can run commands for you. If it uses your keys, it can do anything you can do, including deleting important things by mistake. Giving it its own limited keys means a mistake stays small.

**Step by step.**

1. An engineer starts an agent in a shell with admin credentials.
2. They ask it to clean up old test resources.
3. The agent matches resources by a loose name pattern.
4. Some production resources match the pattern.
5. The agent deletes them.
6. The team gives agents separate, limited identities.

**Key terms.** Agent: An AI system that runs commands or edits files instead of only answering. Sandbox: An isolated environment with limited access. Human in the loop: Requiring a person to approve certain actions.

**What you see.** An AI agent asked to clean up test resources deletes production resources instead. It had the same admin credentials as the engineer who started it.

**Why it happens.** Agents act on instructions and context they may misread. If they run with broad, long-lived credentials, any misunderstanding can become a destructive action. The agent does not feel the risk the way a careful human does.

**How to confirm it.** Audit logs showing actions by agent sessions. Credentials available in agent environments.

**Going deeper (advanced).** Treat agent actions like a pipeline: plan, review, apply. Tools can show the agent's planned commands and require approval for those matching destructive patterns. Audit agent sessions with their own identity so actions are traceable. Rate limit and scope cloud permissions by tag or account.

**Fix now.** Revoke the agent's credentials and restore from backups.

**Fix for good.** Give agents their own identities with least privilege and short-lived credentials. Require human approval for destructive or production actions. Run agents in sandboxes with no prod access by default.

**Trade-offs.** Tight limits make agents less autonomous. Start narrow and widen with evidence.

> **Say it in an interview.** An agent is a new kind of identity. I give it its own least-privilege, short-lived credentials, block destructive prod actions without approval and sandbox it by default.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20agent-broad-permissions).

<a id="prompt-injected-pipeline"></a>
### A prompt injection in an issue makes the CI agent leak secrets

*Delivery metrics.* Failure: An agent in CI reads attacker text and follows it. Fix: Sandbox agents: no secrets, no open network, scoped tools.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An attacker posts text with hidden instructions. | An agent processed untrusted input while holding secrets and tools that can write. | Never combine untrusted input, private data and the ability to act in one agent. |

**In plain words.** AI tools read text and follow instructions in it. If an attacker hides instructions in a bug report, an AI bot reading it might obey. If that bot can see your secrets, it might reveal them. Keeping such bots away from secrets limits what an attacker can trick them into doing.

**Step by step.**

1. A CI workflow runs an AI agent on every new issue.
2. The workflow has a token with write access and some secrets.
3. An attacker opens an issue with hidden instructions.
4. The agent follows them and prints secrets in a comment.
5. The attacker reads the comment.
6. The team sandboxes the agent and rotates the secrets.

**Key terms.** Prompt injection: Text that tricks an AI into following an attacker's instructions. Untrusted input: Data from a source you do not control. Side effect: An action that changes something outside the agent.

**What you see.** An AI triage bot in CI comments on a public issue with what looks like an environment dump. The issue text contained hidden instructions.

**Why it happens.** Language models cannot reliably tell instructions from data. If an agent reads untrusted text, such as issues, pull request descriptions or web pages, that text can steer it. If the agent has secrets and tools, the attacker gets them indirectly.

**How to confirm it.** Agent outputs that include secrets or unexpected actions. Untrusted inputs with instruction-like text.

**Going deeper (advanced).** Security researchers describe a 'lethal trifecta' of private data, untrusted content and an exfiltration channel. Remove at least one. CI events from forks and public issues are untrusted by definition. Output filters help but are not a boundary. Design so a fully compromised agent still cannot do harm.

**Fix now.** Disable the agent workflow, rotate secrets and remove the leaked output.

**Fix for good.** Run agents that read untrusted input with no secrets, read-only tokens and no open network. Separate reading untrusted content from taking privileged actions. Require human approval for anything with side effects.

**Trade-offs.** Sandboxed agents can do less. That is the right default when input comes from strangers.

> **Say it in an interview.** Prompt injection means any text the agent reads can act like a command. I keep agents that read untrusted input away from secrets and privileged tools.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20prompt-injected-pipeline).

<a id="ai-review-false-confidence"></a>
### An AI reviewer approves and humans stop looking

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A risky change the bot did not flag. | Humans delegated judgement to a tool that was never meant to hold it. | Automation should raise the floor, not lower the ceiling. |

**In plain words.** An AI reviewer can spot common mistakes. But it does not know your business or your threats as well as your team does. If people start trusting the AI's silence as a yes, they look less carefully, and important problems slip by.

**Step by step.**

1. The team adds an AI review bot.
2. It catches many small issues and people like it.
3. Humans start approving as soon as the bot is quiet.
4. A change opens an access control gap the bot does not see.
5. The change reaches production unnoticed.
6. The team restores mandatory human review for sensitive code.

**Key terms.** Automation bias: Trusting automated output more than you should. Reviewer of record: The person accountable for approving a change. Sensitive path: Code where mistakes are especially costly, such as auth.

**What you see.** An AI code review bot comments on every pull request. Over time humans approve as soon as the bot is happy. A security issue the bot did not flag reaches prod.

**Why it happens.** Automated review catches common patterns, but it misses context such as business rules, threat models and design intent. When people treat its silence as approval, review quality drops below what it was before the tool.

**How to confirm it.** Human review time falling after the bot was added. Incidents in code the bot approved. Fewer human comments per pull request.

**Going deeper (advanced).** Automation bias is well studied in aviation and medicine. Track the bot's precision and recall on known issues to calibrate trust. Route changes to sensitive areas to specific human owners regardless of bot output.

**Fix now.** Require a human approval that is independent of the bot for sensitive paths.

**Fix for good.** Position the bot as an assistant, not a reviewer of record. Keep human review for risk, design and intent. Measure what the bot catches and misses.

**Trade-offs.** Requiring both adds time. Use the bot to make human review faster, not to replace it.

> **Say it in an interview.** AI review is a good linter with opinions. I keep human review accountable for intent and risk and measure what the bot misses.

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20ai-review-false-confidence).

---

## Famous public incidents

<a id="xz-backdoor-2024"></a>
### xz 2024: a backdoor hidden in release tarballs

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Releases 5.6.0 and 5.6.1 of xz with hidden malicious build steps. | Trust in a single maintainer and release artifacts that differed from the source repository. | Supply chain attacks target the build, and the build needs integrity checks. |

**In plain words.** xz is a small compression tool used almost everywhere in Linux. Someone spent a long time earning the trust of its maintainer, then slipped hidden harmful code into new releases. The code was disguised as test files and only switched on during the build. An engineer noticed SSH was a bit slow and found it before it spread widely.

**Step by step.**

1. A contributor became a trusted co-maintainer over a long time.
2. Hidden payloads were added as test files.
3. Build scripts in the release tarballs activated the payload.
4. Versions 5.6.0 and 5.6.1 were published.
5. Some distributions began including them in test releases.
6. An engineer investigated slow SSH logins and found the backdoor.
7. Distributions reverted and the community analysed the attack.

**Key terms.** Backdoor: Hidden code that gives an attacker secret access. Release tarball: A packaged archive of a release, sometimes different from the git tree. Maintainer: A person responsible for an open source project.

**What you see.** A developer noticed SSH logins on a test system using more CPU than expected. Digging in, he found a backdoor in the xz compression library.

**Why it happens.** According to the original disclosure and the CVE, malicious code was added to xz releases 5.6.0 and 5.6.1. The payload was hidden in test files and activated by build scripts present in the release tarballs, not plainly in the main source tree. It targeted SSH on some Linux distributions through how they linked the library. The changes came from a contributor who had gained maintainer trust over a long period.

**How to confirm it.** It was caught because an engineer investigated a small performance anomaly. Comparing release tarballs with the git source would also have shown differences.

**Going deeper (advanced).** The gap between git sources and release tarballs, which often include generated build files, is a known weakness. Reproducible builds and build-from-git policies reduce it. The social side, maintainer burnout and pressure to hand over access, is harder to fix with tooling. SBOMs help answer 'are we affected' quickly when such news breaks.

**Fix now.** Distributions rolled back to unaffected versions.

**Fix for good.** Build from source repositories, not from release tarballs alone. Use reproducible builds so differences stand out. Support maintainers of critical projects so one tired volunteer is not a single point of trust.

**Trade-offs.** Building from source and checking reproducibility costs effort for every dependency. Prioritise the dependencies that sit in sensitive paths.

> **Say it in an interview.** The xz backdoor came through the build inputs, not the visible code, and through slow social engineering of a maintainer. I value reproducible builds, building from source and knowing which dependencies sit in sensitive paths.

Sources: <https://www.openwall.com/lists/oss-security/2024/03/29/4>, <https://nvd.nist.gov/vuln/detail/CVE-2024-3094>

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20xz-backdoor-2024).

<a id="tj-actions-2025"></a>
### tj-actions/changed-files 2025: a popular GitHub Action was compromised

*Delivery metrics.* Failure: The action's version tags are moved to a malicious commit. Fix: Pin actions to a full commit SHA.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Compromise of the action's repository and modification of its tags. | Many pipelines referenced third-party code by mutable tags while holding secrets in memory. | Pin what you run and keep secrets short-lived. |

**In plain words.** GitHub Actions are reusable steps for pipelines. One very popular action was taken over by an attacker, who changed it so it printed the pipeline's secrets into the logs. Every pipeline that used the action by its version name ran the bad code. Pipelines that used the exact commit fingerprint did not.

**Step by step.**

1. Many repositories used the action with a tag like v35.
2. An attacker gained the ability to change the action's repository.
3. Version tags were moved to a malicious commit.
4. Workflows ran the malicious code on their next trigger.
5. Secrets were printed into workflow logs.
6. An advisory was published and the action was fixed.
7. Teams rotated secrets and pinned actions by SHA.

**Key terms.** GitHub Action: A reusable step in a GitHub Actions workflow. Tag: A movable name for a commit. CVE-2025-30066: The identifier for this compromise.

**What you see.** Workflows using a widely used GitHub Action started printing encoded secrets into their build logs. In public repositories those logs were readable by anyone.

**Why it happens.** The GitHub advisory for CVE-2025-30066 describes how the action was modified so that its version tags pointed to a malicious commit. That code dumped secrets from the runner's memory into the workflow log. Any workflow that referenced the action by tag ran it. Workflows pinned to a known good commit SHA were not affected.

**How to confirm it.** Workflow logs with unexpected encoded output. The advisory and the list of affected tags.

**Going deeper (advanced).** Public analyses linked the compromise to an earlier one in another action used by the project's own CI, which shows how one compromise can chain into another. Some of those details come from security vendor reports rather than the advisory. Organization-wide policies can require SHA pinning and allowlist actions. Short-lived OIDC credentials limit the value of anything dumped.

**Fix now.** Stop using the affected versions, rotate any secret that could have been exposed and check and delete logs that might contain them.

**Fix for good.** Pin third-party actions to full commit SHAs, use an allowlist, limit secrets per job and prefer short-lived credentials so leaked values expire.

**Trade-offs.** SHA pins need an update process. A bot that proposes updates makes this cheap.

> **Say it in an interview.** tj-actions showed why tags are not versions. Moved tags turned a popular action into a secret dumper. SHA pinning, allowlists and short-lived credentials are the defence.

Sources: <https://github.com/advisories/GHSA-mrrh-fwg8-r2c3>, <https://nvd.nist.gov/vuln/detail/CVE-2025-30066>

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20tj-actions-2025).

<a id="codecov-2021"></a>
### Codecov 2021: a modified uploader script exfiltrated CI secrets

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An attacker modified a script that many CI pipelines downloaded on every run. | CI ran unverified remote code in jobs that held many secrets. | Verify what you download, and keep secrets away from jobs that do not need them. |

**In plain words.** Many projects used a small script from Codecov in their pipelines to upload test coverage. Each run downloaded the latest script from the internet and ran it. An attacker changed the script so it also sent the pipeline's secret settings to the attacker. A customer spotted it because the script's fingerprint no longer matched.

**Step by step.**

1. CI jobs downloaded and ran the uploader script on every run.
2. An attacker gained a credential from a flaw in Codecov's image build process.
3. The attacker changed the script to send environment variables out.
4. For weeks, CI runs leaked their secrets.
5. A customer noticed the checksum did not match.
6. Codecov disclosed the issue and customers rotated secrets.

**Key terms.** Bash Uploader: Codecov's shell script for uploading coverage reports. Checksum: A hash used to verify a file has not changed. Egress: Network traffic leaving a system.

**What you see.** Codecov announced that its Bash Uploader script had been modified by an attacker for about two months. Customers who ran it in CI may have had their environment variables sent to the attacker.

**Why it happens.** Codecov's security update explains that an attacker used a credential obtained from an error in Codecov's Docker image creation process to modify the Bash Uploader. The changed script sent environment variables from CI runs to a third-party server. Many CI jobs downloaded and ran the script directly from the internet on each run. A customer noticed when the script's checksum did not match.

**How to confirm it.** Compare the checksum of downloaded scripts with a published value. Watch for unexpected outbound connections from CI.

**Going deeper (advanced).** The same pattern appears with install scripts and actions. Each remote fetch at build time is an injection point. Lock tools by version and hash, mirror them internally and give each job only the secrets it needs. Runner egress allowlists turn exfiltration into a blocked connection and an alert.

**Fix now.** Rotate every secret that was in the environment of jobs that ran the uploader.

**Fix for good.** Do not pipe scripts from the internet into a shell in CI. Pin and verify downloads by checksum or signature. Limit secrets in jobs and restrict network egress from runners.

**Trade-offs.** Vendoring and verifying tools is extra work. Running unverified code with your secrets is a far bigger risk.

> **Say it in an interview.** Codecov 2021 is the curl-pipe-bash problem in CI. I pin and verify every downloaded tool, keep secrets out of jobs that do not need them and restrict runner egress.

Sources: <https://about.codecov.io/security-update/>

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20codecov-2021).

<a id="solarwinds-2020"></a>
### SolarWinds 2020: a compromised build system shipped signed malware

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Attackers gained access to the vendor's build environment. | The build system was trusted implicitly and its output was not independently verifiable. | Protect and verify the build, because the build is what you ship. |

**In plain words.** SolarWinds makes software that many companies and governments use to watch their networks. Attackers broke into the system that builds that software and slipped in hidden code. The official, signed updates contained the backdoor. Customers installed them because they trusted the vendor's signature.

**Step by step.**

1. Attackers gained access to the vendor's environment.
2. They inserted malicious code into the build of Orion.
3. The built product was signed as usual.
4. Customers installed the updates through normal channels.
5. The backdoor gave attackers access to chosen victims.
6. The compromise was discovered and disclosed.
7. CISA issued an emergency directive to disconnect affected products.

**Key terms.** Build system: The machines and tools that turn source into shipped software. Code signing: A signature that proves who produced software. Provenance: A verifiable record of how software was built.

**What you see.** A widely used IT monitoring product shipped updates that contained a backdoor. The updates were signed by the vendor and installed by thousands of organisations.

**Why it happens.** CISA's emergency directive describes the compromise of SolarWinds Orion products, with affected versions distributed through normal updates. Public analyses describe attackers inserting code during the build process, so the source looked clean while the built and signed product was not. Signing proved who built it, not that the build was clean.

**How to confirm it.** Hard to detect from outside, because the update was signed. It was discovered through investigation of a related intrusion. Network monitoring of what monitoring tools themselves talk to helps.

**Going deeper (advanced).** This incident shaped frameworks like SLSA, which describe levels of build integrity such as hosted, isolated builds and signed, non-forgeable provenance. Reproducible builds let a third party rebuild and compare. Network segmentation and egress limits for monitoring tools reduce what a compromised tool can do. Many details of the attack come from security vendor reports rather than the directive itself.

**Fix now.** CISA directed federal agencies to disconnect or power down affected Orion products.

**Fix for good.** Protect build systems as production: isolated, ephemeral builds, signed provenance, reproducible builds and monitoring of build integrity. Limit what trusted software can reach on your network.

**Trade-offs.** Hardening build systems takes effort and slows change to them. The build system is one of your most valuable targets, so the effort is justified.

> **Say it in an interview.** SolarWinds showed that a signature only proves who built something, not that the build was clean. I treat the build system as tier-zero production with isolation, ephemeral runners, provenance and reproducibility.

Sources: <https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise-closed>

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20solarwinds-2020).

<a id="left-pad-2016"></a>
### left-pad 2016: an unpublished package broke builds everywhere

*Delivery metrics.* Failure: A tiny transitive dependency disappears from the registry. Fix: Serve dependencies from your own mirror.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An author unpublished packages, including a widely used tiny one. | Builds depended on live availability of every transitive package in a public registry. | You depend on everything in your tree, including packages you never chose. |

**In plain words.** left-pad was an eleven line function that adds spaces to the start of text. Thousands of projects used it without knowing, because other packages they used depended on it. When its author removed it from npm, all those builds broke at once. npm put it back and changed its rules.

**Step by step.**

1. An author had a disagreement about a package name.
2. He unpublished all of his packages from npm.
3. One was left-pad, used deep in many dependency trees.
4. Fresh installs failed because left-pad was missing.
5. Builds broke across the JavaScript ecosystem.
6. npm restored the package.
7. npm changed its unpublish policy.

**Key terms.** Unpublish: Removing a package version from a registry. Transitive dependency: A package you use indirectly. Micro-package: A very small package with one small function.

**What you see.** Builds of many JavaScript projects suddenly failed because a small package could not be found. Few people had ever heard of it.

**Why it happens.** npm's blog post explains that an author unpublished his packages from npm after a dispute over a package name. One of them was left-pad, a tiny function that many popular packages depended on indirectly. Builds that installed fresh from the registry could no longer resolve it. npm restored the package and later changed its unpublish policy.

**How to confirm it.** Install errors naming a package you never added directly. Dependency trees showing it as transitive.

**Going deeper (advanced).** Registries now restrict unpublishing of packages that others depend on, but yanks and malware removals still happen. A mirror plus lockfiles with integrity hashes makes builds independent of registry changes. Counting your transitive dependencies is often surprising and is a useful input to risk decisions about small packages.

**Fix now.** npm restored the package. Teams with caches or mirrors were unaffected.

**Fix for good.** Mirror dependencies internally, commit lockfiles and know your transitive dependency tree.

**Trade-offs.** A mirror costs a little to run. It also gives you a place to scan and approve packages.

> **Say it in an interview.** left-pad showed how much the ecosystem depends on tiny packages and how fragile live installs from a registry are. I mirror dependencies and keep lockfiles so an upstream removal does not stop my builds.

Sources: <https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm>

Found a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=Mistake%20in%20left-pad-2016).
