// Generates SCENARIOS.md from the docs/ catalog so the repo page and the web app never drift.
import { writeFileSync } from "node:fs";
import { SCENARIOS, CATEGORIES, CORE } from "../docs/scenarios.js";
import { buildLog, STAGES, TOOL_NAME } from "../docs/pipeline.js";

const run = SCENARIOS.filter((s) => s.sim).length;
const pipes = SCENARIOS.filter((s) => s.pipe).length;
const fam = SCENARIOS.filter((s) => s.category === "Famous public incidents").length;
let md = "# Scenario catalog\n\nGenerated from `docs/scenarios.js` and the `docs/batch*.js` files. Run `npm run docs` to refresh.\n\n";
md += `${SCENARIOS.length} scenarios in ${CATEGORIES.length} topics. **${pipes} open in the Pipeline console** of the [live lab](https://velumal09.github.io/delivery-lab/): a failing CI run you read, diagnose and fix. **${run} run in the Delivery metrics console** with live DORA numbers. The rest are explained as deep-dive write-ups. **${fam} are public incidents** with links to their sources.\n\n`;
md += "Every scenario answers the same questions: what you see, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer. Pipeline console entries also show the failing log, the diagnosis options and the fix options. Try them in the lab before reading the answers here. The answers are folded under each log.\n\n";
md += "Scenarios marked *public incident* are based on the published post-mortems or reputable sources linked in each entry. They are summarised in my own words and stick to what the sources state.\n\n## Index\n\n| Topic | Scenario | Type |\n|---|---|---|\n";
for (const c of CATEGORIES) for (const s of SCENARIOS.filter((x) => x.category === c)) md += `| ${c} | [${s.title}](#${s.id}) | ${s.pipe ? "Pipeline console" : s.sim ? "Delivery metrics" : "Explained"} |\n`;
for (const c of CATEGORIES) {
  md += `\n---\n\n## ${c}\n`;
  for (const s of SCENARIOS.filter((x) => x.category === c)) {
    md += `\n<a id="${s.id}"></a>\n### ${s.title}\n\n`;
    md += `*${s.pipe ? "Pipeline console" : s.sim ? "Delivery metrics" : "Explained"}.*${s.sim ? ` Failure: ${s.sim.breakLabel}. Fix: ${s.sim.fixLabel}.` : ""}${s.pipe ? ` ${TOOL_NAME[s.pipe.tool]}, fails at ${STAGES.find((x) => x[0] === s.pipe.stage)[1]}.` : ""}\n\n`;
    if (s.pipe) {
      md += "<details><summary>Failing log</summary>\n\n```text\n" + buildLog(s).map((l) => `${String(l.n).padStart(3)} ${l.ts} ${l.text}`).join("\n") + "\n```\n\n</details>\n\n";
      md += "<details><summary>Diagnosis and fix options (answers)</summary>\n\n";
      for (const [k, label] of [["diag", "Diagnosis"], ["fix", "Fix"]]) md += `**${label}.**\n\n` + s.pipe[k].map(([t, w], i) => `- ${i === 0 ? "**Right:**" : "Wrong:"} ${t}. ${w}`).join("\n") + "\n\n";
      md += "</details>\n\n";
    }
    md += `| Trigger | Underlying root cause | Lesson learned |\n|---|---|---|\n| ${s.trigger} | ${s.rootCause} | ${s.lesson} |\n\n`;
    md += `**In plain words.** ${s.basics}\n\n**Step by step.**\n\n${s.steps.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\n**Key terms.** ${s.terms.map(([t, d]) => `${t}: ${d}`).join(" ")}\n\n`;
    md += `**What you see.** ${s.symptom}\n\n**Why it happens.** ${s.why}\n\n**How to confirm it.** ${s.detect}\n\n**Going deeper (advanced).** ${s.advanced}\n\n`;
    md += `**Fix now.** ${s.fixNow}\n\n**Fix for good.** ${s.fixLong}\n\n**Trade-offs.** ${s.tradeoff}\n\n> **Say it in an interview.** ${s.talk}\n`;
    if (s.sources) md += `\nSources: ${s.sources.map((u) => `<${u}>`).join(", ")}\n`;
    md += `\nFound a mistake? [Open an issue](https://github.com/velumal09/delivery-lab/issues/new?title=${encodeURIComponent("Mistake in " + s.id)}).\n`;
  }
}
writeFileSync(new URL("../SCENARIOS.md", import.meta.url), md);
console.log(`wrote SCENARIOS.md with ${SCENARIOS.length} scenarios (${pipes} pipeline console, ${run} delivery metrics, ${fam} public incidents, ${SCENARIOS.filter((x) => CORE.includes(x.category)).length} hands-on core)`);
