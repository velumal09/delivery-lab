# Contributing to Delivery Lab

Thanks for helping. This lab is for learning DevOps by fixing broken pipelines: builds, tests, pipeline design, containers, Kubernetes deploys, IaC and Git. Anyone can contribute by forking the repo and opening a pull request. The maintainer reviews and merges every PR.

## Ground rules

- **Public and generic only.** Do not include anything from your employer or a customer. No internal hostnames, account IDs, code, configs, incident details or codenames. Write from public knowledge or from patterns that are generic. A test rejects some employer names, but you are responsible for the rest.
- **Public incidents must stick to the published post-mortem** or a reputable source and link to it. If a detail comes only from press reports, say so in the text. Do not invent numbers.
- **No secrets.** CI runs a secret scan.
- **Plain writing.** Short sentences, beginner-friendly. No semicolons in the prose (a test checks this). Avoid long comma lists where you can.
- By contributing you agree your work is released under the MIT license of this repo.

## Add a broken pipeline (the most useful contribution)

Pipeline console entries use the `P()` builder in `docs/pc.js`. Copy any entry in `docs/batch7.js` to `docs/batch11.js` and change it. Each one needs the usual write-up fields (`id`, `category`, `title`, `symptom`, `why`, `detect`, `fixNow`, `fixLong`, `tradeoff`, `talk`, `trigger`, `rootCause`, `lesson`, `basics`, `steps`, `terms`, `advanced`) plus a `pipe` block:

- `tool`: `gha`, `jenkins` or `gitlab`
- `stage`: one of the ids in `STAGES` in `docs/pipeline.js`, such as `install`, `unit` or `staging`
- `status`: optional, `cancelled`, `skipped` or `waiting` when the run does not simply fail
- `exit` and `cmd`: the exit code and the command of the failing step
- `log`: one log line per row, each starting with `|`. Prefix a line with `! ` for an error, `? ` for a warning, `+ ` for success, `. ` for dim context and `$ ` for a command
- `diag` and `fix`: three or more options written as `"text :: explanation"`. The first one is the correct answer. Every wrong option must say why it is wrong

Make the log look like the real tool output and make the wrong options tempting. The best wrong fixes are the shortcuts people really take, like `--force`, a longer timeout or a retry.

## Add a delivery metrics scenario (optional)

1. Add a fault to `FAULT_TABLE` in `docs/sim.js`. Name the gates that remove it in `fix` and describe what it does (`fail`, `block`, `durMul`, `leadAdd`, `trust` and so on).
2. Add labels for the gate in `CTL` and for the fault in `FAULTS` in `docs/labels.js`.
3. Add a `sim` block with the faults, the fix, the metric to score and the thresholds for broken and fixed.

## Before you open the PR

```bash
npm test
npm run docs   # regenerates SCENARIOS.md
npm run test:ui   # optional, plays every pipeline entry in Chrome (needs npm install and Google Chrome)
```

Open the page locally (`python3 -m http.server -d docs 8000`) and check the scenario in Learn. For a runnable one, watch the charts recover when the fix is on.

## Ideas

Open a "Scenario idea" issue if you have a failure you want covered but no time to write it.

## Writing style

Write the way you would explain it to a colleague at the next desk. Short sentences are fine. Specific beats general: quote the real error string, name the file, show the command. A test rejects semicolons, em dashes, emoji and a short list of words that make text sound generated. The list is `WORDS` in `scripts/audit-tells.mjs`. Logs are exempt because they quote tools.
