import { BATCH1 } from "./batch1.js?v=1";
import { BATCH2 } from "./batch2.js?v=1";
import { BATCH3 } from "./batch3.js?v=1";
import { BATCH4 } from "./batch4.js?v=1";
import { BATCH5 } from "./batch5.js?v=1";
import { BATCH6 } from "./batch6.js?v=1";

// Scenario catalog. Each entry explains one delivery failure: what you see, why it happens,
// how to confirm it, the fix now, the fix for good, the trade-off, the trigger, the root cause and the lesson.
// Entries with a `sim` block are runnable in the lab. The tests check that the break is bad
// and the fix is good, so the story and the model cannot drift apart.
// Running example: a team of about twenty engineers shipping one web service through CI, a registry,
// staging, a canary and a production fleet.

export const CATEGORIES = [
  "Source control and branching",
  "Continuous integration",
  "Supply chain and security",
  "Artifacts and registries",
  "Deploys and releases",
  "Database changes",
  "Infrastructure as code",
  "GitOps and Kubernetes delivery",
  "Config and secrets",
  "Environments",
  "Delivery observability",
  "Process and culture",
  "Cost and scale",
  "AI-assisted delivery",
  "Famous public incidents",
];

export const SCENARIOS = [...BATCH1, ...BATCH2, ...BATCH3, ...BATCH4, ...BATCH5, ...BATCH6];
