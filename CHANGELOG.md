# Changelog

## v0.2.1

- Every card and drawer header has a small category icon again, as inline SVG line icons in the style of Lucide (ISC license) instead of emoji. Each icon is tinted with its type colour and hidden from screen readers.
- Type colours are now clearly different: Pipeline console lime, Delivery metrics blue, Explained rose, Public incident amber. They are used on the badges, card borders, filter pills, card icons and the Pipeline console frame.
- "Learn DevOps" in the hero title has a soft cyan to teal to lime gradient. It is the one deliberate exception to the flat style and falls back to the solid accent colour.

## v0.2

A review of all three sections after testing the live site.

Sandbox
- The sandbox had 62 faults and 56 gates with nothing linking them, so a fault looked impossible to fix. "Ship a buggy release" could not be removed at all, only limited to 5 percent by a canary.
- Each fault you inject now gets a card that says what it does, which numbers it hurts and which gates fix it, with the cost of each gate. The matching gates are outlined in the full list. Faults are grouped by what they break, can be removed one by one, and Reset now also resets the sliders.
- An incident marked resolved now reopens if you switch the gate off again, instead of staying "resolved" while lead time says stuck.
- Chart markers that land on the same minute no longer print on top of each other.

Fix-it quiz
- Every pipeline comes up once before any repeat, across reloads.
- The scoring rules are shown above the Start button.
- The score updates as soon as you make a wrong pick, not on the next clock tick.
- Give up is disabled once a round ends. Streak is shown with the best streak.

Learn
- All write-up text is escaped before it is shown.
- 22 log messages quoted in the prose had lost their quotes and read as garbled sentences. They are quoted now.
- Glossary items show "term: definition".
- 10 log lines that narrated the problem were replaced with the real command and its output. The log header now says grey lines are context added for the exercise.

Tests
- New unit test: every sandbox fault has at least one gate that removes it.
- `npm run test:ui` now also fixes every sandbox fault from its own card, plays 12 quiz rounds by keyboard, checks the time-up path and totals, scans the rendered text of all 192 entries and measures first load size.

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
