// Counts common "written by AI" tells in the site, the catalog and the docs.
// Usage: node scripts/audit-tells.mjs [root] [out.md]
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.argv[2] || new URL("..", import.meta.url).pathname;
const out = process.argv[3];
const files = [
  ...readdirSync(join(root, "docs")).filter((f) => /\.(js|html|css)$/.test(f)).map((f) => join("docs", f)),
  "README.md", "CONTRIBUTING.md", "SCENARIOS.md",
].filter((f) => existsSync(join(root, f)));

export const WORDS = ["delve", "leverage", "robust", "seamless", "comprehensive", "streamline", "empower", "unlock", "elevate", "crucial", "pivotal", "landscape", "journey", "game-changer", "in today's", "it's important to note", "whether you're", "dive into", "the whole nine yards", "not just", "cutting-edge", "harness", "supercharge"];
const checks = {
  ...Object.fromEntries(WORDS.map((w) => [`word: ${w}`, new RegExp(`(?<![\\w-])${w.replace(/[-']/g, (c) => "\\" + c)}`, "gi")])),
  "em dash (—)": /—/g,
  "en dash (–) as punctuation": / – /g,
  "emoji / pictograph": /\p{Extended_Pictographic}/gu,
  "rule-of-three list (a, b and c)": /\b\w+, \w+(?: \w+)? and \w+\b/g,
  "gradient / glow CSS": /linear-gradient|radial-gradient|background-clip:text|box-shadow:var\(--shadow\)/g,
  "upbeat marketing line": /\b(Legend|amazing|awesome|powerful|effortless|best-in-class|world-class)\b|Free and open source\./g,
  "Title Case heading (3+ capitalised words)": /^#{1,4} (?:[A-Z][a-z]+ ){2,}[A-Z][a-z]+\s*$/gm,
};
// Literal tool output is not prose: skip log rows in the catalog ("|..." lines) and fenced code in markdown.
const prose = (t) => t.replace(/```[\s\S]*?```/g, "").split("\n").filter((l) => !/^\s*\|/.test(l) || /^\s*\|.*\|\s*$/.test(l)).join("\n");
// The hero title gradient (.glow in style.css) is the one documented exception to the flat style.
const noException = (t) => t.replace(/exception:hero-title start[\s\S]*?exception:hero-title end/g, "");
const rows = [];
let total = 0;
for (const [name, re] of Object.entries(checks)) {
  let n = 0; const where = [];
  for (const f of files) { const m = noException(prose(readFileSync(join(root, f), "utf8"))).match(re); if (m) { n += m.length; where.push(`${f} (${m.length})`); } }
  if (n) rows.push([name, n, where.slice(0, 6).join(", ")]);
  total += n;
}
// Same-opening check: how many write-ups start symptom with the same first two words.
let opener = "";
try {
  const { SCENARIOS } = await import(pathToFileURL(resolve(root, "docs/scenarios.js")).href);
  const c = {}; for (const s of SCENARIOS) { const k = s.symptom.split(" ").slice(0, 2).join(" "); c[k] = (c[k] || 0) + 1; }
  const top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const lens = SCENARIOS.map((s) => s.talk.split(". ").length);
  opener = `\nTop symptom openings: ${top.map(([k, v]) => `"${k}" x${v}`).join(", ")}\n\nInterview answers with exactly 2 sentences: ${lens.filter((x) => x === 2).length} of ${lens.length}\n`;
} catch { /* not a catalog repo */ }
const md = `| Tell | Count | Where |\n|---|---|---|\n${rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}\n\n**Total flagged: ${total}**\n${opener}`;
if (out) writeFileSync(out, md);
console.log(md);
