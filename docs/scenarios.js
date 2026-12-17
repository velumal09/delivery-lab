import { BATCH1 } from "./batch1.js?v=9";
import { BATCH2 } from "./batch2.js?v=9";
import { BATCH3 } from "./batch3.js?v=9";
import { BATCH4 } from "./batch4.js?v=9";
import { BATCH5 } from "./batch5.js?v=9";
import { BATCH6 } from "./batch6.js?v=9";
import { BATCH7 } from "./batch7.js?v=9";
import { BATCH8 } from "./batch8.js?v=9";
import { BATCH9 } from "./batch9.js?v=9";
import { BATCH10 } from "./batch10.js?v=9";
import { BATCH11 } from "./batch11.js?v=9";

// Scenario catalog: learn DevOps by fixing broken pipelines.
// Entries with a `pipe` block open in the Pipeline console (a failing run you diagnose and fix).
// Entries with a `sim` block run in the Delivery metrics console (DORA-level release behaviour).
// The tests check every pipeline answer key and every sim threshold, so the story and the model cannot drift apart.

export const CORE = [
  "Build failures",
  "Test failures",
  "Pipeline design",
  "Docker and images",
  "Kubernetes deploy errors",
  "IaC and config management",
  "Versioning and release",
  "Git workflows",
];
export const CATEGORIES = [
  ...CORE,
  "Supply chain and security",
  "GitOps and Kubernetes delivery",
  "Deploys and releases",
  "Process and culture",
  "AI-assisted delivery",
  "Famous public incidents",
];

// Entries removed in the re-centre. They covered runtime reliability topics that the sister project
// Resilience Lab already teaches (bad deploys, config pushes, migrations under load, failover, standby drift),
// or public incidents whose root cause was not a build or CI problem.
export const REMOVED = [
  "big-bang-deploy", "config-push-everywhere", "locking-migration", "backfill-overloads-primary", "secret-rotation-breaks-clients",
  "blue-green-shared-db", "rollback-blocked-by-migration", "friday-deploys", "deployment-freeze-tradeoffs", "dark-launch",
  "standby-cluster-drift", "bad-readiness-probe", "merge-queue-broken-main", "you-build-it-you-run-it", "blameless-failed-deploy",
  "knight-capital-2012", "gitlab-2017", "aws-s3-2017", "cloudflare-2019-regex", "facebook-2021", "atlassian-2022",
  "reddit-2023-k8s-upgrade", "datadog-2023", "crowdstrike-2024", "cloudflare-2025-feature-file", "azure-front-door-2025", "google-cloud-2025-policy",
];

// Older topics folded into the new, hands-on categories.
const REMAP = {
  "Source control and branching": "Git workflows",
  "Artifacts and registries": "Docker and images",
  "Infrastructure as code": "IaC and config management",
  "Database changes": "Deploys and releases",
  "Config and secrets": "Pipeline design",
  "Environments": "Pipeline design",
  "Cost and scale": "Pipeline design",
  "Delivery observability": "Process and culture",
};
const BY_ID = {
  "flaky-tests": "Test failures", "slow-test-suite": "Test failures",
  "poisoned-build-cache": "Build failures", "works-locally-fails-ci": "Build failures", "dependency-drift": "Build failures",
  "yanked-package": "Build failures", "lockfile-ignored": "Build failures",
  "runner-exhaustion": "Pipeline design", "ci-queue-spike": "Pipeline design", "pipeline-config-sprawl": "Pipeline design",
  "config-drift": "IaC and config management",
};

const OLD = [...BATCH1, ...BATCH2, ...BATCH3, ...BATCH4, ...BATCH5, ...BATCH6]
  .filter((s) => !REMOVED.includes(s.id))
  .map((s) => ({ ...s, category: BY_ID[s.id] || REMAP[s.category] || s.category }));

export const SCENARIOS = [...BATCH7, ...BATCH8, ...BATCH9, ...BATCH10, ...BATCH11, ...OLD];
