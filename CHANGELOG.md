# Changelog

## v0.1.1

Bug fixes in the Pipeline console, from testing the live site.

- The Fix choices stayed locked after a wrong root cause, with no explanation. Fix now opens as soon as any root cause is picked, and says "Pick a root cause first" until then.
- Choices were hard to read. The locked group was dimmed to 45 percent opacity, and an invalid CSS font shorthand made every chip, pill and button fall back to a small default font. Both are fixed. Chip text is now 7.8:1 or better in every state.
- Feedback for a root cause showed under the Fix group. Each group now has its own feedback line directly under its chips.
- Re-run sits in the choices panel, is enabled only while a fix is selected, and says why when it is disabled.
- A double click on Re-run, or picking a fix while a re-run was in progress, could start a second run. Both are blocked now.
- Hovering a selected chip made its text unreadable. Fixed.
- Closing the drawer or giving up now also stops a re-run that is still animating.
- Tab now stays inside the open drawer.
- Log line numbers and timestamps, skipped and queued stages, and disabled buttons were too faint. They now pass WCAG AA.
- New `npm run test:ui` browser smoke test that plays every pipeline entry end to end.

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
