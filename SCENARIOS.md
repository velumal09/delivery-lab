# Scenario catalog

Generated from `docs/scenarios.js` and the `docs/batch*.js` files. Run `npm run docs` to refresh.

116 scenarios in 15 topics. **72 are runnable** in the [live lab](https://velumal09.github.io/delivery-lab/) (simulated, with live delivery metrics, an incident clock and a fix you can apply). **44 are explained** as deep-dive write-ups. **17 are public incidents** with links to their sources.

Every scenario answers the same questions: what you see, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer. Running example: a team of about twenty engineers shipping a web service through CI, a registry, staging, a canary and prod.

Scenarios marked *public incident* are based on the published post-mortems or reputable sources linked in each entry. They are summarised in my own words and stick to what the sources state.

## Index

| Topic | Scenario | Type |
|---|---|---|
| Source control and branching | [Long-lived feature branches and merge hell](#long-lived-branches) | Runnable |
| Source control and branching | [A force push wipes history on main](#force-push-main) | Runnable |
| Source control and branching | [One code owner blocks every merge](#codeowners-bottleneck) | Runnable |
| Source control and branching | [The monorepo builds and tests everything on every change](#monorepo-build-all) | Runnable |
| Source control and branching | [Large binaries committed to git slow every clone](#large-binary-git) | Runnable |
| Source control and branching | [Two green pull requests merge and main goes red](#merge-queue-broken-main) | Explained |
| Source control and branching | [A shared library change breaks forty services at once](#monorepo-shared-lib-blast) | Explained |
| Continuous integration | [Flaky tests teach everyone to press rerun](#flaky-tests) | Runnable |
| Continuous integration | [The test suite takes over an hour](#slow-test-suite) | Runnable |
| Continuous integration | [A poisoned build cache ships a broken binary](#poisoned-build-cache) | Runnable |
| Continuous integration | [Works on my machine, fails in CI (nondeterministic builds)](#works-locally-fails-ci) | Runnable |
| Continuous integration | [Runner exhaustion: jobs wait for hours](#runner-exhaustion) | Runnable |
| Continuous integration | [The team doubles and CI does not](#ci-queue-spike) | Runnable |
| Continuous integration | [Dependency drift: a new minor version changes behaviour](#dependency-drift) | Runnable |
| Continuous integration | [A yanked package breaks every build](#yanked-package) | Runnable |
| Continuous integration | [The lockfile is committed but CI ignores it](#lockfile-ignored) | Explained |
| Continuous integration | [Every repository has its own copy of the pipeline](#pipeline-config-sprawl) | Explained |
| Supply chain and security | [A third-party CI action is compromised and your pipeline runs it](#unpinned-action-compromised) | Runnable |
| Supply chain and security | [A typosquatted package sneaks into the build](#typosquatting) | Runnable |
| Supply chain and security | [A cloud key is committed to the repository](#secret-committed) | Runnable |
| Supply chain and security | [A debug step prints secrets into CI logs](#secrets-in-ci-logs) | Runnable |
| Supply chain and security | [The CI token can do anything](#overly-broad-ci-token) | Runnable |
| Supply chain and security | [A persistent self-hosted runner is backdoored](#self-hosted-runner-compromise) | Runnable |
| Supply chain and security | [Nobody can prove an image came from your pipeline](#unsigned-artifacts) | Runnable |
| Supply chain and security | [Old base images carry hundreds of known vulnerabilities](#base-image-cves) | Runnable |
| Supply chain and security | [The cloud role trusts every branch and every fork](#oidc-trust-too-broad) | Explained |
| Supply chain and security | [Dependency confusion: the public package wins](#dependency-confusion) | Explained |
| Supply chain and security | [A new vulnerability is announced and nobody knows where the library is](#sbom-missing) | Explained |
| Artifacts and registries | [Someone re-pushed the same tag with different code](#image-tag-mutation) | Runnable |
| Artifacts and registries | [The container registry is down and nothing can deploy](#registry-outage) | Runnable |
| Artifacts and registries | [Public registry rate limits throttle CI](#registry-rate-limit) | Runnable |
| Artifacts and registries | [Bloated images slow every build and every pod start](#image-bloat) | Runnable |
| Artifacts and registries | [Prod runs a different build from the one staging tested](#rebuild-per-environment) | Runnable |
| Artifacts and registries | [A cleanup job deletes images that are still running](#registry-cleanup-in-use) | Explained |
| Deploys and releases | [Big-bang deploy: a bad release hits the whole fleet at once](#big-bang-deploy) | Runnable |
| Deploys and releases | [The canary catches it and then waits for a human](#no-automated-rollback) | Runnable |
| Deploys and releases | [The canary watches CPU while users get errors](#canary-wrong-metric) | Runnable |
| Deploys and releases | [A rolling update sends traffic to pods that are not ready](#bad-readiness-probe) | Runnable |
| Deploys and releases | [The deploy missed one server and old code woke up](#partial-deploy) | Runnable |
| Deploys and releases | [The new feature has a flag but no way to turn it off fast](#flag-without-kill-switch) | Runnable |
| Deploys and releases | [The hotfix skipped the pipeline and broke something else](#hotfix-bypasses-pipeline) | Runnable |
| Deploys and releases | [A quarterly release ships three months of changes at once](#big-batch-release) | Runnable |
| Deploys and releases | [Should we deploy on Friday afternoon?](#friday-deploys) | Explained |
| Deploys and releases | [A long freeze ends with a flood of risky changes](#deployment-freeze-tradeoffs) | Explained |
| Deploys and releases | [Dark launches: test with real traffic before users see it](#dark-launch) | Explained |
| Deploys and releases | [Progressive delivery: rings, percentages and automatic gates](#progressive-delivery) | Explained |
| Deploys and releases | [Rollback fails because the migration already changed the schema](#rollback-blocked-by-migration) | Runnable |
| Database changes | [A schema migration locks a busy table](#locking-migration) | Runnable |
| Database changes | [A data backfill overloads the primary database](#backfill-overloads-primary) | Runnable |
| Database changes | [Blue/green deploy with one shared database](#blue-green-shared-db) | Runnable |
| Database changes | [Staging and prod schemas have drifted apart](#schema-drift-envs) | Explained |
| Database changes | [Every deploy runs migrations at startup](#migration-coupled-to-deploy) | Explained |
| Infrastructure as code | [Real infrastructure drifts away from the Terraform code](#terraform-state-drift) | Runnable |
| Infrastructure as code | [A stuck state lock blocks every infrastructure change](#terraform-state-lock) | Runnable |
| Infrastructure as code | [A small change in the plan means destroy and recreate](#plan-replaces-resource) | Runnable |
| Infrastructure as code | [A module upgrade quietly changes a default](#module-upgrade-defaults) | Runnable |
| Infrastructure as code | [The next apply overwrites last night's manual hotfix](#manual-hotfix-overwritten) | Runnable |
| Infrastructure as code | [Removing one item from a list recreates everything after it](#count-index-shift) | Runnable |
| Infrastructure as code | [Destroy runs in the production workspace by mistake](#destroy-wrong-workspace) | Runnable |
| Infrastructure as code | [A new provider version changes how a resource is read](#provider-version-drift) | Explained |
| Infrastructure as code | [Secrets sit in plain text in the Terraform state](#secrets-in-state) | Explained |
| Infrastructure as code | [One giant state file for everything](#monolithic-state) | Explained |
| GitOps and Kubernetes delivery | [GitOps syncs a broken manifest to every cluster at once](#gitops-broken-manifest) | Runnable |
| GitOps and Kubernetes delivery | [Helm values in prod drift from staging](#helm-values-drift) | Runnable |
| GitOps and Kubernetes delivery | [A failing admission webhook blocks every deploy](#admission-webhook-blocks-deploys) | Runnable |
| GitOps and Kubernetes delivery | [Custom resources are applied before their CRD exists](#crd-upgrade-ordering) | Runnable |
| GitOps and Kubernetes delivery | [A cluster upgrade removes an API your manifests still use](#k8s-upgrade-removed-api) | Runnable |
| GitOps and Kubernetes delivery | [The standby cluster has drifted from active](#standby-cluster-drift) | Runnable |
| GitOps and Kubernetes delivery | [A kustomize patch silently applies to the wrong objects](#kustomize-overlay-mistake) | Explained |
| GitOps and Kubernetes delivery | [Pruning deletes a namespace and everything inside it](#namespace-deletion-cascade) | Explained |
| GitOps and Kubernetes delivery | [On-call scales up by hand and GitOps scales it back down](#argo-self-heal-fight) | Explained |
| Config and secrets | [A config change goes everywhere at once](#config-push-everywhere) | Runnable |
| Config and secrets | [A secret rotation breaks every client](#secret-rotation-breaks-clients) | Runnable |
| Config and secrets | [A long-lived CI credential expires and nothing deploys](#expired-ci-credentials) | Runnable |
| Config and secrets | [An expired certificate stops the pipeline](#expired-cert-pipeline) | Runnable |
| Config and secrets | [Config drift: every server is a little different](#config-drift) | Explained |
| Environments | [Staging does not look like prod](#staging-not-like-prod) | Runnable |
| Environments | [One shared staging environment for twenty teams](#shared-staging-contention) | Runnable |
| Environments | [Tests depend on data that someone else deleted](#test-data-problems) | Explained |
| Environments | [Ephemeral environments that never die](#ephemeral-env-sprawl) | Explained |
| Delivery observability | [Nobody can tell which deploy broke prod](#deploy-without-markers) | Runnable |
| Delivery observability | [Measuring delivery with DORA metrics](#dora-metrics) | Explained |
| Delivery observability | [The deploy is green but the release is broken](#release-health-checks) | Explained |
| Delivery observability | [Nobody monitors the pipeline itself](#pipeline-observability) | Explained |
| Process and culture | [A weekly change board approves every deploy](#cab-vs-guardrails) | Runnable |
| Process and culture | [The platform team builds tools nobody uses](#platform-as-product) | Explained |
| Process and culture | [Every team builds its own pipeline from scratch](#golden-paths) | Explained |
| Process and culture | [Every infrastructure request is a ticket and a wait](#ticket-ops) | Explained |
| Process and culture | [After a failed deploy, the engineer is blamed](#blameless-failed-deploy) | Explained |
| Process and culture | [Developers throw releases over the wall to ops](#you-build-it-you-run-it) | Explained |
| Process and culture | [Nobody is on call for the pipeline](#pipeline-on-call) | Explained |
| Process and culture | [Release managers spend days on manual release steps](#delivery-toil) | Explained |
| Cost and scale | [The CI bill triples in a quarter](#ci-cost-explosion) | Explained |
| Cost and scale | [Runner autoscaling without a ceiling](#runner-autoscaling-cost) | Explained |
| Cost and scale | [Artifact storage grows forever](#artifact-storage-growth) | Explained |
| AI-assisted delivery | [AI-generated code looks right and passes a quick review](#ai-code-passes-review) | Runnable |
| AI-assisted delivery | [A coding agent has admin rights to production](#agent-broad-permissions) | Runnable |
| AI-assisted delivery | [A prompt injection in an issue makes the CI agent leak secrets](#prompt-injected-pipeline) | Runnable |
| AI-assisted delivery | [An AI reviewer approves and humans stop looking](#ai-review-false-confidence) | Explained |
| Famous public incidents | [Knight Capital 2012: one server missed in a deploy](#knight-capital-2012) | Runnable |
| Famous public incidents | [GitLab 2017: a database directory deleted on the wrong server](#gitlab-2017) | Explained |
| Famous public incidents | [AWS S3 2017: a playbook command with a wrong input](#aws-s3-2017) | Explained |
| Famous public incidents | [Cloudflare 2019: a WAF rule deployed everywhere at once](#cloudflare-2019-regex) | Runnable |
| Famous public incidents | [Facebook 2021: a maintenance command took down the backbone](#facebook-2021) | Explained |
| Famous public incidents | [Atlassian 2022: a cleanup script deleted customer sites](#atlassian-2022) | Explained |
| Famous public incidents | [Reddit 2023: a Kubernetes upgrade broke cluster networking](#reddit-2023-k8s-upgrade) | Runnable |
| Famous public incidents | [Datadog 2023: an automatic OS update hit many nodes at once](#datadog-2023) | Runnable |
| Famous public incidents | [CrowdStrike 2024: a content update crashed Windows machines worldwide](#crowdstrike-2024) | Runnable |
| Famous public incidents | [xz 2024: a backdoor hidden in release tarballs](#xz-backdoor-2024) | Explained |
| Famous public incidents | [tj-actions/changed-files 2025: a popular GitHub Action was compromised](#tj-actions-2025) | Runnable |
| Famous public incidents | [Cloudflare 2025: a generated file grew too big for the proxy](#cloudflare-2025-feature-file) | Runnable |
| Famous public incidents | [Azure Front Door 2025: a config change bypassed safety checks](#azure-front-door-2025) | Runnable |
| Famous public incidents | [Google Cloud 2025: policy data with blank fields crashed a global service](#google-cloud-2025-policy) | Runnable |
| Famous public incidents | [Codecov 2021: a modified uploader script exfiltrated CI secrets](#codecov-2021) | Explained |
| Famous public incidents | [SolarWinds 2020: a compromised build system shipped signed malware](#solarwinds-2020) | Explained |
| Famous public incidents | [left-pad 2016: an unpublished package broke builds everywhere](#left-pad-2016) | Runnable |

---

## Source control and branching

<a id="long-lived-branches"></a>
### Long-lived feature branches and merge hell

*Runnable.* Failure: Features live on branches for weeks before they merge. Fix: Trunk-based development with short branches and flags.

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

<a id="force-push-main"></a>
### A force push wipes history on main

*Runnable.* Failure: Someone force pushes an old local branch over main. Fix: Branch protection: no force push, required checks.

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

<a id="codeowners-bottleneck"></a>
### One code owner blocks every merge

*Runnable.* Failure: One person must approve every change to a shared folder. Fix: Review rotation, wider owners and a review SLA.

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

<a id="monorepo-build-all"></a>
### The monorepo builds and tests everything on every change

*Runnable.* Failure: Every commit triggers a full build of the whole repository. Fix: Build and test only what the change affects.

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

<a id="large-binary-git"></a>
### Large binaries committed to git slow every clone

*Runnable.* Failure: Datasets and build outputs are committed to the repository. Fix: Move large files to LFS or an artifact store.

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

<a id="merge-queue-broken-main"></a>
### Two green pull requests merge and main goes red

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Two compatible-looking changes merge close together. | CI validates a pull request against a stale base, so the merged result is never tested before it lands. | Test what you ship. The merged result is a different program from either pull request. |

**In plain words.** When you open a pull request, CI tests your change against the main code as it was at that moment. If someone else merges first, the main code has changed. Your test result is now about a version that no longer exists. A merge queue lines up changes and tests each one on top of the real latest code.

**Step by step.**

1. Developer A renames a function and opens a pull request.
2. Developer B adds a new call to the old function name.
3. Both pull requests pass CI against the same old main.
4. A merges, then B merges ten minutes later.
5. The build on main fails because the old name no longer exists.
6. Everyone else's pull requests now fail too.
7. A revert gets main green and the team turns on a merge queue.

**Key terms.** Merge queue: A system that tests and merges changes one after another on the latest main. Semantic conflict: Two changes that merge without text conflicts but break when combined. Green main: A main branch that always passes its checks.

**What you see.** Each pull request passed CI on its own. Both merged within minutes. Now main fails and nobody's change looks wrong.

**Why it happens.** CI tested each pull request against an older main. Neither tested the combination. One renamed a function, the other added a new call to the old name. Each was fine alone, the pair is broken. The more people merge, the more often this happens.

**How to confirm it.** The failing commit on main is a merge of two recent pull requests whose CI runs were both green. Re-running either pull request alone against current main reproduces the failure.

**Going deeper (advanced).** Merge queues can batch several changes into one test run and bisect when the batch fails, which keeps throughput high. Speculative testing runs the queue in parallel, assuming earlier entries pass. The cost is CI capacity. Pair the queue with fast, reliable tests, because a flaky test in the queue blocks everyone behind it.

**Fix now.** Revert the later merge to get main green. Rebase it on the new main and fix the conflict.

**Fix for good.** Use a merge queue. Each change is tested on top of the latest main plus the changes ahead of it in the queue, and only merges if that passes. Or require branches to be up to date before merging.

**Trade-offs.** A merge queue adds a short wait and some CI cost. Requiring up-to-date branches without a queue causes rebase races on busy repositories.

> **Say it in an interview.** Green pull requests do not mean a green main, because CI tested them separately. A merge queue tests what will actually land.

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

---

## Continuous integration

<a id="flaky-tests"></a>
### Flaky tests teach everyone to press rerun

*Runnable.* Failure: A set of tests fails at random a share of the time. Fix: Quarantine flaky tests and track them.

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

<a id="slow-test-suite"></a>
### The test suite takes over an hour

*Runnable.* Failure: The full test suite runs serially and takes over an hour. Fix: Split tests into parallel shards and move slow ones off the critical path.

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

<a id="poisoned-build-cache"></a>
### A poisoned build cache ships a broken binary

*Runnable.* Failure: A bad entry in the build cache is reused for new builds. Fix: Key the cache on exact inputs and verify outputs.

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

<a id="works-locally-fails-ci"></a>
### Works on my machine, fails in CI (nondeterministic builds)

*Runnable.* Failure: Builds depend on whatever happens to be on the runner. Fix: Hermetic, reproducible builds with a pinned toolchain.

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

<a id="runner-exhaustion"></a>
### Runner exhaustion: jobs wait for hours

*Runnable.* Failure: Most CI runners are gone while a release push doubles commits. Fix: Autoscale runners on queue length.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release push doubles the commit rate while some runners are offline. | A fixed runner pool with no autoscaling and no alert on queue wait. | Size CI for peaks and measure wait time, not just job time. |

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

<a id="ci-queue-spike"></a>
### The team doubles and CI does not

*Runnable.* Failure: Commit volume grows five times on the same runner pool. Fix: Autoscale runners with a budget.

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

<a id="dependency-drift"></a>
### Dependency drift: a new minor version changes behaviour

*Runnable.* Failure: A floating version range picks up a new minor release. Fix: Commit a lockfile and install exact versions.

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

<a id="yanked-package"></a>
### A yanked package breaks every build

*Runnable.* Failure: A version you depend on is removed from the public registry. Fix: Serve packages from an internal mirror.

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

---

## Supply chain and security

<a id="unpinned-action-compromised"></a>
### A third-party CI action is compromised and your pipeline runs it

*Runnable.* Failure: A popular action's version tag now points to malicious code. Fix: Pin actions to a full commit SHA and review updates.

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

<a id="typosquatting"></a>
### A typosquatted package sneaks into the build

*Runnable.* Failure: A developer installs a package with a name one letter off. Fix: Dependency review and an allowlist for new packages.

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

<a id="secret-committed"></a>
### A cloud key is committed to the repository

*Runnable.* Failure: A developer commits a long-lived cloud access key. Fix: Secret scanning in pre-commit, CI and push protection.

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

**Going deeper (advanced).** Rotate, do not just revoke, when other systems depend on the key, and check every place the key could have been cached. Scanners combine pattern matching for known token formats with entropy checks for generic secrets. Many providers run partner programs that auto-revoke tokens found in public code. A history rewrite helps with hygiene but not with exposure, because clones and forks keep the old commits.

**Fix now.** Revoke the key first, then investigate. Check audit logs for its use. Remove it from history only after it is revoked.

**Fix for good.** Turn on push protection that blocks commits with secrets. Run secret scanning in pre-commit hooks and CI. Replace long-lived keys with short-lived federated credentials. Keep secrets in a secret manager, never in files.

**Trade-offs.** Scanners have false positives that annoy developers. Tune them and allow documented exceptions rather than turning them off.

> **Say it in an interview.** A committed secret is compromised, full stop. I revoke first, investigate second, and prevent it with push protection and short-lived credentials so there are fewer long-lived keys to leak.

<a id="secrets-in-ci-logs"></a>
### A debug step prints secrets into CI logs

*Runnable.* Failure: A script echoes its environment into the job log. Fix: Register secrets for masking and never print the environment.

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

<a id="overly-broad-ci-token"></a>
### The CI token can do anything

*Runnable.* Failure: Every job gets an admin token for the cloud and the repository. Fix: Least-privilege, short-lived tokens per job.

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

**Why it happens.** It is easy to give CI one powerful credential that works for everything. Then every job, including those that run untrusted code like pull request tests, holds that power. Any compromise of any step becomes a compromise of production.

**How to confirm it.** List the permissions of every token and role CI uses. Check which jobs actually use which permissions. Cloud access analysis tools can show unused permissions.

**Going deeper (advanced).** OIDC trust policies must be specific. A cloud role that trusts any repository in an organization, or any branch, can be assumed by a pull request from a fork or a test branch. Bind the trust to the exact repository, branch or environment claim. The repository token's default permissions should be read-only, with jobs asking for write explicitly. Review trust policies like firewall rules.

**Fix now.** Rotate the token and scope it down. Remove secrets from jobs that run untrusted code.

**Fix for good.** Give each job only what it needs. Use OIDC federation so cloud roles are short-lived and bound to a repository, branch and environment. Separate build jobs from deploy jobs. Require approval for production environments.

**Trade-offs.** Many narrow roles are more work to manage. Start with the biggest risks: production write access and anything reachable from pull requests.

> **Say it in an interview.** Every CI job is a place an attacker might run code. I give jobs short-lived, narrowly scoped credentials bound to the branch and environment, and keep production deploy rights away from build and test jobs.

<a id="self-hosted-runner-compromise"></a>
### A persistent self-hosted runner is backdoored

*Runnable.* Failure: A job leaves a backdoor on a long-lived runner that later jobs use. Fix: Ephemeral runners, one fresh machine per job.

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

<a id="unsigned-artifacts"></a>
### Nobody can prove an image came from your pipeline

*Runnable.* Failure: Images are pushed by many people and tools without signatures. Fix: Sign images in CI and verify signatures at admission.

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

**Going deeper (advanced).** Sigstore's cosign supports keyless signing with short-lived certificates bound to an OIDC identity, recorded in a transparency log. Verification should check the identity and issuer, not just that a signature exists, or any signer would pass. Policy engines such as Kyverno or Sigstore policy-controller can enforce this. Sign the digest, not the tag, because tags move.

**Fix now.** Restrict push rights to the CI identity. Rebuild and redeploy anything with unknown origin.

**Fix for good.** Sign images in CI, for example with keyless signing tied to the pipeline identity. Attach provenance and an SBOM. Verify signatures with an admission policy so the cluster refuses unsigned images.

**Trade-offs.** Admission verification adds a dependency on the policy engine and can block deploys if misconfigured. Start in audit mode and keep a break-glass path.

> **Say it in an interview.** Signing answers 'did this come from our pipeline'. I sign in CI, attach provenance and verify at admission, starting in audit mode before enforcing.

<a id="base-image-cves"></a>
### Old base images carry hundreds of known vulnerabilities

*Runnable.* Failure: Services build on base images that have not been updated in a year. Fix: Scan images and rebuild on patched bases automatically.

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

**Going deeper (advanced).** Each ecosystem handles this differently. npm scopes, Python index configuration, and Maven repository ordering all have traps. A single proxy that fronts both private and public registries and refuses public packages with internal names is the most robust fix. Lockfiles with integrity hashes also block silent source changes.

**Fix now.** Pin the internal package to the private registry and rebuild. Investigate machines that installed the public copy.

**Fix for good.** Use scoped names for internal packages and configure the scope to resolve only from the private registry. Register your scope publicly so nobody else can. Route all installs through one proxy with clear rules.

**Trade-offs.** Migrating to scoped names touches many projects. Do it once and enforce it for new packages.

> **Say it in an interview.** If resolution can pick public over private for the same name, an attacker can win. I use scoped internal names pinned to the private registry and one proxy with clear rules.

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

**Going deeper (advanced).** Generate SBOMs from the built artifact, not just the manifest, so vendored and system packages appear. Attach them as signed attestations so they cannot be swapped. Combine with VEX to record which findings do not apply. Some regulations and customers now ask for SBOMs, which makes this a delivery requirement as well as a security one.

**Fix now.** Scan running images with a tool that lists packages, and start from the internet-facing services.

**Fix for good.** Generate an SBOM for every artifact in CI and store it next to the image. Index SBOMs so you can query by package. Link artifacts to running workloads.

**Trade-offs.** SBOMs are only useful if they are complete and queryable. Generating them without an index gives you files nobody reads.

> **Say it in an interview.** When the next big library vulnerability lands, the question is where it is running. I generate SBOMs in CI, index them and link them to what is deployed.

---

## Artifacts and registries

<a id="image-tag-mutation"></a>
### Someone re-pushed the same tag with different code

*Runnable.* Failure: A tag is overwritten, so pods run different code under one name. Fix: Deploy by immutable digest and make tags immutable.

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

<a id="registry-outage"></a>
### The container registry is down and nothing can deploy

*Runnable.* Failure: The external registry is unreachable. Fix: Pull through a regional mirror you run.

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

<a id="registry-rate-limit"></a>
### Public registry rate limits throttle CI

*Runnable.* Failure: Anonymous pulls from a public registry hit the rate limit. Fix: Authenticate and pull through your own cache.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Busy CI hours exceed the anonymous pull allowance. | CI depended on anonymous pulls from a rate-limited public service. | Free external services come with limits. Find them before they find you. |

**In plain words.** Public image stores allow only so many downloads per hour from one address without an account. Your CI machines often share one address, so together they hit the limit fast. After that, downloads fail until the limit resets.

**Step by step.**

1. Many CI jobs pull the same public base image.
2. All runners share one outbound IP address.
3. The registry counts all pulls against that address.
4. The limit is reached in the busiest hour.
5. Builds fail with too many requests errors.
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

<a id="image-bloat"></a>
### Bloated images slow every build and every pod start

*Runnable.* Failure: Images carry compilers, caches and test data. Fix: Multi-stage builds and slim base images.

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

<a id="rebuild-per-environment"></a>
### Prod runs a different build from the one staging tested

*Runnable.* Failure: Each environment rebuilds the app from source. Fix: Build once and promote the same artifact.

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

**Going deeper (advanced).** Some registries support rules that keep images pulled recently, which is a useful proxy for in use. A better source of truth is the cluster inventory plus the GitOps repository. Tools can export all running digests to a keep list that the cleanup job reads. Also protect images needed for rollback, not just the current one.

**Fix now.** Rebuild and push the image, or restore it from a mirror, then redeploy by digest.

**Fix for good.** Make retention aware of what is deployed. Never delete digests referenced by running workloads or GitOps manifests. Keep a grace period and a dry run report.

**Trade-offs.** Smarter retention keeps more images and costs more storage. It is much cheaper than an outage.

> **Say it in an interview.** Retention must know what is in use. I exclude digests referenced by clusters and manifests and always run cleanup in report mode first.

---

## Deploys and releases

<a id="big-bang-deploy"></a>
### Big-bang deploy: a bad release hits the whole fleet at once

*Runnable.* Failure: A buggy release goes to 100 percent of the fleet in one step. Fix: Canary to 5 percent first and compare with the baseline.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release with a bug that tests did not catch. | Every release went to every server at once with manual detection and manual rollback. | Assume some releases will be bad and design deploys so a bad one is small and short. |

**In plain words.** A canary is a small test group. Instead of giving the new version to everyone, you give it to a few servers and watch. If those servers start failing, you stop and go back, and most users never notice. Shipping to everyone at once means everyone feels every mistake.

**Step by step.**

1. A release with a hidden bug passes CI and staging.
2. The deploy job replaces every server in one step.
3. Errors jump for all users within a minute.
4. On-call sees the spike and links it to the deploy.
5. Rollback starts and takes several minutes to reach every server.
6. The team adds a canary stage with automated analysis.

**Key terms.** Canary: A small slice of the fleet that gets a new version first. Blast radius: How many users or servers a failure affects. Baseline: The current version running next to the canary, used for comparison.

**What you see.** Right after a deploy, errors jump for every user. The rollback takes fifteen minutes because the old version must be redeployed everywhere.

**Why it happens.** When a release goes to every server at once, a bug reaches every user at once. Detection and rollback both take time, and the whole fleet is broken for all of it. The blast radius is 100 percent by design.

**How to confirm it.** Error rate jumps at the exact time of the deploy across all hosts. Deploy markers on the dashboard line up with the step change.

**Going deeper (advanced).** Good canary analysis compares the canary with a baseline started at the same time, not with the old fleet, so warm caches and time of day do not bias it. Use user-facing signals such as error rate and latency per endpoint, and require a minimum sample size. Tools like Argo Rollouts, Flagger and Spinnaker Kayenta automate this. Ring deployments extend the idea across regions and customer groups.

**Fix now.** Roll back to the previous version. If a feature flag covers the change, turn it off.

**Fix for good.** Deploy progressively. Send a small share of traffic to the new version first, compare its error rate and latency with the baseline automatically, and only continue when it is healthy. Automate rollback when the analysis fails.

**Trade-offs.** Canaries add time to every deploy and need enough traffic for the comparison to mean something. Low-traffic services need longer bake times or synthetic traffic.

> **Say it in an interview.** A deploy should not be a bet on the whole fleet. I canary to a small share, compare with the baseline on user-facing signals and roll back automatically, so a bad release hurts a few percent for a few minutes.

<a id="no-automated-rollback"></a>
### The canary catches it and then waits for a human

*Runnable.* Failure: The canary is failing but rollback needs a person. Fix: Roll back automatically when analysis fails.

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

<a id="canary-wrong-metric"></a>
### The canary watches CPU while users get errors

*Runnable.* Failure: Canary analysis checks CPU and memory, not request success. Fix: Judge the canary on user-facing success and latency.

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

<a id="bad-readiness-probe"></a>
### A rolling update sends traffic to pods that are not ready

*Runnable.* Failure: Readiness only checks that the port is open. Fix: Readiness checks what a request needs, with a warm-up.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Any rollout of a service with slow startup. | The readiness probe reported ready before the app could serve. | A health check that always says yes is not a health check. |

**In plain words.** When you replace servers one by one, the system needs to know when a new server is truly ready. A readiness check answers that question. If the check says ready as soon as the server switches on, users get sent to a server that is still getting dressed.

**Step by step.**

1. A new version starts and opens its port right away.
2. The readiness probe sees the port and marks the pod ready.
3. The load balancer starts sending traffic to it.
4. The app is still loading config and fails those requests.
5. The rollout removes an old pod and starts the next new one.
6. Errors continue for the length of the rollout.
7. The team fixes the probe and adds min ready seconds.

**Key terms.** Readiness probe: A check that decides whether a pod should receive traffic. Startup probe: A check that gives a slow-starting app time before other probes begin. Max surge: How many extra pods a rolling update may create at once.

**What you see.** Every rollout causes a few minutes of errors. New pods report ready instantly, then fail their first requests while they load config and warm caches.

**Why it happens.** Kubernetes sends traffic to a pod as soon as its readiness probe passes. If the probe only checks that a port is open, the pod is marked ready before it can serve. During a rolling update, old pods are removed as new ones become ready, so traffic shifts to pods that cannot handle it yet.

**How to confirm it.** Errors that line up with every rollout. Error logs from new pods in their first seconds. A readiness endpoint that returns success before startup work finishes.

**Going deeper (advanced).** maxUnavailable and maxSurge decide the pace and safety of a rolling update. minReadySeconds makes Kubernetes wait after readiness before counting a pod as available. Connection draining on the old pods matters too, with a preStop pause so endpoints update before the process exits. Probes that hit dependencies can cause cascading unreadiness, which is worse than the original problem.

**Fix now.** Slow the rollout with a lower max surge and a min ready seconds setting. Roll back if errors are high.

**Fix for good.** Make readiness reflect real ability to serve: config loaded, connections open, caches warm. Add a startup probe for slow starts. Set min ready seconds. Keep liveness cheap and separate from readiness.

**Trade-offs.** A readiness check that calls dependencies can mark all pods unready if a dependency blips. Check local readiness, not the health of the whole world.

> **Say it in an interview.** Readiness should mean 'I can serve a request now'. I check what the request path needs locally, add a startup probe for slow boots and slow rollouts with min ready seconds.

<a id="partial-deploy"></a>
### The deploy missed one server and old code woke up

*Runnable.* Failure: One server still runs the old binary when the new flag turns on. Fix: Verify every host runs the same version before enabling.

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

**Going deeper (advanced).** This is the pattern behind the Knight Capital loss in 2012, covered in the famous incidents section. Version skew is normal during any rolling deploy, so new and old versions must be compatible in both directions while both run. Feature activation should be a separate step from code rollout, gated on a fleet-wide version check.

**Fix now.** Turn the feature off. Take the odd host out of service. Then deploy it properly.

**Fix for good.** Verify every host after deploy and refuse to enable features until versions match. Use immutable infrastructure so hosts are replaced, not updated. Never reuse flags or message types for new meanings. Remove dead code.

**Trade-offs.** Verification adds a step and can block a rollout because of one broken host. That is the desired behaviour.

> **Say it in an interview.** Mixed versions plus a reused flag is a classic disaster. I verify versions across the fleet before enabling anything, replace hosts instead of patching them and never reuse a flag for a new meaning.

<a id="flag-without-kill-switch"></a>
### The new feature has a flag but no way to turn it off fast

*Runnable.* Failure: A feature is on for everyone and the only way back is a redeploy. Fix: Wrap risky paths in a runtime kill switch.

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

<a id="hotfix-bypasses-pipeline"></a>
### The hotfix skipped the pipeline and broke something else

*Runnable.* Failure: An urgent fix is copied to prod by hand with no tests. Fix: A fast lane that runs critical tests in minutes.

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

<a id="big-batch-release"></a>
### A quarterly release ships three months of changes at once

*Runnable.* Failure: Hundreds of changes ship together in one release. Fix: Small batches shipped continuously.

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

<a id="friday-deploys"></a>
### Should we deploy on Friday afternoon?

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A late-week deploy with a hidden bug. | Recovery depended on the author being present and on manual rollback. | Fear of a day is a symptom. Fix the deploy so any day is safe. |

**In plain words.** Many teams say never deploy on Friday. The idea is that if something breaks, nobody is around to fix it. That is true, but the better fix is to make deploys so small and so easy to undo that a problem is fixed in minutes, by a machine, any day of the week.

**Step by step.**

1. A developer deploys a change late on Friday.
2. They log off for the weekend.
3. A bug appears two hours later.
4. On-call does not know the change or the feature.
5. Diagnosis takes a long time without the author.
6. The team adds automatic rollback and deploy-aware alert routing.

**Key terms.** Freeze: A period when changes are not allowed. Time to restore: How long it takes to recover from a failure. Deploy-aware routing: Sending alerts about a recent change to the person who made it.

**What you see.** A change ships at 5 PM on Friday. It breaks at 7 PM. The author is offline and on-call does not know the change.

**Why it happens.** Deploying is not riskier on Friday. Responding is harder, because fewer people are around and context is gone. A 'no Friday deploys' rule treats the symptom. The real question is whether your deploys are small, observable and easy to roll back.

**How to confirm it.** Look at incidents by deploy time and by time to restore. If late deploys take longer to fix, the issue is response capacity and rollback, not the day of the week.

**Going deeper (advanced).** Data from your own incidents beats folklore. If incidents after late deploys are not more frequent but take longer to fix, invest in rollback and observability. If they are more frequent, look at what kind of changes ship late, often rushed work before a deadline. Freezes before holidays are reasonable when on-call capacity is truly lower, but they cause a burst of risky changes right after.

**Fix now.** Roll back first and debug on Monday.

**Fix for good.** Make deploys small, automatically verified and automatically rolled back. Route alerts for a deploy to its author for the first hour. Prefer to deploy when the author is around for a while after.

**Trade-offs.** A Friday freeze can be a fine local rule while you build confidence. As a permanent rule it hides weak delivery practices and pushes risk into Monday.

> **Say it in an interview.** The question is not the day, it is the blast radius and time to recover. I make deploys small and automatically reversible, and I deploy when the author can watch.

<a id="deployment-freeze-tradeoffs"></a>
### A long freeze ends with a flood of risky changes

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The end of a long change freeze. | The freeze stopped delivery but not work, creating a large batch. | Plan the end of a freeze as carefully as the start. |

**In plain words.** A freeze is a pause on changes, often before a big event or holiday. It feels safe. But all the work done during the pause has to ship eventually. If it all ships on the first day back, that day becomes the riskiest day of the year.

**Step by step.**

1. The company freezes changes for the holidays.
2. Engineers keep writing code during the freeze.
3. Dozens of pull requests wait to merge.
4. The freeze ends and everything ships the same morning.
5. Interacting changes cause several incidents.
6. The team plans a staged thaw for the next freeze.

**Key terms.** Change freeze: A period when changes to production are stopped. Thaw: The return to normal changes after a freeze. Guardrail: An automated check that allows safe changes without a human gate.

**What you see.** A two-week holiday freeze ends. On the first day back, dozens of queued changes ship and several incidents follow.

**Why it happens.** A freeze stops changes but not work. Changes pile up, so the batch after the freeze is huge. Engineers rush to ship what waited. The freeze reduced risk during the holiday but moved and concentrated it into the days after.

**How to confirm it.** Deploy count and incident count by day around freezes. A spike in both right after the freeze ends is the signature.

**Going deeper (advanced).** Measure the change failure rate in the week after each freeze and compare it with normal weeks. Exempt changes that reduce risk, such as security patches, through a fast path. Some teams run a soft freeze where only changes that pass a full canary and have a kill switch can ship, which keeps flow without the batch effect.

**Fix now.** Release the queued changes in a controlled order over several days instead of all at once.

**Fix for good.** Keep freezes short and targeted at the services that matter for the event. Allow low-risk changes through automated guardrails. Plan the thaw as a schedule, not a free-for-all.

**Trade-offs.** No freeze at all may be too risky when on-call is thin. A targeted freeze with a planned thaw keeps most of the benefit.

> **Say it in an interview.** A freeze moves risk, it does not remove it. I keep freezes short and targeted, let low-risk changes through guardrails and plan the thaw.

<a id="dark-launch"></a>
### Dark launches: test with real traffic before users see it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A launch of a new backend tested only with synthetic traffic. | No exposure to real traffic before users depended on the new path. | Real traffic is the best test data. Use it before your users do. |

**In plain words.** A dark launch is like a dress rehearsal with a real audience who cannot see the stage. The new system gets a copy of real requests, but users still get answers from the old system. You see how the new one behaves before anyone depends on it.

**Step by step.**

1. A team builds a new backend for a key feature.
2. They mirror a share of real requests to it.
3. Responses from the new backend are compared and discarded.
4. Load and mismatches reveal problems early.
5. The team fixes them without user impact.
6. Users are switched over with a flag in small steps.

**Key terms.** Dark launch: Running new code on real traffic without showing results to users. Traffic mirroring: Copying live requests to a second destination. Shadow mode: Running a new path in parallel and comparing results.

**What you see.** A new search backend passes every test but falls over on launch day. Real queries were longer and stranger than test data.

**Why it happens.** Test traffic rarely matches production in volume, shape or edge cases. Launching to users is the first real test, so failures happen in front of them. A dark launch sends copies of real traffic to the new path and throws away the results, so you learn without users noticing.

**How to confirm it.** Compare the shape of test traffic with production: request sizes, rates, rare parameters. Large gaps mean your tests are optimistic.

**Going deeper (advanced).** Service meshes and proxies can mirror traffic at a percentage. Comparison tools diff responses and ignore expected differences such as timestamps. Writes are the hard part, since shadow writes can double charges or messages. Use idempotency keys, a separate data store or turn writes into no-ops in shadow mode.

**Fix now.** Roll back the launch and mirror real traffic to the new backend while you fix it.

**Fix for good.** Dark launch risky components. Mirror or shadow a share of real requests, compare results with the old path and watch load. Only then switch users over with a flag.

**Trade-offs.** Shadow traffic doubles load on shared dependencies and can cause side effects if the new path writes data. Mirror only read paths, or stub writes.

> **Say it in an interview.** For risky backends I dark launch: shadow real traffic, compare results and load, then flip users with a flag. The first real test should not be the launch.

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

<a id="rollback-blocked-by-migration"></a>
### Rollback fails because the migration already changed the schema

*Runnable.* Failure: A release drops a column the old version still reads. Fix: Expand and contract so every step stays compatible.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A bad release that also ran a destructive migration. | The migration and the code change were coupled, and the migration was not backward compatible. | Never make a change that the previous version cannot live with. |

**In plain words.** Rolling back means going back to the old version of the code. But the database does not roll back with it. If the new version deleted a column the old version needs, going back makes things worse. Splitting the change into small, compatible steps keeps every version working with the data.

**Step by step.**

1. A release renames a column and updates the code.
2. The migration runs and the old column is gone.
3. The new code has a bug and errors rise.
4. Automation rolls back to the previous version.
5. The previous version reads the old column and fails.
6. The team rolls forward under pressure.
7. Future schema changes use expand and contract.

**Key terms.** Expand and contract: A pattern that adds new schema first and removes old schema last. Backward compatible: Working with the previous version as well as the new one. Roll forward: Fixing by shipping a newer version.

**What you see.** The release is bad, so automation rolls back. The old version now fails too, because the column it reads was dropped by the new version's migration.

**Why it happens.** Code can be rolled back, data cannot. If a migration removes or renames something the previous version needs, rollback brings back code that no longer matches the schema. Your safety net has a hole exactly when you need it.

**How to confirm it.** Errors after rollback that mention missing columns or tables. A migration in the release that drops or renames.

**Going deeper (advanced).** The pattern is sometimes called parallel change. Dual writes need care for consistency, and a backfill moves old data. Feature flags let you switch reads between old and new columns without a deploy. Schema change tooling can lint migrations for destructive operations and require a separate approval for them.

**Fix now.** Roll forward with a fix, or restore the column if the data still exists.

**Fix for good.** Use expand and contract. First add the new schema, deploy code that writes both, migrate data, deploy code that reads the new one, and only much later drop the old schema. Every step is compatible with the version before it.

**Trade-offs.** Expand and contract takes several releases for one change. It keeps rollback possible at every step.

> **Say it in an interview.** Code rolls back, data does not. I make every schema step compatible with the previous app version so rollback always works, and drop old schema only after it is truly unused.

---

## Database changes

<a id="locking-migration"></a>
### A schema migration locks a busy table

*Runnable.* Failure: An ALTER TABLE takes a lock on the busiest table at peak. Fix: Online, lock-safe expand and contract migration.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A migration on a large table during normal traffic. | The migration was not designed to be lock-safe and ran coupled to a deploy at peak. | A one-line schema change can be the most dangerous line in a release. |

**In plain words.** A database lock is like closing a road while workers fix it. Some table changes close the road for every query until they finish. On a big table that can take a long time. Meanwhile every request that needs that table waits, and the app looks broken.

**Step by step.**

1. A release includes a migration that alters a large table.
2. The deploy runs the migration before starting new pods.
3. The migration takes a strong lock on the table.
4. Every query on that table waits behind the lock.
5. Connections fill up and requests time out.
6. On-call cancels the migration and traffic recovers.
7. The team rewrites it as an online, step-by-step migration.

**Key terms.** DDL: Data definition language, statements that change the schema. Lock timeout: A limit on how long a statement waits for a lock. Online migration: A schema change designed to run without blocking traffic.

**What you see.** The deploy starts and almost all requests time out. The database shows dozens of queries waiting on a lock. The migration step of the deploy is still running.

**Why it happens.** Some schema changes take a lock that blocks reads or writes while they run. On a big table that can take minutes. Worse, a migration waiting for a lock can block every query queued behind it. The app keeps sending queries, connections fill up and the service fails.

**How to confirm it.** Database lock views show one DDL statement holding or waiting for a lock and many queries blocked behind it. Errors start exactly at the migration step.

**Going deeper (advanced).** In PostgreSQL, even a fast ALTER needs an access exclusive lock briefly, and if it waits behind a long transaction, every new query queues behind it. Setting lock_timeout to a few seconds makes it fail fast instead. CREATE INDEX CONCURRENTLY avoids blocking writes. MySQL has online DDL and tools such as gh-ost and pt-online-schema-change that copy tables in the background. Test migrations against production-sized data.

**Fix now.** Cancel the migration. Requests recover as the lock is released.

**Fix for good.** Use online migration patterns: add columns without defaults that rewrite, build indexes concurrently, set a short lock timeout and retry. Separate migrations from app deploys. Use expand and contract so each step is small and compatible.

**Trade-offs.** Online migrations take longer and need more steps. They avoid the outage, which is the point.

> **Say it in an interview.** I treat schema changes as risky deploys. I set lock timeouts, build indexes concurrently, run migrations separately from the app and use expand and contract.

<a id="backfill-overloads-primary"></a>
### A data backfill overloads the primary database

*Runnable.* Failure: A backfill updates millions of rows as fast as it can. Fix: Throttle the backfill in small batches with pauses.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A data migration script run at full speed. | No rate limit or feedback loop on bulk writes to a shared database. | Bulk jobs need brakes that react to the health of the system. |

**In plain words.** A backfill fills in data for old rows, for example a new column. If you try to update millions of rows at once, the database spends all its effort on that and has nothing left for your users. Doing it in small bites with breaks lets users keep working.

**Step by step.**

1. A new column is added and needs values for old rows.
2. An engineer writes a script that updates all rows quickly.
3. The script runs during business hours.
4. Database CPU and I/O hit the limit.
5. Replicas fall behind and user requests slow down.
6. On-call kills the script and the team rewrites it with throttling.

**Key terms.** Backfill: Filling data for existing rows after a schema change. Replica lag: How far a replica is behind the primary. Resumable: Able to stop and continue from where it left off.

**What you see.** Latency rises across the whole app. Database CPU and I/O are at the limit. A one-off script to fill a new column started an hour ago.

**Why it happens.** A backfill that updates rows in huge batches competes with production traffic for CPU, I/O, locks and replication. Replicas fall behind. Users wait. Because it is a one-off script, it often runs with no rate limit and no monitoring.

**How to confirm it.** Top queries show the backfill. Database load jumps when the script starts. Replica lag grows.

**Going deeper (advanced).** Batch by primary key range, not by offset, so each batch is cheap. Commit each batch so locks and transaction logs stay small. A controller that adjusts batch size based on replica lag keeps the impact bounded. Long transactions also block vacuum in PostgreSQL and bloat tables, so short transactions help twice.

**Fix now.** Pause or kill the backfill.

**Fix for good.** Run backfills in small batches with a pause between, and stop automatically if latency or replica lag rises. Run them off-peak. Make them resumable so stopping is cheap.

**Trade-offs.** Throttled backfills take much longer. Start earlier and plan for days, not minutes.

> **Say it in an interview.** A backfill is production load. I batch it, throttle it on replica lag and latency, and make it resumable so it can always stop safely.

<a id="blue-green-shared-db"></a>
### Blue/green deploy with one shared database

*Runnable.* Failure: Green migrates the shared schema while blue still serves traffic. Fix: Make schema changes compatible with both colours.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A migration run as part of the green deploy. | The shared database was treated as if it belonged to one colour. | Two copies of the app still means one copy of the data. |

**In plain words.** Blue/green means running two copies of your app, one live and one idle. You update the idle one and switch traffic to it. If something goes wrong, you switch back. That works for the app, but both copies usually use the same database. If the new copy changes the database, the old copy may stop working.

**Step by step.**

1. Blue serves traffic and green is idle.
2. Green is deployed with a new version and a migration.
3. The migration changes the shared schema.
4. Blue starts failing because the schema no longer matches.
5. The team switches to green, which has a bug.
6. Switching back to blue fails too.
7. The team adopts compatible schema changes for both colours.

**Key terms.** Blue/green deploy: Two environments, one live and one idle, swapped on release. Shared state: Data used by more than one version or service. Cutover: The moment traffic moves from one environment to another.

**What you see.** The team switches traffic from blue to green. Moments before, the green migration ran and blue started failing. Switching back to blue does not help.

**Why it happens.** Blue/green promises instant rollback by keeping the old environment ready. But both colours usually share one database. A migration for green changes the schema under blue. Blue is no longer a safe fallback.

**How to confirm it.** Errors on the idle or old colour right after a migration. Schema versions that only match one colour.

**Going deeper (advanced).** The same applies to queues, caches and external APIs that both colours use. Message formats must be readable by both versions. Caches may hold objects in a format only one colour understands. Treat everything outside the stateless app as shared and design changes to it for both colours at once.

**Fix now.** Roll forward on green, or restore the schema change if possible.

**Fix for good.** Treat the database as shared state that both colours must support. Use expand and contract so the schema works for both. Run migrations as their own step before the switch.

**Trade-offs.** This removes some of the simplicity that made blue/green attractive. The alternative, a database per colour, needs data sync and is much harder.

> **Say it in an interview.** Blue/green gives fast rollback for stateless parts only. The shared database must stay compatible with both colours, so I use expand and contract.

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

---

## Infrastructure as code

<a id="terraform-state-drift"></a>
### Real infrastructure drifts away from the Terraform code

*Runnable.* Failure: Console changes leave the real infrastructure different from the code. Fix: Scheduled drift detection with alerts.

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

<a id="terraform-state-lock"></a>
### A stuck state lock blocks every infrastructure change

*Runnable.* Failure: A crashed apply left the Terraform state locked. Fix: Lock timeouts, a runbook and owned state.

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
6. Someone confirms the old job is dead and unlocks.
7. The team writes a runbook and splits the state.

**Key terms.** State file: Terraform's record of the resources it manages. State lock: A lock that stops two runs from changing state at once. Force-unlock: Removing a lock by hand, safe only when the holder is gone.

**What you see.** Every plan and apply fails with 'error acquiring the state lock'. An urgent infrastructure fix cannot be applied.

**Why it happens.** Terraform locks the state while it works so two runs do not corrupt it. If a run crashes or a runner is killed, the lock may stay. Everyone else waits. People are rightly scared to force-unlock, because if the other run is still alive, state can be corrupted.

**How to confirm it.** Lock errors that name the lock ID, who holds it and when. The holding run is no longer active in CI.

**Going deeper (advanced).** Remote backends such as S3 with a lock table, or a managed backend, hold the lock. Large monolithic states make lock contention and blast radius worse, so split by service and environment. Tools such as Atlantis or managed runners serialise runs per workspace, which removes most lock fights and gives each lock a visible owner.

**Fix now.** Confirm the holding run is dead, then force-unlock with the lock ID. Run a plan to check state is sane.

**Fix for good.** Run Terraform only from CI, not laptops, so every lock has a traceable owner. Set lock timeouts so runs wait a bit instead of failing at once. Write a runbook for stuck locks. Split large states so one lock blocks less.

**Trade-offs.** Force-unlock is dangerous if used casually. The runbook must include checking that the holder is gone.

> **Say it in an interview.** A state lock protects you from corruption, so a stuck one is a safety feature in the wrong place. I run Terraform from CI so locks have owners, keep a runbook for unlocks and split state to shrink the blast radius.

<a id="plan-replaces-resource"></a>
### A small change in the plan means destroy and recreate

*Runnable.* Failure: Renaming one attribute forces the database to be replaced. Fix: Plan review with a guard that blocks destroy or replace.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change to an attribute that cannot be updated in place. | Plans were reviewed by eye and nothing machine-checked destructive actions. | Read the plan for what it removes, not just what it adds. |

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

<a id="module-upgrade-defaults"></a>
### A module upgrade quietly changes a default

*Runnable.* Failure: A floating module version changes a default setting. Fix: Pin module and provider versions and read changelogs.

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

<a id="manual-hotfix-overwritten"></a>
### The next apply overwrites last night's manual hotfix

*Runnable.* Failure: An emergency console fix is reverted by a routine apply. Fix: Detect drift and codify every emergency change.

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

<a id="count-index-shift"></a>
### Removing one item from a list recreates everything after it

*Runnable.* Failure: Resources indexed by position shift when an item is removed. Fix: Use for_each with stable keys instead of count.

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

<a id="destroy-wrong-workspace"></a>
### Destroy runs in the production workspace by mistake

*Runnable.* Failure: A cleanup meant for a test workspace targets prod. Fix: Policy as code that blocks destroy in prod.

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

<a id="secrets-in-state"></a>
### Secrets sit in plain text in the Terraform state

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A security review or a leak of the state bucket. | State was treated as ordinary config with broad read access. | Know where your secrets really live, not just where you meant to put them. |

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

---

## GitOps and Kubernetes delivery

<a id="gitops-broken-manifest"></a>
### GitOps syncs a broken manifest to every cluster at once

*Runnable.* Failure: A bad change in the shared base syncs to all clusters. Fix: Sync one cluster first, check health, then the rest.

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

<a id="helm-values-drift"></a>
### Helm values in prod drift from staging

*Runnable.* Failure: Prod has extra values nobody remembers adding. Fix: One chart, one values base, small explicit overlays.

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

<a id="admission-webhook-blocks-deploys"></a>
### A failing admission webhook blocks every deploy

*Runnable.* Failure: The policy webhook is down and set to fail closed. Fix: Fail open for non-critical webhooks, with a short timeout.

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

<a id="crd-upgrade-ordering"></a>
### Custom resources are applied before their CRD exists

*Runnable.* Failure: Manifests using a new CRD version sync before the CRD. Fix: Apply CRDs in an earlier wave than their users.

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

<a id="k8s-upgrade-removed-api"></a>
### A cluster upgrade removes an API your manifests still use

*Runnable.* Failure: The upgraded cluster no longer serves an old API version. Fix: Scan for deprecated APIs and migrate before upgrading.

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

<a id="standby-cluster-drift"></a>
### The standby cluster has drifted from active

*Runnable.* Failure: Traffic fails over to a standby with old images and config. Fix: Deploy every change to standby too and test it.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A failover to the standby cluster. | Deploys and config changes targeted only the active cluster. | Untested failover is a plan, not a capability. |

**In plain words.** Some teams run a second copy of their system, ready to take over if the first fails. If updates only go to the first copy, the second one gets old. When you finally need it, it is not the same system anymore, and it breaks.

**Step by step.**

1. The team runs an active cluster and a standby cluster.
2. Urgent deploys go only to active to save time.
3. Config tweaks are made only where the traffic is.
4. Weeks pass and standby falls far behind.
5. Active has a problem and traffic fails over.
6. Standby fails because it runs old versions.
7. The team syncs both clusters on every deploy.

**Key terms.** Active and standby: One cluster serves traffic, another waits to take over. Version skew: Different versions running in places that should match. Failover: Moving traffic from a failed system to a backup.

**What you see.** The active cluster has a problem, so traffic moves to the standby. The standby runs images and config from weeks ago and fails in new ways.

**Why it happens.** Standby clusters get less attention. Deploys sometimes go only to active. Config tweaks are made where the traffic is. Over weeks, standby becomes a different system. It is only tested when it is needed.

**How to confirm it.** Diff image tags and config between active and standby. Track the last successful deploy time per cluster.

**Going deeper (advanced).** Blue/green clusters behave the same way. The idle colour must get every change, including secrets and CRDs. A scheduled job that diffs image tags across clusters and opens a sync pull request is a simple control. Better still, use the same GitOps source for both, with only explicit differences in an overlay.

**Fix now.** Move traffic back if active is usable. Otherwise deploy current versions to standby before shifting more traffic.

**Fix for good.** Deploy every change to all clusters, active and standby, through the same pipeline. Alert on version skew between them. Send a small share of real traffic to standby or switch roles regularly.

**Trade-offs.** Keeping standby current costs deploy time and some capacity. A standby you cannot trust is worse than none, because it gives false confidence.

> **Say it in an interview.** A standby is only a standby if it is current and tested. I deploy to it every time, alert on skew and switch roles regularly.

<a id="kustomize-overlay-mistake"></a>
### A kustomize patch silently applies to the wrong objects

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A patch with a target broader than intended. | Reviewers saw the patch, not its effect on rendered manifests. | Review the output, not just the instructions. |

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

> **Say it in an interview.** Kustomize is easy to get wrong because the result is not in the diff. I render overlays in CI and review the rendered diff, not just the patch.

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

---

## Config and secrets

<a id="config-push-everywhere"></a>
### A config change goes everywhere at once

*Runnable.* Failure: A bad config value is pushed to every server in seconds. Fix: Validate config and roll it out in stages like code.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A config push with a wrong or malformed value. | Config had a global, instant delivery path with none of the checks that code deploys had. | Every path to production needs a canary, not just the code path. |

**In plain words.** Config is the set of settings that tell software how to behave. Teams often change config without a full deploy, so it is fast. But fast and global means a mistake reaches every server at once. Rolling config out step by step, and checking it first, gives the same protection code gets.

**Step by step.**

1. A team has careful canaries for code deploys.
2. Config is pushed through a separate fast system.
3. An engineer changes a value with a typo.
4. The fast system sends it to every server within seconds.
5. Every server fails to handle the bad value.
6. Code rollback does nothing because the code did not change.
7. The config is reverted and staged config rollout is added.

**Key terms.** Config: Settings that change behaviour without changing code. Last known good: The most recent config that worked, kept as a fallback. Ring rollout: Releasing to growing groups in order.

**What you see.** Code deploys go through a canary, but this outage came from a config change. It reached every server in seconds and the canary never saw it.

**Why it happens.** Many systems push config through a separate, fast path so changes take effect quickly. That path often skips the tests, canaries and staged rollout that code gets. A wrong value, a malformed file or an unexpected size reaches the whole fleet before anyone can react. App rollback does not help because the app did not change.

**How to confirm it.** The outage starts at the time of a config change, not a deploy. Config service audit logs show the push. Code deploy history shows nothing.

**Going deeper (advanced).** Many of the largest public outages were config or data pushes rather than code: global WAF rules, feature files, policy data and content updates. Common fixes in their post-mortems were staged rollout, stronger validation, size limits and safer parsing that fails closed to the old config instead of crashing. Separate config schema changes from value changes, and test new config against the running binary before pushing.

**Fix now.** Revert the config to the last known good version. If the config service is part of the problem, use the local cached copy.

**Fix for good.** Treat config as code. Validate schema, size and meaning in a pipeline. Roll out config in rings with health checks between them. Keep a last known good copy on every server and fall back to it if a new one fails to load.

**Trade-offs.** Staged config is slower, which hurts when config is used for urgent changes like blocking an attacker. Keep a separate, audited fast path for those few cases.

> **Say it in an interview.** Config is production code with a faster deploy path, so it needs the same guardrails. I validate it, roll it out in rings and keep a last known good fallback on every node.

<a id="secret-rotation-breaks-clients"></a>
### A secret rotation breaks every client

*Runnable.* Failure: The old password stops working the moment the new one is set. Fix: Overlap old and new secrets and reload clients.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A scheduled secret rotation. | Rotation cut over instantly and clients could not reload secrets at runtime. | Never remove the old key until you know nobody holds it. |

**In plain words.** Changing passwords regularly is good security. But if you change the lock before handing out new keys, everyone is locked out. Safe rotation means both old and new keys work for a while, everyone switches to the new key, and only then the old one is retired.

**Step by step.**

1. A rotation job creates a new database password.
2. It immediately disables the old one.
3. Running apps still use the old password from startup.
4. New connections fail authentication.
5. Services fail until they are restarted one by one.
6. The team changes rotation to overlap the two passwords.

**Key terms.** Rotation: Replacing a credential with a new one on a schedule. Overlap window: A period when old and new credentials both work. Hot reload: Loading new config or secrets without restarting.

**What you see.** A scheduled rotation runs. Half the services start failing authentication to the database. Restarting them fixes it one by one.

**Why it happens.** If a rotation disables the old secret as soon as the new one exists, every client still holding the old one fails. Apps that read secrets only at startup do not see the new value until they restart.

**How to confirm it.** Authentication errors that start at the rotation time. Services that recover only after a restart.

**Going deeper (advanced).** Many databases support two active passwords per user or two users that alternate. Secret managers with rotation lambdas can follow a create, set, test, finish flow. CSI secret store drivers and sidecars can refresh mounted secrets, but the app must re-read them. Connection pools may hold old connections that keep working, which hides the problem until they recycle.

**Fix now.** Re-enable the old secret if possible, or roll restart the clients.

**Fix for good.** Rotate with an overlap: create the new secret, roll clients to it, confirm, then disable the old one. Make apps reload secrets without restart. Monitor which credential each client uses.

**Trade-offs.** Overlap means two valid secrets for a while. Keep the window short and audited.

> **Say it in an interview.** Rotation is a deploy. I overlap old and new credentials, roll clients, confirm nobody uses the old one and only then disable it.

<a id="expired-ci-credentials"></a>
### A long-lived CI credential expires and nothing deploys

*Runnable.* Failure: The deploy key created two years ago reaches its expiry date. Fix: Short-lived OIDC credentials issued per job.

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

<a id="expired-cert-pipeline"></a>
### An expired certificate stops the pipeline

*Runnable.* Failure: The internal artifact server's TLS certificate expires. Fix: Automated renewal with expiry alerts.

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

**Trade-offs.** Automated renewal can fail silently too. Monitor the expiry date, not just the renewal job.

> **Say it in an interview.** Certificate expiry is a scheduled outage. I automate renewal, alert on days left from outside and keep an inventory.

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

---

## Environments

<a id="staging-not-like-prod"></a>
### Staging does not look like prod

*Runnable.* Failure: Staging runs different versions, data and settings from prod. Fix: Build staging from the same code, values and versions.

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

**Fix for good.** Build every environment from the same code and values with only small, explicit overlays. Keep versions in sync. Use production-like data volumes, anonymised. Test failure modes, not just happy paths.

**Trade-offs.** A full copy of prod is expensive. Match what matters for risk: versions, config, topology and data shape. Scale can be smaller if you test performance separately.

> **Say it in an interview.** Staging is a prediction tool. I keep it built from the same code and versions as prod, with known small differences, and I track which incidents it missed.

<a id="shared-staging-contention"></a>
### One shared staging environment for twenty teams

*Runnable.* Failure: Teams queue for one staging and break it for each other. Fix: Ephemeral environments per change.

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

---

## Delivery observability

<a id="deploy-without-markers"></a>
### Nobody can tell which deploy broke prod

*Runnable.* Failure: Errors rise and there is no record of what changed. Fix: Deploy markers on dashboards and a change log tied to alerts.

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

**Going deeper (advanced).** Tag metrics with version so a canary comparison and a post-deploy regression are a group-by away. Correlate change events with alert start times automatically and show the top suspects in the alert itself. Include changes made by automation, such as autoscalers and controllers, not just humans.

**Fix now.** Ask in chat who changed what and roll back the most likely change.

**Fix for good.** Send an event for every deploy, config change, flag change and infrastructure apply to your observability tool. Show them as markers on dashboards. Add the version to every metric and log so errors can be grouped by version.

**Trade-offs.** Change events from many tools need some plumbing and a common format. It pays back on the first incident.

> **Say it in an interview.** Most incidents follow a change, so 'what changed' must be one query. I send every deploy, config, flag and infra change as an event and tag telemetry with the version.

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

**Key terms.** Smoke test: A quick check that the most basic functions work. Synthetic transaction: An automated user journey run against production. Bake window: Time spent watching a release before declaring it done.

**What you see.** The pipeline shows every step green. Pods are running. Users cannot log in.

**Why it happens.** Pipelines usually check that the deploy ran, not that the service works. A pod that starts and passes a shallow probe can still fail every real request. Without a post-deploy check of user-facing behaviour, the pipeline declares success while users fail.

**How to confirm it.** Compare pipeline success with error rate and synthetic checks after deploys. Green pipelines followed by incidents are the pattern.

**Going deeper (advanced).** Post-deploy checks belong in the same tool that does rollback, so failure leads to action automatically. Run synthetic checks from outside your network to catch DNS, CDN and certificate problems. Tag synthetic traffic so it does not pollute business metrics.

**Fix now.** Roll back and add a smoke test for the broken path.

**Fix for good.** Add post-deploy verification: synthetic transactions for key journeys and SLI checks over a bake window. Fail and roll back the deploy if they fail.

**Trade-offs.** Synthetic checks need upkeep and test accounts. Keep them few and focused on the most important journeys.

> **Say it in an interview.** A green pipeline means the deploy ran, not that it works. I verify releases with synthetic journeys and SLI checks before calling them done.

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

---

## Process and culture

<a id="cab-vs-guardrails"></a>
### A weekly change board approves every deploy

*Runnable.* Failure: Every change waits for a weekly change advisory board. Fix: Automated guardrails approve standard changes.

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

<a id="golden-paths"></a>
### Every team builds its own pipeline from scratch

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new service needs to go to production. | No shared, supported starting point for new services. | Make the safe, standard way the fastest way to start. |

**In plain words.** A golden path is a ready-made road for a common journey. Instead of every team figuring out how to build, test, deploy and monitor a new service, they start from a template that already does it well. They can leave the road if they really need to.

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

<a id="blameless-failed-deploy"></a>
### After a failed deploy, the engineer is blamed

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A deploy that caused an outage. | The culture treated human error as a cause instead of a symptom. | Human error is where the investigation starts, not where it ends. |

**In plain words.** When something breaks, it is tempting to find who did it. But if people are blamed, they hide mistakes and avoid risk. A blameless review asks what made the mistake easy to make and fixes that, so the next person does not make it either.

**Step by step.**

1. A deploy causes an outage.
2. The review names the engineer as the root cause.
3. The engineer is reprimanded.
4. Others start avoiding deploys.
5. Releases get bigger and riskier.
6. A new leader changes reviews to focus on system conditions.

**Key terms.** Blameless review: A post-incident review focused on systems, not individuals. Near-miss: An event that could have caused harm but did not. Follow-up: A change agreed in a review to prevent repeats.

**What you see.** A bad deploy caused an outage. The review focused on who pushed the button. Since then, people avoid deploying and hide mistakes.

**Why it happens.** Blame teaches people to protect themselves, not the system. Engineers deploy less, batch more and report less. The real causes, such as missing tests, weak canaries or confusing tools, stay in place.

**How to confirm it.** Review documents that name individuals as root cause. Falling deploy frequency after incidents. Fewer near-misses reported.

**Going deeper (advanced).** Safety science, for example the work of Sidney Dekker, argues that human error is a symptom of deeper trouble. Good reviews map the timeline, the information people had and the pressures they faced. Measure whether follow-ups get done, because a review without completed follow-ups teaches that reviews are theatre.

**Fix now.** Reframe the review on how the system allowed the failure.

**Fix for good.** Run blameless reviews focused on conditions and decisions. Ask why the action made sense at the time. Track follow-ups that change the system.

**Trade-offs.** Blameless does not mean no accountability. People are accountable for learning and fixing, not for being punished.

> **Say it in an interview.** If a single person can break prod with one deploy, the system is the problem. I run blameless reviews that ask how the system let it happen and fix those conditions.

<a id="you-build-it-you-run-it"></a>
### Developers throw releases over the wall to ops

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A repeat incident with no fix from the owning team. | Building and running were split, so the builders never felt the cost of their choices. | The fastest feedback comes from being paged by your own code. |

**In plain words.** If the team that writes the code never deals with problems at night, they may never learn what hurts. When teams run what they build, they quickly fix the things that wake them up, and the software gets better.

**Step by step.**

1. Developers release and hand over to an ops team.
2. Ops is paged for an issue in the new code.
3. Ops restarts the service as a workaround.
4. The issue repeats every week.
5. Developers never hear about it.
6. The company moves to team ownership with on-call.

**Key terms.** You build it, you run it: The idea that a team runs its own software in production. On-call: Being responsible for responding to alerts outside normal hours. Escalation path: Who gets called next if the first responder cannot fix it.

**What you see.** Developers ship and move on. Ops gets paged at night for issues they cannot fix and do not understand. The same bugs return again and again.

**Why it happens.** When the people who build software do not run it, they do not feel its operational pain. Feedback is slow and distorted. Ops becomes a buffer that hides problems from those who could fix them.

**How to confirm it.** Who gets paged for each service. Repeat incidents for the same cause. Hand-off tickets between dev and ops.

**Going deeper (advanced).** The phrase is often credited to an interview with Amazon's CTO in 2006. SRE models offer a middle path, where SRE teams share ownership with developers under an error budget agreement and can hand pages back if reliability falls. Either way, the people who can fix a problem should feel it.

**Fix now.** Put the service's developers on the escalation path for its pages.

**Fix for good.** Teams own their services in production, including on-call, with platform support. Give them the tools and time to make their services operable.

**Trade-offs.** On-call is a burden. Keep rotations healthy, pay for it fairly and fix noisy alerts so it stays sustainable.

> **Say it in an interview.** Owning what you ship closes the feedback loop. I put teams on call for their services, with a platform that makes that bearable and time to fix what hurts.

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

---

## Cost and scale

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

---

## AI-assisted delivery

<a id="ai-code-passes-review"></a>
### AI-generated code looks right and passes a quick review

*Runnable.* Failure: A large generated change merges after a skim review. Fix: Same tests, review depth and canary for generated code.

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

<a id="agent-broad-permissions"></a>
### A coding agent has admin rights to production

*Runnable.* Failure: An agent with admin credentials runs a destructive command. Fix: Least-privilege, short-lived credentials for agents.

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

**Key terms.** Agent: An AI system that takes actions, not just gives answers. Sandbox: An isolated environment with limited access. Human in the loop: Requiring a person to approve certain actions.

**What you see.** An AI agent asked to clean up test resources deletes production resources instead. It had the same admin credentials as the engineer who started it.

**Why it happens.** Agents act on instructions and context they may misread. If they run with broad, long-lived credentials, any misunderstanding can become a destructive action. The agent does not feel the risk the way a careful human does.

**How to confirm it.** Audit logs showing actions by agent sessions. Credentials available in agent environments.

**Going deeper (advanced).** Treat agent actions like a pipeline: plan, review, apply. Tools can show the agent's planned commands and require approval for those matching destructive patterns. Audit agent sessions with their own identity so actions are traceable. Rate limit and scope cloud permissions by tag or account.

**Fix now.** Revoke the agent's credentials and restore from backups.

**Fix for good.** Give agents their own identities with least privilege and short-lived credentials. Require human approval for destructive or production actions. Run agents in sandboxes with no prod access by default.

**Trade-offs.** Tight limits make agents less autonomous. Start narrow and widen with evidence.

> **Say it in an interview.** An agent is a new kind of identity. I give it its own least-privilege, short-lived credentials, block destructive prod actions without approval and sandbox it by default.

<a id="prompt-injected-pipeline"></a>
### A prompt injection in an issue makes the CI agent leak secrets

*Runnable.* Failure: An agent in CI reads attacker text and follows it. Fix: Sandbox agents: no secrets, no open network, scoped tools.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An attacker posts text with hidden instructions. | An agent processed untrusted input while holding secrets and powerful tools. | Never combine untrusted input, private data and the ability to act in one agent. |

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

---

## Famous public incidents

<a id="knight-capital-2012"></a>
### Knight Capital 2012: one server missed in a deploy

*Runnable.* Failure: Seven of eight servers get new code, one keeps old code that reacts to a reused flag. Fix: Verify every server runs the new version before enabling the flag.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manual deploy that skipped one of eight servers, followed by turning on a reused flag. | Manual deploys with no fleet-wide verification, dead code left in production and a flag reused for a new meaning. | Check that the deploy happened everywhere and delete code you no longer use. |

**In plain words.** Knight Capital was a big trading firm. It updated software on eight servers but one was missed. The new software reused an old switch. When the switch was turned on, the forgotten server ran an old, retired program that started trading wildly. The SEC later fined the firm and described what went wrong.

**Step by step.**

1. Knight prepared new code for its order routing system.
2. A technician deployed it to seven of eight servers.
3. The new code reused a flag that used to activate old logic.
4. On the market open, the flag was turned on.
5. The eighth server ran the old logic and sent unintended orders.
6. Staff struggled to find and stop the cause.
7. The losses were large enough to threaten the firm.

**Key terms.** Partial deploy: A deploy that reached only some servers. Dead code: Code that should no longer run but is still present. Kill switch: A control that stops a behaviour immediately.

**What you see.** Soon after the market opened, one trading system began sending a flood of unintended orders. The firm could not stop it quickly and lost a very large amount of money in under an hour.

**Why it happens.** According to the SEC order, Knight deployed new code to its order router servers but a technician did not copy it to one of the eight servers. The new code reused a flag that had once activated an old, retired function. On the server with the old code, the flag woke that function up, and it sent orders without the checks that should have limited it. There was no automated check that all servers ran the same version and no written deploy procedure that required one.

**How to confirm it.** In hindsight: compare versions across all servers after a deploy. Alerts on order volume per server would have shown one server behaving very differently from the others.

**Going deeper (advanced).** The SEC order describes the firm's lack of written procedures for deploys and for incident response, as well as missing risk controls. The engineering lessons are version skew safety, removing dead code, never repurposing flags and having automated pre-trade or pre-action limits that do not depend on the code under change. Feature activation should be separate from code rollout and gated on verification.

**Fix now.** Turn off the new feature everywhere and isolate the server with the wrong version. In this case, early attempts to fix it made things worse according to the SEC order.

**Fix for good.** Automated deploys with a fleet-wide version check. Never reuse flags for new meanings. Delete dead code. Add kill switches and risk limits that work independently of the code being deployed.

**Trade-offs.** Verification steps and kill switches add work to every release. The cost of not having them can be the business itself.

> **Say it in an interview.** Knight Capital is the classic partial-deploy failure. Mixed versions plus a reused flag woke up dead code. I verify versions across the fleet before enabling anything, never reuse flags and keep an independent kill switch.

Sources: <https://www.sec.gov/news/press-release/2013-222>

<a id="gitlab-2017"></a>
### GitLab 2017: a database directory deleted on the wrong server

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A delete command run on the primary instead of the secondary during late-night recovery work. | Manual destructive operations on prod plus backups that had silently failed and were never restore-tested. | A backup you have not restored is not a backup. |

**In plain words.** GitLab had trouble with its database copies one night. A tired engineer meant to clear out a broken copy but cleared the main one instead. When the team went to restore, most backups turned out not to work. They recovered from an older copy and lost some hours of data.

**Step by step.**

1. Database replication was falling behind under load.
2. An engineer worked late to rebuild the secondary.
3. They ran a delete command in a terminal connected to the primary.
4. Production data was removed.
5. The team found regular backups had been failing.
6. They restored from a staging copy several hours old.
7. GitLab published a detailed post-mortem and fixed its backup process.

**Key terms.** Primary and secondary: The main database and its copy. Restore test: Actually restoring a backup to prove it works. Silent failure: A failure that produces no alert.

**What you see.** During work on database replication, production data was deleted. The team then found that several of their backup methods were not working. Some hours of data were lost.

**Why it happens.** GitLab's post-mortem describes an engineer working late on replication problems who ran a delete command on the primary database server, believing it was the secondary. When they turned to backups, regular database dumps had been failing silently, and other methods were not usable. They restored from a staging copy that happened to be several hours old.

**How to confirm it.** Backups need restore tests and alerts when they fail. Shell prompts that clearly show the host and its role reduce wrong-server mistakes.

**Going deeper (advanced).** The post-mortem lists several backup methods and why each did not help, which is a useful checklist for any team. It also shows the value of transparency during an incident. Engineering fixes include delayed replicas, restore drills, alerting on backup job outcome and size, and making destructive commands require explicit host confirmation.

**Fix now.** Stop all writes, find the newest usable copy and restore from it. GitLab also live streamed the recovery.

**Fix for good.** Test restores regularly and alert on backup failures. Make the role of each server obvious in prompts. Avoid manual destructive commands on production databases. Use tooling that requires confirmation of the target.

**Trade-offs.** Restore testing costs time and storage. Without it, backups are only hope.

> **Say it in an interview.** GitLab 2017 shows two lessons. Humans will run the right command on the wrong host, and backups that are never restored may not exist. I make roles visible, avoid manual destructive commands and test restores on a schedule.

Sources: <https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/>

<a id="aws-s3-2017"></a>
### AWS S3 2017: a playbook command with a wrong input

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A mistyped input to a capacity removal command. | The tool allowed a large removal in one step with no minimum capacity safeguard. | Guard tools against big mistakes, not just against bad actors. |

**In plain words.** Engineers at AWS followed a normal procedure to take a few servers out of service. A typo in the command took out many more, including ones that core parts of S3 needed. Restarting those parts took hours. Many websites that relied on S3 went down with it.

**Step by step.**

1. The S3 team was debugging a billing system issue.
2. An engineer ran a playbook command to remove a few servers.
3. One input was wrong and many more servers were removed.
4. Core S3 subsystems lost the capacity they needed.
5. They had to be fully restarted.
6. The restart took longer than expected at that scale.
7. AWS added safeguards to the tool afterwards.

**Key terms.** Playbook: A written procedure for an operational task. Capacity removal: Taking servers out of service. Safeguard: A check that blocks dangerous actions.

**What you see.** Amazon S3 in one large region became unavailable for hours. Many services and websites that depended on it failed, including parts of AWS itself.

**Why it happens.** AWS's summary says an authorized team member ran a command from an established playbook to remove a small number of servers. One input was entered incorrectly and a larger set was removed, including servers that supported important S3 subsystems. Those subsystems needed a full restart, which took longer than expected at that scale.

**How to confirm it.** Tools should show the scope of a removal before running it and refuse to drop capacity below safe levels.

**Going deeper (advanced).** The same pattern appears in IaC: a destroy in the wrong workspace or a plan that removes more than intended. Defences are the same: preview the scope, rate limit destructive changes, enforce minimums and use policy as code. AWS also noted that some subsystems had not been fully restarted in years, so their restart time was unknown. Practise restarts.

**Fix now.** Restart the affected subsystems and bring capacity back.

**Fix for good.** AWS said it changed the tool to remove capacity more slowly and to block removal below a minimum. It also reviewed other tools for similar risks and worked on faster recovery for the subsystems.

**Trade-offs.** Slower, guarded tools are less convenient for operators. They turn a typo into a small event instead of a big one.

> **Say it in an interview.** The S3 2017 outage came from a correct procedure with a wrong input. The fix was in the tool: rate limits and minimum capacity guards. I build tools so a typo cannot remove too much at once.

Sources: <https://aws.amazon.com/message/41926/>

<a id="cloudflare-2019-regex"></a>
### Cloudflare 2019: a WAF rule deployed everywhere at once

*Runnable.* Failure: A new firewall rule with a costly regex goes global in seconds. Fix: Stage rule rollouts like code, with CPU checks.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Deployment of a new WAF rule with a costly regular expression. | Rules shipped globally in one step through a fast path with no performance guard. | Fast global paths need the strongest safety checks, not the weakest. |

**In plain words.** Cloudflare protects websites with firewall rules. A new rule contained a search pattern that, for some inputs, takes a huge amount of computing time. The rule was sent to every machine worldwide at once, and every machine got stuck working on it. Websites behind Cloudflare showed errors until the rule was turned off.

**Step by step.**

1. Engineers wrote a new WAF rule to block an attack pattern.
2. The rule used a regular expression with heavy backtracking.
3. Rules were deployed globally in one step.
4. CPU on HTTP machines everywhere went to full use.
5. Customer sites returned errors.
6. A global WAF kill switch restored traffic.
7. Cloudflare added staged rule rollout and a safer regex engine.

**Key terms.** WAF: Web application firewall, which filters HTTP requests. Regex backtracking: When a regex engine tries many paths and uses a lot of CPU. Global deploy: A change sent to every location at once.

**What you see.** Cloudflare's network returned errors globally for a short time. CPU on the machines that handle HTTP traffic was at full use.

**Why it happens.** Cloudflare's post-mortem explains that a new WAF managed rule contained a regular expression that caused heavy backtracking. WAF rules were deployed globally in one step through a fast path, because quick deployment of rules matters for security. The rule used all available CPU everywhere at once.

**How to confirm it.** CPU at 100 percent across the edge right after a rule deploy. A global kill for the WAF brought traffic back.

**Going deeper (advanced).** Regex engines like RE2 or Rust's regex guarantee linear time by avoiding backtracking features. Rule systems can measure per-rule CPU and disable expensive rules automatically. The general lesson repeats across later incidents: control planes and config systems need the same progressive rollout as code, plus resource limits on whatever they push.

**Fix now.** Cloudflare used a global kill switch for the WAF managed rules and then removed the rule.

**Fix for good.** Per the post-mortem: staged rollout for rule changes, a regex engine with run-time guarantees, CPU protection for rules and better testing of rule performance.

**Trade-offs.** Staged rule rollout slows down urgent security rules. Keep a fast path but protect it with resource limits.

> **Say it in an interview.** Cloudflare 2019 is a config path that bypassed staged rollout. One rule with a backtracking regex took global CPU. I stage config and rules like code and use engines with guaranteed run time.

Sources: <https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019>

<a id="facebook-2021"></a>
### Facebook 2021: a maintenance command took down the backbone

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A command during routine backbone maintenance. | An audit tool bug let a dangerous command run, and recovery paths shared fate with the network that failed. | Your safety checks and your recovery paths must not fail together with production. |

**In plain words.** Facebook's data centres are linked by a private network called the backbone. During maintenance, a command meant to check capacity cut the backbone instead. A safety tool should have blocked it but had a bug. Facebook's sites disappeared from the internet, and engineers also lost easy access to the tools they needed to fix it.

**Step by step.**

1. Engineers ran a routine command to assess backbone capacity.
2. The command unintentionally disconnected backbone links.
3. An audit tool failed to stop it because of a bug.
4. DNS servers withdrew their routes from the internet.
5. Facebook services became unreachable worldwide.
6. Internal tools were also affected, slowing the fix.
7. Engineers restored the network on site and brought traffic back in steps.

**Key terms.** Backbone: The main network linking data centres. BGP: The protocol networks use to announce routes to each other. Out-of-band access: A separate path to manage systems when the main network is down.

**What you see.** Facebook, Instagram and WhatsApp were unreachable for hours. Engineers had trouble reaching the data centres and internal tools to fix it.

**Why it happens.** Facebook's engineering post says a command issued during routine maintenance, meant to assess backbone capacity, unintentionally took down backbone connections. An audit tool that should have stopped the command had a bug. With the backbone down, DNS servers withdrew their BGP routes, so the services vanished from the internet. Internal tools relied on the same network, which slowed recovery.

**How to confirm it.** Global loss of reachability. BGP route withdrawals seen by outside observers.

**Going deeper (advanced).** This is a delivery lesson as much as a network one: the change validator is part of the pipeline and needs its own tests. Self-protective behaviour, DNS servers withdrawing routes when they lost the backbone, was correct in isolation and harmful in combination. Recovery planning should include power and load effects of turning everything back on at once.

**Fix now.** Engineers went on site to data centres to restore the network, then brought traffic back carefully.

**Fix for good.** Better audit tooling, tested out-of-band access and recovery practice. The post also discussed bringing load back gradually to avoid power and capacity surges.

**Trade-offs.** Out-of-band access is more infrastructure to secure and maintain. Without it, an outage can lock you out of your own fix.

> **Say it in an interview.** Facebook 2021 shows a change validator with a bug and recovery tools that depended on the system that failed. I make sure safety checks are tested and that break-glass access does not share fate with production.

Sources: <https://engineering.fb.com/2021/10/05/networking-traffic/outage/>

<a id="atlassian-2022"></a>
### Atlassian 2022: a cleanup script deleted customer sites

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A deletion script run with a list of the wrong kind of IDs. | Bulk destructive operations without input validation, staged execution or soft delete, and no tooling for mass restore. | Bulk scripts are deploys. Give them dry runs, small batches and an undo. |

**In plain words.** Atlassian wanted to remove an old app from customer sites. The cleanup script was given the wrong list, the site IDs instead of the app IDs. It deleted entire customer sites. Atlassian had backups, but restoring many sites at once was slow, so some customers waited about two weeks.

**Step by step.**

1. A team planned to delete a legacy app from many sites.
2. The list given to the script contained site IDs.
3. The script ran in a permanent delete mode.
4. Whole customer sites were deleted.
5. Restore tools were built for single sites, not many.
6. Engineers restored sites in batches over many days.
7. Atlassian published a detailed review with changes.

**Key terms.** Soft delete: Marking data as deleted while keeping it recoverable. Bulk operation: A change applied to many items at once. Dry run: Running a change in report-only mode.

**What you see.** Some Atlassian Cloud customers lost access to their sites. Recovery took up to about two weeks for some of them.

**Why it happens.** Atlassian's post-incident review explains that a script meant to delete a legacy app was given site IDs instead of app IDs. The script ran in a mode that deleted the whole sites. Restoring many sites at once was not something their tooling was built for, so recovery was slow.

**How to confirm it.** In hindsight: the input list should have been checked for the type of ID. A dry run or a small first batch would have shown the scope.

**Going deeper (advanced).** Scripts and one-off jobs often skip the pipeline that code goes through. Treat them as code: review, test in a lower environment, run a dry run, start with a tiny batch and watch. Make destructive APIs require the object type in the request so a wrong ID type fails fast.

**Fix now.** Atlassian restored sites from backups in batches and improved its restore automation during the incident.

**Fix for good.** Per the review: safer deletion with soft delete, verification of inputs, staged execution, and better tooling for restoring many sites at once. Also improved incident communication.

**Trade-offs.** Soft delete keeps data longer and costs storage. It turns permanent mistakes into reversible ones.

> **Say it in an interview.** Atlassian 2022 is a bulk operation with the wrong input and an irreversible mode. I validate inputs, run bulk changes in small batches with a dry run, prefer soft delete and practise mass restores.

Sources: <https://www.atlassian.com/engineering/post-incident-review-april-2022-outage>

<a id="reddit-2023-k8s-upgrade"></a>
### Reddit 2023: a Kubernetes upgrade broke cluster networking

*Runnable.* Failure: An upgrade removes something a networking component still selects on. Fix: Scan for removed APIs and labels and rehearse the upgrade.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A Kubernetes minor version upgrade. | A component depended on a node label the new version no longer set, and the cluster had no tested rollback path. | Upgrades are deploys of the platform. Rehearse them like any risky deploy. |

**In plain words.** Reddit upgraded the software that runs its servers, Kubernetes. The new version changed the name tag on some servers. A networking part was set to look for the old name tag, so it stopped working. Without networking, the site went down for hours.

**Step by step.**

1. Reddit upgraded a large, long-lived Kubernetes cluster.
2. The new version changed a node label.
3. A networking component selected nodes by the old label.
4. It no longer found the nodes it needed.
5. Pod networking broke across the cluster.
6. Rollback was not straightforward.
7. The team restored from backup and later published a detailed post.

**Key terms.** Node label: A tag on a Kubernetes node used for selection. Node selector: A rule that picks nodes by label. Upgrade rehearsal: Doing an upgrade on a test cluster first.

**What you see.** Reddit was down for several hours on Pi Day 2023. A Kubernetes cluster upgrade had broken networking in its main cluster.

**Why it happens.** Reddit's post explains that the upgrade changed a node label. A networking component's configuration selected nodes by the old label, so after the upgrade it found none, and pod networking failed. Rolling back the cluster was hard, and they restored from backup.

**How to confirm it.** Rehearsing the upgrade on a cluster shaped like prod, and scanning configuration for labels and APIs that the new version removes.

**Going deeper (advanced).** This is the less obvious upgrade risk. Removed APIs fail loudly at apply time, but changed labels and defaults fail at runtime. Diff the labels and annotations on nodes before and after an upgrade in a test cluster. Clusters built entirely from code can be replaced rather than upgraded in place, which makes rollback a traffic shift.

**Fix now.** Reddit restored the cluster from backup and brought services back.

**Fix for good.** Treat cluster upgrades as risky changes: read changelogs for removed labels and APIs, test on production-like clusters, and make rollback or restore a practised procedure.

**Trade-offs.** Upgrade rehearsals take time and spare clusters. Long-lived, hand-tuned clusters make each upgrade riskier, which argues for rebuilding clusters from code.

> **Say it in an interview.** Reddit's Pi Day outage came from a label renamed in an upgrade that a networking component still selected on. I scan for removed APIs and labels, rehearse upgrades on prod-like clusters and practise restores.

Sources: <https://www.reddit.com/r/RedditEng/comments/11xx5o0/>

<a id="datadog-2023"></a>
### Datadog 2023: an automatic OS update hit many nodes at once

*Runnable.* Failure: An automatic security update applies to most nodes together. Fix: Stage OS and content updates in rings.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An automatic package update applied across many nodes. | OS updates were applied outside the progressive rollout process, so they shared fate across regions. | Anything that changes production, including automatic updates, needs a staged rollout. |

**In plain words.** Datadog's servers installed a security update automatically. The update restarted a networking piece in a way that removed some routes. Because many servers in many regions got the update at the same time, a big part of the system lost its network together.

**Step by step.**

1. Nodes had automatic security updates turned on.
2. A new version of a system package was published.
3. Many nodes installed it in the same window.
4. The update restarted a networking component.
5. Routes needed by container networking were removed.
6. A large share of nodes lost connectivity across regions.
7. Datadog recovered and changed how updates roll out.

**Key terms.** Unattended upgrades: Automatic installation of package updates. Shared fate: When many parts fail together because they share a cause. Progressive rollout: Releasing changes in stages with checks.

**What you see.** Datadog was degraded across several regions for many hours. A large share of compute nodes lost network connectivity at about the same time.

**Why it happens.** Datadog's post explains that an automatic security update to a system package on their Linux nodes restarted a networking component. That restart removed network routes the container networking needed. Because the update applied to many nodes in multiple regions in the same window, a large share of capacity dropped at once.

**How to confirm it.** Nodes losing connectivity together across regions. The timing matched the automatic update window.

**Going deeper (advanced).** Hidden change channels such as OS auto-updates, agent self-updates and managed service upgrades bypass delivery controls. Inventory them and either bring them into the pipeline or stagger them across regions and cells. Immutable node images rebuilt and rolled out through the normal pipeline make OS updates visible and stageable.

**Fix now.** Restore networking on nodes and bring capacity back, region by region.

**Fix for good.** Per the post: disable automatic updates outside the normal rollout process, and roll OS updates out progressively like any other change.

**Trade-offs.** Automatic security updates close vulnerabilities fast. Staging them adds a little delay but stops one update from becoming a global event.

> **Say it in an interview.** Datadog 2023 shows that OS updates are deploys too. An automatic update bypassed progressive rollout and hit many regions together. I bring OS and package updates into the same staged pipeline as code.

Sources: <https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/>

<a id="crowdstrike-2024"></a>
### CrowdStrike 2024: a content update crashed Windows machines worldwide

*Runnable.* Failure: A content file reaches every sensor at once and crashes the host. Fix: Stage content updates in rings with canary hosts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A Channel File 291 content update. | Content updates shipped broadly without staging, and the sensor did not validate the input it read. | Data and content are code when the code that reads them can crash. |

**In plain words.** CrowdStrike makes security software that runs deep inside Windows. It gets frequent small updates called content updates. One update had a mismatch the software did not expect. When the software read it, Windows crashed. Because the update went to all machines at once, millions crashed together.

**Step by step.**

1. CrowdStrike prepared a routine content update.
2. The update had a mismatch in the number of fields.
3. Validation did not catch it.
4. The update went out to sensors broadly.
5. The sensor read past the end of the data and crashed Windows.
6. Machines got stuck in a crash loop.
7. Recovery often needed hands on each machine.

**Key terms.** Content update: Data that changes behaviour without a new program version. Out-of-bounds read: Reading memory beyond the end of the data. Ring deployment: Sending updates to growing groups in order.

**What you see.** A very large number of Windows machines crashed and restarted in a loop. Airlines, hospitals and banks were affected. Many machines needed manual fixes.

**Why it happens.** CrowdStrike's root cause analysis says a content update for its Falcon sensor, Channel File 291, contained a template instance with a different number of fields than the sensor code expected. The sensor read out of bounds and crashed the system. Content updates of this kind were deployed broadly, without the staged rollout that sensor code got.

**How to confirm it.** Hosts crashing shortly after receiving the content update. CrowdStrike reverted the file in under an hour and a half, but machines that had already crashed stayed down.

**Going deeper (advanced).** The lesson repeats from earlier config incidents: fast global data paths need staged rollout and the reading code must validate its input and fail safe. Kernel-level code has no room for error because a crash takes down the whole machine. Customer-controlled update rings let customers keep critical machines on a later ring.

**Fix now.** Revert the content file. Affected machines needed manual recovery steps, often in person.

**Fix for good.** Per the RCA: more validation of content, bounds checks in the sensor, and staged deployment of content updates with customer control over timing.

**Trade-offs.** Security content needs to ship fast to stop new attacks. Staged rings with a short bake keep most of that speed and limit the blast radius.

> **Say it in an interview.** CrowdStrike 2024 is a content push that bypassed staged rollout and hit a parser with no bounds check. I stage every kind of update, validate data against the code that reads it and make parsers fail safe.

Sources: <https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/>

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

<a id="tj-actions-2025"></a>
### tj-actions/changed-files 2025: a popular GitHub Action was compromised

*Runnable.* Failure: The action's version tags are moved to a malicious commit. Fix: Pin actions to a full commit SHA.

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

<a id="cloudflare-2025-feature-file"></a>
### Cloudflare 2025: a generated file grew too big for the proxy

*Runnable.* Failure: A generated feature file doubles in size and crashes the proxy. Fix: Validate generated config size and contents before it ships.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A database permissions change that made a query return duplicate rows. | Generated config was trusted without validation, and the consumer crashed on an oversized file instead of falling back. | Generated data is still input. Validate it before every consumer reads it. |

**In plain words.** Cloudflare builds a settings file automatically every few minutes for its bot detection. A change to a database made that file twice as big as normal. The program that reads the file had a size limit and failed when the file was too big. Because the file kept being rebuilt, things broke and recovered and broke again.

**Step by step.**

1. A database permissions change was rolled out.
2. A query began returning duplicate rows.
3. The generated feature file grew past a limit.
4. Proxies that loaded it failed.
5. Files were regenerated every few minutes, some good and some bad.
6. The network flapped until generation was stopped.
7. A known good file was pushed and services recovered.

**Key terms.** Feature file: A generated config file listing features for a model. Hard limit: A fixed maximum that the code enforces. Flapping: Switching back and forth between good and bad states.

**What you see.** Cloudflare returned errors for a large share of traffic for several hours. The errors came and went at first, which made diagnosis harder.

**Why it happens.** Cloudflare's post explains that a change to database permissions caused a query to return duplicate rows. That query produced a feature file for the Bot Management system. The file became larger than a limit in the proxy software, which then failed. The file was regenerated every few minutes, and good and bad versions alternated for a while, so the network flapped.

**How to confirm it.** Proxy errors tied to loading the feature file. The file size compared with the previous version.

**Going deeper (advanced).** The change that caused it, a permissions update, looked unrelated to the proxy, which is typical of generated-data incidents. Defences are input validation at the producer and the consumer, last known good fallback, and staged distribution of generated files. A consumer that rejects bad input and keeps the old file turns an outage into an alert.

**Fix now.** Stop generating new files, push a known good file and restart the proxies.

**Fix for good.** Per the post: treat generated config files with the same validation as user input, add more global kill switches, and stop error handling from consuming too many resources.

**Trade-offs.** Validating generated files adds a step to a fast pipeline. A size check and a schema check are cheap compared with a global outage.

> **Say it in an interview.** Cloudflare 2025 was generated config that broke an assumption in the code that read it. I validate generated files like user input, keep last known good and make the reader fail safe instead of crashing.

Sources: <https://blog.cloudflare.com/18-november-2025-outage/>

<a id="azure-front-door-2025"></a>
### Azure Front Door 2025: a config change bypassed safety checks

*Runnable.* Failure: An invalid tenant config passes broken validation and spreads globally. Fix: Validation that cannot be bypassed, plus staged config rollout.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An inadvertent tenant configuration change. | A defect let the change bypass validation, and config propagated widely before health signals could stop it. | Test your safety checks, and do not rely on one check alone. |

**In plain words.** Azure Front Door sits in front of many websites and routes their traffic. Someone made a config change by mistake. There were checks that should have blocked it, but a bug let it slip past them. The bad config spread to many servers and many sites had problems for hours.

**Step by step.**

1. An inadvertent config change was made for a tenant.
2. Safety validations should have rejected it.
3. A software defect let it bypass them.
4. The config spread to many Front Door nodes.
5. Services behind Front Door saw errors and timeouts.
6. Config changes were frozen and last known good was restored.
7. Nodes were brought back gradually.

**Key terms.** Edge platform: Servers close to users that route and protect traffic. Tenant config: Settings for one customer on a shared platform. Last known good: The most recent configuration that worked.

**What you see.** Many Microsoft and customer services behind Azure Front Door had errors and timeouts for hours.

**Why it happens.** As reported by InfoQ from Microsoft's preliminary review, an inadvertent tenant configuration change was deployed. A software defect allowed it to bypass the safety validations that should have stopped it, and the bad config spread to Front Door nodes. Those details come from press coverage of Microsoft's statements.

**How to confirm it.** Errors across many services at once that share the edge platform. Config deployment logs.

**Going deeper (advanced).** Defence in depth for config means validation, plus staged rollout, plus automatic rollback on health signals, so that one broken layer is not enough. Validators should have tests that feed known bad configs and assert rejection. Treat changes to the validator as high risk, because they silently change what can reach production.

**Fix now.** Microsoft blocked further config changes and rolled back to a last known good configuration, then recovered nodes gradually.

**Fix for good.** Validation that cannot be skipped, staged config rollout and fast rollback to last known good across the fleet.

**Trade-offs.** Strict validation gates can block urgent config changes. Keep a reviewed emergency path that still validates.

> **Say it in an interview.** Azure Front Door 2025, as reported, was a config change that slipped past broken validation. A gate with a bug is no gate, so I test the validators themselves and still stage config even after validation.

Sources: <https://www.infoq.com/news/2025/11/azure-afd-control-plane-failure>

<a id="google-cloud-2025-policy"></a>
### Google Cloud 2025: policy data with blank fields crashed a global service

*Runnable.* Failure: New policy data replicates globally in seconds and hits an unguarded code path. Fix: Feature-flag new code paths and stage policy data rollout.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A policy change with unintended blank fields. | A new code path shipped without a flag or null handling, and policy data replicated globally with no staging. | New code paths need flags, and global data needs a canary. |

**In plain words.** Google Cloud's Service Control checks every API call. New code was added to it but not behind an on-off switch. Later, a policy update with empty fields was copied to every region within seconds. The new code could not handle empty fields and crashed again and again everywhere at once.

**Step by step.**

1. A new quota policy check was added to Service Control.
2. It shipped without a feature flag.
3. It stayed dormant for a while.
4. A policy update with blank fields was inserted.
5. The data replicated globally within seconds.
6. The new code crashed on the blank fields in every region.
7. Google disabled the path and managed the restart load.

**Key terms.** Service Control: A Google system that checks API calls for policy and quota. Null pointer: A reference to nothing that crashes code which uses it. Red button: An emergency switch to turn off a feature.

**What you see.** Many Google Cloud services and products that depended on them returned errors for hours. API calls were rejected across regions.

**Why it happens.** Google's incident report says a new feature for quota policy checks was added to Service Control without a feature flag. It sat unused until a policy change with unintended blank fields was inserted and replicated globally within seconds. The new code hit a null pointer and crashed in a loop in every region. During recovery, restarts in a large region caused heavy load on a dependency.

**How to confirm it.** Crash loops in Service Control across regions after the policy change. Google used a red button to disable the code path.

**Going deeper (advanced).** A dormant code path that only activates on new data is a delayed deploy that skips the canary. Flags make activation explicit and reversible. Global replication of policy or config should go through rings like code. The restart storm shows that recovery itself needs backoff and jitter so many tasks do not overload a shared dependency together.

**Fix now.** Disable the faulty path and roll out the fix, then manage the load of tasks restarting.

**Fix for good.** Per the report: feature flags for new code paths, better error handling, staged propagation of global data and randomised backoff for restarts.

**Trade-offs.** Feature flags and staged data add complexity. Global data that replicates in seconds is a global deploy with no canary unless you add one.

> **Say it in an interview.** Google Cloud's June 2025 outage was unflagged new code meeting globally replicated data. I flag new code paths, stage data rollouts and use jittered backoff on restart to avoid a second overload.

Sources: <https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW>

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

Sources: <https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise>

<a id="left-pad-2016"></a>
### left-pad 2016: an unpublished package broke builds everywhere

*Runnable.* Failure: A tiny transitive dependency disappears from the registry. Fix: Serve dependencies from your own mirror.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An author unpublished packages, including a widely used tiny one. | Builds depended on live availability of every transitive package in a public registry. | You depend on everything in your tree, not just what you chose. |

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
