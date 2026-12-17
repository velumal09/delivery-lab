# Changelog

## v0.1 (unreleased)

First version. Not published yet.

- 192 entries across 14 topics. Each one has the same write-up: what you see, plain-words explanation, step by step, glossary, trigger, root cause, how to confirm it, fix now, fix for good, trade-offs, lesson and an interview answer.
- 103 of them open in the Pipeline console. You read a failing run, pick a cause and a fix, then re-run until the stages go green.
- 55 run in a small delivery simulation that shows deployment frequency, lead time, change failure rate and time to restore.
- Fix-it quiz with a three minute timer.
- A Start here list on the Learn page with six common failures to open first, and a short Why and how note.
- Shareable links to single entries (`#entry-id`), keyboard focus on every card and control, a favicon and a social preview image.
- Accent colour is a deep cyan, so the two labs are easy to tell apart.
- Five public incidents where the root cause was a build or dependency problem: xz, tj-actions/changed-files, Codecov, SolarWinds and left-pad.
- Tests check every answer key and every simulation, and fail on semicolons, em dashes and a list of machine-sounding words in the prose.
- Layout follows the sister project, Resilience Lab.

Removed before release: 27 entries that repeated Resilience Lab topics (bad deploys, config pushes, migrations under load, failover) and public incidents whose root cause was not a delivery problem.
