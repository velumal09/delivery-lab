# Contributing to Delivery Lab

Thanks for helping. This lab is for learning how software delivery fails and how to fix it, from a commit to production. Anyone can contribute by forking the repo and opening a pull request. The maintainer reviews and merges every PR.

## Ground rules

- **Public and generic only.** Do not include anything from your employer or a customer. No internal hostnames, account IDs, code, configs, incident details or codenames. Write from public knowledge or from patterns that are generic. A test rejects some employer names, but you are responsible for the rest.
- **Public incidents must stick to the published post-mortem** or a reputable source and link to it. If a detail comes only from press reports, say so in the text. Do not invent numbers.
- **No secrets.** CI runs a secret scan.
- **Plain writing.** Short sentences, beginner-friendly. No semicolons in the prose (a test checks this). Avoid long comma lists where you can.
- By contributing you agree your work is released under the MIT license of this repo.

## Add a scenario

Each entry needs: `id`, `category`, `title`, `symptom`, `why`, `detect`, `fixNow`, `fixLong`, `tradeoff`, `talk`, `trigger`, `rootCause`, `lesson`, `basics`, `steps` (five or more), `terms` (two or more pairs) and `advanced`. Public incidents also need `sources`. Look at `docs/batch3.js` for the format. Put new entries at the end of the matching batch file or in a new `docs/batchN.js` imported in `docs/scenarios.js`.

Good entries explain the trigger and the root cause separately. A trigger is rarely the root cause.

## Make it runnable (optional)

1. Add a fault to `FAULT_TABLE` in `docs/sim.js`. Name the gates that remove it in `fix` and describe what it does (`fail`, `block`, `durMul`, `leadAdd`, `trust` and so on). New gate names become controls automatically.
2. Add labels for the gate in `CTL` and for the fault in `FAULTS` in `docs/labels.js`.
3. Add a `sim` block to the entry with the faults, the fix, the metric to score (`success`, `leadTime`, `trust`, `cfr` or `blast`) and the thresholds for "broken is bad" and "fixed is good".
4. The test suite runs it broken and fixed. Tune until both pass.

## Before you open the PR

```bash
npm test
npm run docs   # regenerates SCENARIOS.md
```

Open the page locally (`python3 -m http.server -d docs 8000`) and check the scenario in Learn. For a runnable one, watch the charts recover when the fix is on.

## Ideas

Open a "Scenario idea" issue if you have a failure you want covered but no time to write it.
