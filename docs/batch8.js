// Batch 8: test failures, as Pipeline console scenarios.
// Plain sentences, no semicolons in prose, public and generic examples only.
import { P, C } from "./pc.js?v=9";

export const BATCH8 = [
  P({
    id: "flaky-sleep-test", category: C.test, title: "Flaky test: a fixed sleep waits for a background job",
    symptom: "One test fails about one run in five with a timeout. Rerunning makes it pass. It fails more on busy runners.",
    why: "The test starts an async job, sleeps for a fixed time and then checks the result. On a fast laptop the job finishes in time. On a loaded runner it does not, so the assertion runs too early.",
    detect: "The failure is a timing assertion. The test code has a sleep. Failure rate rises when runners are busy or tests run in parallel.",
    fixNow: "Quarantine the test so it stops blocking merges and open a ticket with an owner.",
    fixLong: "Replace the sleep with waiting for the condition, with a generous upper bound. Track flaky tests from history.",
    tradeoff: "A longer sleep makes the suite slower and is still a guess.",
    talk: "A sleep in a test is a guess about timing. I replace it with waiting for the condition, with a deadline, and I track flake rate per test from CI history so the worst ones get fixed instead of rerun.",
    trigger: "A busier runner fleet made the background job slower.",
    rootCause: "The test assumed a fixed duration instead of waiting for an observable condition.",
    lesson: "Wait for what you need, not for a number of milliseconds.",
    basics: "A flaky test passes and fails on the same code. Here the test waits two seconds and hopes the work is done. Usually it is. On a slow machine it is not, and the test fails even though nothing is broken.",
    steps: "The test enqueues a job and sleeps for 2 seconds | On laptops the job takes about 1 second | On busy CI runners it sometimes takes 3 seconds | The assertion runs before the job finishes | The team replaces the sleep with a wait-until helper",
    terms: "Flaky test = A test that passes and fails without code changes | Polling wait = Checking a condition repeatedly until it is true or a deadline passes",
    advanced: "Testing libraries have helpers such as waitFor, Awaitility or eventually that poll with a timeout. Fake clocks remove real time from unit tests completely. Track flake rate per test from CI results so the worst offenders get fixed first instead of being rerun forever.",
    pipe: { tool: "gha", stage: "integration", exit: 1, cmd: "npm run test:integration",
      log: `
      |PASS tests/api/orders.int.test.ts
      |! FAIL tests/jobs/export.int.test.ts
      |!   ● export job › writes the CSV to storage
      |!     expect(received).toBe(expected)
      |!     Expected: "done"
      |!     Received: "running"
      |       24 |   await queue.add("export", { orderId })
      |       25 |   await sleep(2000)
      |     > 26 |   expect((await jobs.get(orderId)).status).toBe("done")
      |. history: this test failed 11 of the last 50 runs on the same commits that later passed`,
      diag: ["The test sleeps a fixed 2 seconds and the job sometimes takes longer on CI :: The job is still running when the assertion runs, and history shows intermittent failures.",
        "The export feature is broken :: The same commits pass on rerun, so the feature works.",
        "The storage service is down :: Storage was never reached, the job was still running.",
        "The queue library has a bug :: The job completes eventually. The test just checks too early."],
      fix: ["Wait until the job status is done with a deadline instead of sleeping :: The test passes as soon as the job finishes and fails only on a real problem.",
        "Increase the sleep to 10 seconds :: Slower suite and still a guess under heavier load.",
        "Retry the test 3 times automatically :: The flake is hidden and real failures get retried away too.",
        "Delete the test :: Export loses its only coverage."] },
  }),
  P({
    id: "order-dependent-tests", category: C.test, title: "Tests pass alone and fail together: shared state",
    symptom: "A test fails in the full suite but passes when run by itself. The failure moved after an unrelated test was added.",
    why: "One test changes shared state, such as a module-level cache, a singleton or a database row, and does not clean up. Whichever test runs after it sees the leftover state.",
    detect: "Run the failing test alone, then with the test before it. Randomise test order to reproduce. Look for globals and missing teardown.",
    fixNow: "Reset the shared state in setup or teardown for the offending test.",
    fixLong: "Avoid module-level mutable state in code under test. Run tests in random order in CI to expose hidden coupling.",
    tradeoff: "Strict isolation can make tests slower, for example a fresh database per test. Transactions that roll back are a cheap middle ground.",
    talk: "Passes alone, fails in the suite: shared state. Find the test that leaves it behind, add teardown, randomise order in CI.",
    trigger: "A new test that ran before an existing one and left state behind.",
    rootCause: "Tests shared mutable state without cleanup.",
    lesson: "Every test should leave the world as it found it.",
    basics: "Tests should be independent, like separate experiments. If one test changes something shared and leaves it changed, the next test starts in a strange state and fails. Run alone, it starts clean and passes.",
    steps: "A test sets a feature flag in a shared config object | It never resets the flag | A later test assumes the default value | The later test fails only in the full suite | The team adds a reset in afterEach",
    terms: "Test isolation = Each test runs without being affected by others | Teardown = Code that runs after a test to clean up",
    advanced: "Jest isolates modules per test file but not per test, so state leaks within a file. pytest-randomly and Jest --randomize shuffle order. Bisecting the suite, running halves before the failing test, finds the polluter quickly.",
    pipe: { tool: "gitlab", stage: "unit", exit: 1, cmd: "pytest -q",
      log: `
      |........................F.........
      |! FAILED tests/test_pricing.py::test_default_currency_is_usd - AssertionError: assert 'EUR' == 'USD'
      |. $ pytest tests/test_pricing.py::test_default_currency_is_usd
      |+ 1 passed in 0.04s
      |. $ pytest tests/test_locale.py tests/test_pricing.py
      |! 1 failed, 7 passed
      |. tests/test_locale.py::test_eu_store sets settings.CURRENCY = "EUR" with no teardown`,
      diag: ["test_eu_store changes the global currency setting and does not reset it :: The pricing test passes alone and fails only after the locale tests.",
        "The pricing code has a bug :: It passes alone with the same code.",
        "pytest is flaky :: The failure is deterministic with that order.",
        "The CI database is dirty :: The state is an in-memory setting, not a database row."],
      fix: ["Use a fixture that restores settings after test_eu_store and run tests in random order :: Each test starts from defaults and hidden coupling surfaces early.",
        "Rename the files so pricing runs first :: The coupling is still there and returns when order changes.",
        "Run each test file in a separate CI job :: Slower and still breaks within one file.",
        "Change the assertion to accept EUR :: The test no longer checks the default."] },
  }),
  P({
    id: "timezone-dst-test", category: C.test, title: "A date test fails in CI because the runner is in UTC",
    symptom: "A test about end-of-day reports fails in CI and passes for developers. It also failed on the day clocks changed.",
    why: "The code uses the machine's local time zone. Developer laptops are set to their own zone, CI runners use UTC. The expected value in the test was written in local time. DST days add another hour of difference.",
    detect: "Print the TZ in CI. Run the test locally with TZ=UTC. Look for new Date() without a zone and for local-time formatting.",
    fixNow: "Set the time zone explicitly in the code path or in the test.",
    fixLong: "Store and compute times in UTC, convert only for display with an explicit zone. Run tests under several zones and with a fixed clock.",
    tradeoff: "Forcing TZ in CI hides real bugs that users in other zones will see.",
    talk: "CI runners are usually UTC. If a date test only fails there, I look for code that silently uses the machine's zone.",
    trigger: "Running the suite on runners set to UTC.",
    rootCause: "Code depended on the machine's local time zone.",
    lesson: "Time zone is an input. Pass it explicitly.",
    basics: "Your laptop knows what time zone you are in. A CI machine usually uses UTC. Code that quietly uses the machine's zone gives different answers on each. A test written with your local answer fails on the CI machine.",
    steps: "A report groups orders by local day | Developers in a UTC minus 5 zone write the expected output | CI runners run in UTC | Orders near midnight land on a different day | The test fails and the team passes the zone explicitly",
    terms: "UTC = Coordinated Universal Time, the common reference time | DST = Daylight saving time, when clocks shift by an hour",
    advanced: "Run the suite with TZ set to a zone with DST and one far from UTC, such as America/Los_Angeles and Asia/Kolkata, to catch these bugs. Freeze the clock with a fake timer so tests do not depend on today. Locale affects number and date formatting too.",
    pipe: { tool: "gha", stage: "unit", exit: 1, cmd: "npm test",
      log: `
      |. TZ=Etc/UTC (runner default)
      |! FAIL src/reports/daily.test.ts
      |!   ● daily totals › groups late orders into the same day
      |!     Expected: {"2026-03-08": 3}
      |!     Received: {"2026-03-08": 1, "2026-03-09": 2}
      |       const orders = [at("2026-03-08T21:30:00-05:00"), ...]
      |. local developer runs: TZ=America/New_York`,
      diag: ["The code groups by the machine's local day and CI runs in UTC while the expectation assumed New York time :: Orders after 19:00 New York time fall on the next UTC day.",
        "The fixture timestamps are malformed :: They parse correctly with an offset.",
        "The grouping function lost orders :: The total count is the same, split across two days.",
        "Jest fake timers are broken :: Fake timers are not in use here."],
      fix: ["Pass the store's time zone explicitly when computing the day and freeze the clock in tests :: Same answer on every machine.",
        "Set TZ=America/New_York in the CI workflow :: CI goes green and stores in other zones still get wrong reports.",
        "Change the expected output to the UTC split :: The test would then bless the bug.",
        "Skip the test on CI :: The bug ships to users in other zones."] },
  }),
  P({
    id: "test-hits-real-api", category: C.test, title: "A unit test calls a real external API",
    symptom: "Unit tests fail with a connection error or a 429 from a payment sandbox. It happens more when many pipelines run at once.",
    why: "A unit test exercises code that calls a third-party API with no stub. It worked when the sandbox was reachable and not rate limited. Now it depends on the network, the vendor's uptime and its rate limits.",
    detect: "Errors mention an external host. Block outbound network in the test job and see which tests fail.",
    fixNow: "Stub the client in the unit test.",
    fixLong: "Block network access in unit test jobs. Keep a few contract or integration tests against the sandbox in a separate, non-blocking job with retries and a budget.",
    tradeoff: "Stubs can drift from the real API. Contract tests catch that drift without making every unit run depend on the vendor.",
    talk: "Unit tests should not need the internet. I stub external clients, block network in unit jobs and keep vendor checks in a separate contract job.",
    trigger: "Vendor sandbox rate limits during a busy day.",
    rootCause: "A unit test depended on an external service.",
    lesson: "If a test needs the network, it is not a unit test.",
    basics: "Unit tests should test your code alone and run in a sealed box. If one of them talks to an outside company's service, it fails whenever that service is slow, down or says too many requests, even when your code is fine.",
    steps: "A refund helper is tested without a stub | The test calls the payment sandbox directly | Many pipelines run in parallel | The sandbox returns 429 Too Many Requests | The unit job fails for a reason unrelated to the code",
    terms: "Stub = A fake that returns fixed answers instead of calling a real service | Rate limit = A cap on requests per time window",
    advanced: "Tools like nock, responses or WireMock record or fake HTTP. pytest-socket and similar tools fail any test that opens a socket. Consumer-driven contract tests with Pact let the vendor side verify your expectations without you calling them on every build.",
    pipe: { tool: "jenkins", stage: "unit", exit: 1, cmd: "pytest tests/unit",
      log: `
      |tests/unit/test_refunds.py::test_partial_refund FAILED
      |! E   payments.errors.RateLimited: 429 Too Many Requests from https://sandbox.payments.example.net/v1/refunds
      |! E   Retry-After: 30
      |. tests/unit/test_refunds.py:14: client = PaymentsClient(api_key=os.environ["PAYMENTS_SANDBOX_KEY"])
      |. 7 other pipelines ran unit tests in the same minute`,
      diag: ["A unit test calls the real payment sandbox and hits its rate limit :: The error is a 429 from an external host in a unit test.",
        "The refund logic is wrong :: The test never reached an assertion.",
        "The sandbox key expired :: An expired key gives 401, not 429.",
        "The runner has no internet :: The request got an answer from the vendor."],
      fix: ["Stub PaymentsClient in unit tests and move vendor checks to a separate contract job :: Unit tests no longer depend on the vendor.",
        "Add a 30 second retry :: Slower runs and still fails at busy times.",
        "Ask the vendor for a higher limit :: The test still depends on their uptime.",
        "Run unit tests one pipeline at a time :: Queues every team behind a vendor limit."] },
  }),
  P({
    id: "parallel-test-race", category: C.test, title: "Tests race each other when run in parallel",
    symptom: "Turning on parallel test workers cut time in half and added random failures about duplicate keys and missing rows.",
    why: "All workers use the same test database and the same fixed IDs. Two tests insert or delete the same rows at the same time.",
    detect: "Failures appear only with parallelism. Errors are unique constraint violations or rows deleted under another test.",
    fixNow: "Run the affected tests serially while you fix isolation.",
    fixLong: "Give each worker its own database or schema, use unique generated IDs and wrap tests in transactions that roll back.",
    tradeoff: "Per-worker databases need setup time. They are what makes parallel tests trustworthy.",
    talk: "Parallel tests need their own data. One schema per worker fixes most of it.",
    trigger: "Enabling parallel workers on a suite built for serial runs.",
    rootCause: "Tests shared a database and used fixed identifiers.",
    lesson: "Parallelism exposes every shared thing your tests touch.",
    basics: "Running tests side by side saves time. But if two tests write to the same table with the same IDs at the same moment, they collide. Each test is fine alone. Together they trip over each other.",
    steps: "The team enables 4 parallel workers | All workers point at one test database | Two tests insert user id 1 at once | One gets a duplicate key error | The team gives each worker its own schema",
    terms: "Race condition = A bug where the result depends on timing between concurrent actions | Unique constraint = A database rule that forbids duplicate values",
    advanced: "pytest-xdist exposes a worker id that you can use to name a schema per worker. Jest has JEST_WORKER_ID for the same purpose. Template databases in Postgres make creating a fresh database per worker fast.",
    pipe: { tool: "gha", stage: "integration", exit: 1, cmd: "pytest -n 4 tests/integration",
      log: `
      |[gw2] PASSED tests/integration/test_signup.py::test_creates_user
      |[gw0] FAILED tests/integration/test_admin.py::test_create_admin
      |! E   psycopg.errors.UniqueViolation: duplicate key value violates unique constraint "users_pkey"
      |! E   DETAIL:  Key (id)=(1) already exists.
      |. both tests insert User(id=1) into DATABASE_URL=postgres://ci@db/test (shared by all workers)`,
      diag: ["Parallel workers share one database and two tests insert the same fixed id :: Duplicate key on id 1 with a single shared DATABASE_URL.",
        "The users table migration is missing :: The table exists and enforced its primary key.",
        "Postgres is overloaded :: Overload gives timeouts, not unique violations.",
        "The signup code creates duplicate users :: The collision is between two different tests."],
      fix: ["Give each xdist worker its own schema and use generated ids :: Tests can no longer collide.",
        "Turn parallelism off for good :: The suite returns to double the time.",
        "Retry failed tests once :: Collisions are hidden and data bugs slip by.",
        "Truncate all tables before each test :: Other workers lose their rows mid-test."] },
  }),
  P({
    id: "port-in-use", category: C.test, title: "Test server cannot start: address already in use",
    symptom: "Integration tests fail with EADDRINUSE on port 3000 on self-hosted runners. On hosted runners they pass.",
    why: "A previous job on the same runner left a server process running, or two jobs run on one host and both bind a fixed port.",
    detect: "The error names the port. lsof or ss on the runner shows which process holds it.",
    fixNow: "Kill the stray process and clean the runner.",
    fixLong: "Bind to port 0 to get a free port, run tests in containers and use ephemeral runners.",
    tradeoff: "Dynamic ports need the test to read back the chosen port. It is a small change.",
    talk: "Fixed ports collide on shared hosts. I use port 0 and ephemeral or containerised runners.",
    trigger: "A job that did not stop its test server.",
    rootCause: "Tests used a fixed port on runners that are reused or shared.",
    lesson: "Never assume a port is free on a shared machine.",
    basics: "A server listens on a numbered port, like a door number. Only one program can use a door at a time. If an old test server from an earlier job is still using door 3000, the new one cannot open it.",
    steps: "An earlier job crashes and leaves a node server running | The runner is reused for the next job | The new test tries to listen on 3000 | The OS refuses with EADDRINUSE | The team switches to random ports and ephemeral runners",
    terms: "Port = A number that identifies a network service on a host | EADDRINUSE = The error when a port is already taken",
    advanced: "Port 0 asks the operating system for any free port, and server.address().port tells you which one you got. Process supervisors in CI should kill the job's process group on exit. Containers give each job its own network namespace.",
    pipe: { tool: "jenkins", stage: "integration", exit: 1, cmd: "npm run test:integration",
      log: `
      |> server listening attempt on 0.0.0.0:3000
      |! Error: listen EADDRINUSE: address already in use 0.0.0.0:3000
      |!     at Server.setupListenHandle [as _listen2] (node:net:1904:16)
      |. + ss -ltnp | grep 3000
      |. LISTEN 0 511 0.0.0.0:3000 users:(("node",pid=48812)) started 2 days ago by job orders-ci #4411`,
      diag: ["A leftover server from an old job still holds port 3000 on this agent :: ss shows a node process from job 4411 two days ago.",
        "The app has a bug binding the port :: Any process would fail to bind a taken port.",
        "The firewall blocks port 3000 :: A firewall does not cause EADDRINUSE.",
        "Node is out of memory :: The error is about the address, not memory."],
      fix: ["Kill the stray process, bind tests to port 0 and run on ephemeral agents :: No fixed port to collide on.",
        "Change the port to 3001 :: The next leftover process takes 3001.",
        "Retry the job on the same agent :: The port is still taken.",
        "Reboot the agent every day :: Collisions still happen between reboots."] },
  }),
  P({
    id: "test-db-not-migrated", category: C.test, title: "Integration tests fail: relation does not exist",
    symptom: "Integration tests fail with relation does not exist for a table added in this pull request.",
    why: "The CI job starts a fresh database and runs tests, but the migration step runs a fixed list of old scripts or was skipped. The new table was never created.",
    detect: "The error names the new table. Check whether migrations ran in the job log and which version the database is at.",
    fixNow: "Run the migration tool against the test database before tests.",
    fixLong: "Make the test setup run all migrations from scratch on every job. Fail if the schema version does not match the latest migration.",
    tradeoff: "Running migrations each time takes seconds. Using a stale snapshot is faster and lies.",
    talk: "Tests must run against the schema the code expects. I run migrations in test setup and check the version.",
    trigger: "A new migration with a CI job that did not apply it.",
    rootCause: "The test database was built by a separate, stale step.",
    lesson: "Build test schemas the same way you build prod schemas.",
    basics: "The database needs its tables created before tests can use them. Migrations are the scripts that create them. If CI forgets to run the new script, the table is missing and every test that needs it fails.",
    steps: "A pull request adds a refunds table migration | The CI job restores a database snapshot from last month | Migrations are not run after the restore | Tests query refunds and fail | The team runs migrations in setup",
    terms: "Migration = A versioned script that changes the database schema | Schema version = The latest migration applied to a database",
    advanced: "Snapshot restores can speed up setup, but always follow them with a migration run so new scripts apply. A test that compares the migrated schema with the ORM models catches missing migrations too. Some teams also fail the job if the schema version in the database is older than the newest migration file in the repository.",
    pipe: { tool: "gitlab", stage: "integration", exit: 1, cmd: "bundle exec rspec spec/integration",
      log: `
      |. restoring db snapshot test-2025-12-01.sql (schema_migrations max = 20251128)
      |. skipping db:migrate (CI_FAST_SETUP=1)
      |! ActiveRecord::StatementInvalid:
      |!   PG::UndefinedTable: ERROR:  relation "refunds" does not exist
      |! # ./spec/integration/refunds_spec.rb:12
      |. db/migrate/20260110120000_create_refunds.rb present in repo`,
      diag: ["The job restores an old snapshot and skips migrations, so the new refunds table was never created :: The snapshot is from December and db:migrate is skipped.",
        "The migration file has a syntax error :: It never ran, so it could not fail.",
        "Postgres is down :: Postgres answered with a precise missing table error.",
        "The spec uses the wrong table name :: The name matches the new migration."],
      fix: ["Always run db:migrate after restoring the snapshot :: The schema is current for every job.",
        "Remove the refunds tests :: The new feature goes untested.",
        "Update the snapshot by hand :: It goes stale again on the next migration.",
        "Rerun the pipeline :: The setup is the same every time."] },
  }),
  P({
    id: "snapshot-blind-update", category: C.test, title: "Snapshot tests updated blindly hide a regression",
    symptom: "A UI bug shipped even though snapshot tests exist. The pull request that caused it updated 40 snapshots with one command.",
    why: "Snapshot tests compare output with a saved copy. When many snapshots change, people run the update flag and commit without reading the diff. The test then confirms the new, broken output.",
    detect: "Look for pull requests with large snapshot updates and no explanation. In CI, the snapshot check passes but a visual or behaviour check fails.",
    fixNow: "Revert the snapshot update and review each changed snapshot.",
    fixLong: "Keep snapshots small and focused, require review of snapshot diffs and fail CI if snapshots are written during CI runs.",
    tradeoff: "Small snapshots take more effort to write. Huge snapshots get rubber stamped.",
    talk: "A snapshot test is only as good as the review of its diffs. I keep them small and make CI fail on obsolete or written snapshots.",
    trigger: "A refactor that changed many snapshots at once.",
    rootCause: "Snapshot updates were accepted without review.",
    lesson: "A test you update without reading is no longer a test.",
    basics: "A snapshot test saves what a component looked like and complains when it changes. If you change many things at once, it is tempting to accept all new pictures without looking. Then a real mistake gets saved as the new correct answer.",
    steps: "A refactor touches a shared Button component | 40 snapshot files change | The author runs the update flag and commits | One snapshot now shows a missing price | The e2e smoke test in staging catches it",
    terms: "Snapshot test = A test that compares output with a stored copy | Update flag = A command option that overwrites stored snapshots",
    advanced: "Jest runs with --ci to refuse writing new snapshots in CI, so missing snapshots fail instead of being silently created. Inline snapshots keep the expected output next to the test, which makes review easier. Visual regression tools show image diffs that are easier to judge than serialized trees.",
    pipe: { tool: "gha", stage: "smoke", exit: 1, cmd: "npx playwright test smoke/",
      log: `
      |Running 6 tests using 2 workers
      |  ✓ home loads (1.2s)
      |! ✘ product page shows the price (3.4s)
      |!   Error: expect(locator).toBeVisible() failed
      |!   Locator: getByTestId('price')
      |. PR #2290: "refactor button" updated 40 files under __snapshots__/ with jest -u
      |. snapshot ProductCard.test.tsx.snap: removed <span data-testid="price">`,
      diag: ["The refactor removed the price element and the snapshot update blessed it without review :: The snapshot diff shows the price span removed in a bulk update.",
        "Playwright is flaky :: The price element is genuinely gone from the snapshot and the page.",
        "Staging data has no prices :: The element itself is missing, not its value.",
        "The smoke test selector is wrong :: The test id existed before the refactor."],
      fix: ["Restore the price element, review each snapshot change and run Jest with --ci :: The regression is fixed and blind updates are harder.",
        "Update the smoke test to not check the price :: The missing price ships to customers.",
        "Run jest -u again :: It saves the broken output a second time.",
        "Retry the smoke job :: The element is missing every time."] },
  }),
  P({
    id: "coverage-gate-drop", category: C.test, title: "Coverage gate fails after a large file is added",
    symptom: "The pipeline fails with coverage 78.2 percent below the 80 percent threshold. The pull request adds a new module and its tests.",
    why: "A global coverage threshold compares the total. A large new file with few tests pulls the total down. The gate blocks the change even though older code did not change.",
    detect: "Look at the coverage report per file. The new file has low coverage.",
    fixNow: "Add tests for the important paths of the new module.",
    fixLong: "Gate on coverage of changed lines in the pull request rather than only on a global number. Do not chase 100 percent.",
    tradeoff: "Lowering the threshold makes the gate useless. Excluding the file hides untested code.",
    talk: "A coverage gate should push tests for new code. I prefer diff coverage over a global number that punishes or rewards the wrong things.",
    trigger: "A large module merged with thin tests.",
    rootCause: "New code was not tested enough and the gate only saw the total.",
    lesson: "Measure coverage where the change is.",
    basics: "Coverage measures how much code runs during tests. Many teams require a minimum. When you add a big file with few tests, the overall number drops below the line and the pipeline stops you.",
    steps: "A team adds an 800 line import module | Its tests only cover the happy path | Total coverage drops from 81 to 78 percent | The gate fails the pipeline | The team adds tests for error paths",
    terms: "Code coverage = The share of code lines run by tests | Diff coverage = Coverage of only the lines changed in a pull request",
    advanced: "Coverage says what ran, not what was checked. A test with no assertions still adds coverage. Mutation testing measures whether tests would catch changes. Combine a modest global floor with a stricter diff coverage target.",
    pipe: { tool: "gitlab", stage: "unit", exit: 1, cmd: "npm test -- --coverage",
      log: `
      |File                 | % Stmts | % Branch | % Lines
      |src/import/csv.ts    |   31.4  |   12.5   |   30.9
      |src/orders/*.ts      |   92.1  |   85.0   |   91.7
      |All files            |   78.2  |   69.4   |   78.0
      |! Jest: "global" coverage threshold for lines (80%) not met: 78.0%`,
      diag: ["The new csv import module has about 31 percent coverage and drags the total below 80 :: The per-file table shows csv.ts far below everything else.",
        "Some tests failed :: The failure is the coverage threshold, not a test.",
        "The coverage tool is misconfigured :: Other files report normal numbers.",
        "Old code lost tests :: orders files are still above 90 percent."],
      fix: ["Add tests for csv.ts error and edge paths and gate on diff coverage :: New code is tested and the gate measures the change.",
        "Lower the threshold to 75 percent :: The bar drops for everyone.",
        "Exclude src/import from coverage :: The untested code becomes invisible.",
        "Add a test that imports csv.ts without assertions :: Coverage rises and nothing is checked."] },
  }),
  P({
    id: "mocks-hide-contract-break", category: C.test, title: "Mocks pass while the real API changed",
    symptom: "All tests are green but the service fails in staging calling another team's API. The response field was renamed.",
    why: "Unit tests mock the other service with a hand-written response. The provider renamed a field. Mocks still return the old shape, so nothing in your pipeline notices.",
    detect: "Staging errors show a missing field. Compare the provider's current schema with your mock data.",
    fixNow: "Update the client to the new field and coordinate with the provider about the change.",
    fixLong: "Use consumer-driven contract tests so the provider's pipeline fails when it breaks a consumer's expectations.",
    tradeoff: "Contract testing needs both teams to adopt it. It replaces late staging surprises with early, specific failures.",
    talk: "Mocks encode your assumptions, so they never notice when the provider changes. Contract tests make the provider check those assumptions on every build.",
    trigger: "The provider renamed a field in a minor release.",
    rootCause: "Nothing tested the consumer's expectations against the real provider.",
    lesson: "A mock is a promise nobody else signed.",
    basics: "When your code calls another service, tests often use a fake version that answers the way you expect. If the real service changes its answers, your fake does not, so tests keep passing while the real thing breaks.",
    steps: "The orders service mocks the customer API | The customer team renames fullName to displayName | Their release ships to staging | Orders unit tests still pass with the old mock | Smoke tests in staging fail on the missing field",
    terms: "Mock = A fake dependency used in tests | Contract test = A test that checks two services agree on the shape of requests and responses",
    advanced: "Pact stores consumer expectations as pacts that the provider verifies in its own pipeline, and can-i-deploy checks compatibility before release. Schema registries and OpenAPI diff tools catch breaking changes at the provider. Version APIs and deprecate fields before removing them.",
    pipe: { tool: "gha", stage: "smoke", exit: 1, cmd: "npm run smoke -- --env staging",
      log: `
      |! ✗ order confirmation shows customer name
      |!   TypeError: Cannot read properties of undefined (reading 'split')
      |!     at formatName (src/clients/customer.ts:31:24)
      |. GET https://customer.staging.internal/v2/customers/812 -> {"id":812,"displayName":"Ada L"}
      |. unit tests: 214 passed (customer client mocked with fixtures/customer.json containing "fullName")`,
      diag: ["The customer API renamed fullName to displayName and the unit test mock still uses the old field :: The real response has displayName while fixtures use fullName.",
        "Staging data is missing names :: The response contains a name under a different key.",
        "formatName has a new bug :: The code is unchanged and expects fullName.",
        "The staging deploy failed :: The service ran and called the API."],
      fix: ["Update the client to displayName and add a consumer contract that the customer team verifies :: Today's break is fixed and the next one fails in their pipeline.",
        "Update the mock fixture only :: Unit tests break correctly but no process stops it next time.",
        "Skip the smoke test :: The bug goes to prod.",
        "Ask the customer team to rename it back :: It may help today but nothing prevents the next change."] },
  }),
  P({
    id: "wait-for-dependency", category: C.test, title: "Integration tests start before the database is ready",
    symptom: "The first integration tests fail with connection refused and later ones pass. It happens on cold runners.",
    why: "The pipeline starts a database container and immediately runs tests. The container is running but the database inside is still initialising, so early connections are refused.",
    detect: "Connection refused errors at the start only. Container logs show the database ready message after the first failures.",
    fixNow: "Add a health check or wait-for step that blocks until the database accepts connections.",
    fixLong: "Use service containers with health checks, or testcontainers wait strategies, so tests start only when dependencies are ready.",
    tradeoff: "A fixed sleep is simpler but either wastes time or is too short.",
    talk: "Running is not ready. I wait on a real readiness check for test dependencies.",
    trigger: "A cold runner pulling and initialising the database image.",
    rootCause: "The pipeline treated container started as dependency ready.",
    lesson: "Wait on readiness, not on start.",
    basics: "Starting a database takes a few seconds after its container starts. If tests begin immediately, they knock on a door that is not open yet. Waiting until the database says it is ready avoids this.",
    steps: "The job starts a Postgres service container | Tests begin as soon as the container is running | Postgres is still running init scripts | The first connections are refused | The team adds a health check with pg_isready",
    terms: "Health check = A command that tells whether a service is ready | Service container = A container started next to the job for tests to use",
    advanced: "GitHub Actions service containers support health check options so the job waits. Docker compose depends_on with condition service_healthy does the same. Testcontainers has wait strategies for log lines or ports.",
    pipe: { tool: "gha", stage: "integration", exit: 1, cmd: "go test ./integration/...",
      log: `
      |. Starting postgres service container
      |. /usr/bin/docker create --name postgres_5a1c --network github_network -p 5432:5432 postgres:16
      |! --- FAIL: TestCreateOrder (0.01s)
      |!     db_test.go:22: dial tcp 127.0.0.1:5432: connect: connection refused
      |! --- FAIL: TestListOrders (0.01s)
      |+ --- PASS: TestRefundOrder (0.08s)
      |. postgres log: 09:12:11.902 database system is ready to accept connections (3.1s after tests started)`,
      diag: ["Tests started before Postgres finished starting because there is no health check :: Early tests are refused and Postgres reports ready seconds later.",
        "Postgres crashed :: Later tests pass against the same database.",
        "The test uses the wrong port :: Later tests connect on the same port.",
        "The orders code leaks connections :: The failures are at startup, not exhaustion."],
      fix: ["Add a pg_isready health check to the service so the job waits :: Tests start only when the database accepts connections.",
        "Add sleep 30 before tests :: Wastes time on fast runners and may still be short.",
        "Retry each test on connection errors :: Hides real connection bugs.",
        "Run tests twice :: Doubles time and does not fix the order."] },
  }),
  P({
    id: "brittle-e2e-selectors", category: C.test, title: "End-to-end tests break on every UI tweak",
    symptom: "A copy change to a button label breaks ten Playwright tests. The feature works fine.",
    why: "The tests find elements by text, CSS classes or deep DOM paths. Harmless UI changes move or rename those, so tests fail without a real regression.",
    detect: "The failure is element not found, and a screenshot shows the element is present with different text or classes.",
    fixNow: "Update the selectors to stable roles or test ids.",
    fixLong: "Select by accessible role and name or by dedicated test ids. Keep end-to-end tests few and focused on key user flows.",
    tradeoff: "Test ids add attributes to markup. They make intent explicit and stop churn.",
    talk: "E2E tests should break when behaviour breaks, not when styling changes. I use roles and test ids and keep the suite small.",
    trigger: "A copy change from Place order to Buy now.",
    rootCause: "Selectors were coupled to presentation details.",
    lesson: "Tie tests to intent, not to looks.",
    basics: "End-to-end tests click through the app like a user. They need a way to find buttons. If they find a button by its exact words or colour class, any small design change breaks them even though the app still works.",
    steps: "Tests find the checkout button by its text Place order | Marketing changes the label to Buy now | The app works and users are happy | Ten tests fail with element not found | The team switches to role and test id selectors",
    terms: "Selector = The rule a test uses to find an element | Test id = An attribute added only so tests can find an element",
    advanced: "Playwright and Testing Library recommend getByRole with an accessible name, which also nudges the UI toward accessibility. Trace viewers and screenshots on failure make diagnosis fast. Avoid nth-child and long CSS chains completely.",
    pipe: { tool: "gitlab", stage: "smoke", exit: 1, cmd: "npx playwright test",
      log: `
      |! ✘ checkout › can place an order (30.1s)
      |!   TimeoutError: locator.click: Timeout 30000ms exceeded.
      |!   waiting for locator('text=Place order')
      |. screenshot: checkout-page.png shows a button labelled "Buy now"
      |. + git log -1 --format=%s
      |. copy: rename Place order to Buy now`,
      diag: ["The test selects the button by its old text and the label changed :: The screenshot shows the button with the new label.",
        "The checkout page is broken :: The button is visible and enabled in the screenshot.",
        "The timeout is too short :: The element with that text will never appear.",
        "Playwright browsers are outdated :: The page rendered fine."],
      fix: ["Select the button by role and test id instead of text :: Copy changes no longer break tests.",
        "Change the selector to text=Buy now :: It breaks again on the next copy change.",
        "Raise the timeout to 60 seconds :: Waits longer for text that will not appear.",
        "Delete the checkout test :: The most important user flow loses coverage."] },
  }),
  P({
    id: "ci-only-secret-test", category: C.test, title: "Test passes locally and fails in CI: missing secret on fork PRs",
    symptom: "Tests pass on branches in the main repository and fail on pull requests from forks with an empty API key error.",
    why: "CI platforms do not give secrets to workflows triggered by pull requests from forks, to stop secret theft. Tests that need a secret fail there.",
    detect: "Failures only on fork pull requests. The variable is empty in those runs.",
    fixNow: "Skip or stub secret-dependent tests on fork pull requests with a clear message.",
    fixLong: "Design unit tests to need no secrets. Run secret-dependent integration tests after merge or with a maintainer-approved trusted workflow.",
    tradeoff: "Giving secrets to forks would make tests pass and let anyone steal them.",
    talk: "Forks never get secrets, by design. Tests that need them belong in a trusted post-merge or approved job.",
    trigger: "An outside contributor's pull request.",
    rootCause: "Pull request tests depended on secrets that forks never receive.",
    lesson: "Untrusted code must never see secrets. Design tests around that.",
    basics: "Open source projects get changes from strangers. CI does not hand passwords to a stranger's code, or they could steal them. If a test needs a password, it fails for strangers' changes.",
    steps: "A test calls a maps API with a key from CI secrets | A contributor opens a pull request from a fork | CI runs without secrets for safety | The key is empty and the test fails | Maintainers move that test to a trusted job",
    terms: "Fork = A copy of a repository under another account | Trusted workflow = A workflow that only runs code already approved by maintainers",
    advanced: "On GitHub, pull_request from forks gets no secrets and a read-only token. pull_request_target runs with secrets in the base repository context, which is dangerous if it checks out and runs the fork's code. Use labels or environments with required reviewers to gate trusted runs.",
    pipe: { tool: "gha", stage: "integration", exit: 1, cmd: "npm run test:integration",
      log: `
      |. Secret source: None
      |. GITHUB_TOKEN Permissions: Contents: read, Metadata: read
      |! ● geocoder › resolves an address
      |!   Error: MAPS_API_KEY is empty`,
      diag: ["Fork pull requests do not receive secrets, so MAPS_API_KEY is empty :: Secret source is None, which is what GitHub shows for pull requests from forks, and the key is empty.",
        "The maps key was revoked :: A revoked key gives a 401 from the maps API, not an empty variable.",
        "The contributor broke the geocoder :: The test fails before any geocoding happens.",
        "The CI runner has no internet :: The error is an empty key, not a network error."],
      fix: ["Stub the maps client in pull request tests and run the real call in a trusted post-merge job :: Fork pull requests pass and secrets stay safe.",
        "Switch the workflow to pull_request_target and check out the fork :: Untrusted code then runs with your secrets.",
        "Hardcode a key in the test :: The key leaks to the public.",
        "Ask contributors to add their own key :: They cannot set secrets in your repository."] },
  }),
  P({
    id: "random-seed-test", category: C.test, title: "A test fails only with some random seeds",
    symptom: "A property or data-generation test fails once in a while with different inputs each time. Nobody can reproduce it locally.",
    why: "The test uses random data without a fixed or recorded seed. Most inputs pass. Rare inputs, such as an empty string or a leap day, hit a real bug. Without the seed nobody can replay it.",
    detect: "Look for random generators in tests. Check whether the framework prints the seed. Run many iterations locally.",
    fixNow: "Print and record the seed, reproduce with it and fix the edge case it found.",
    fixLong: "Always log the seed and allow passing it in. Keep randomized tests, they find real bugs, but make them reproducible.",
    tradeoff: "Fixing the seed forever makes tests stable and stops them from finding new cases. Log seeds instead.",
    talk: "Random tests are great at finding edge cases if the seed is logged. I make every failure replayable.",
    trigger: "A random input that hit an untested edge case.",
    rootCause: "The test used randomness without logging a seed to reproduce it.",
    lesson: "Random is fine. Unrepeatable is not.",
    basics: "Some tests try random inputs to find surprises. That is useful. But if the test does not record which random numbers it used, when it fails nobody can rerun the same case to see the bug.",
    steps: "A slug generator test uses random names | One run gets a name made only of emoji | The slug becomes empty and the test fails | Nobody can reproduce it because the seed was not logged | The team logs seeds and fixes the empty slug case",
    terms: "Seed = The starting value that makes a random sequence repeatable | Property-based test = A test that checks a rule over many generated inputs",
    advanced: "Hypothesis and fast-check record failing examples and shrink them to the smallest failing input. Jest and pytest plugins can set a global seed per run and print it. Treat a seed failure as a real bug report, not as flakiness.",
    pipe: { tool: "gha", stage: "unit", exit: 1, cmd: "pytest tests/test_slugs.py",
      log: `
      |! FAILED tests/test_slugs.py::test_slug_is_never_empty
      |! AssertionError: assert '' != ''
      |!  where '' = slugify('🎉🎉')
      |. Falsifying example: test_slug_is_never_empty(name='🎉🎉')
      |. You can reproduce this example by temporarily adding @reproduce_failure('6.112.0', b'AXicY2BgYAAAAAQAAQ==')`,
      diag: ["Random input found a real bug: slugify returns an empty string for emoji-only names :: The falsifying example is emoji only and the slug is empty.",
        "The test is flaky and should be retried :: The failing input is recorded and fails every time.",
        "Hypothesis is broken :: It produced a valid input and a reproduction blob.",
        "The runner locale is wrong :: The bug is in handling non-letter characters."],
      fix: ["Make slugify fall back to a safe value for names with no letters and keep the generated test :: The real bug is fixed and the test keeps hunting.",
        "Pin a seed so the emoji case never comes up :: The bug stays for real users with emoji names.",
        "Filter emoji out of generated names :: The test stops exploring the case that found the bug.",
        "Mark the test as flaky :: A real bug gets labelled as noise."] },
  }),
  P({
    id: "float-compare-test", category: C.test, title: "Floating point comparison fails on another CPU",
    symptom: "A pricing test fails on ARM runners with 0.30000000000000004 not equal to 0.3. It passes on x86 laptops.",
    why: "Floating point math is approximate. Small differences in operation order or CPU instructions change the last digits. Exact equality on floats is fragile, and money should not be floats at all.",
    detect: "The values differ only in the last digits. The code adds or multiplies floats for money.",
    fixNow: "Compare with a tolerance in the test.",
    fixLong: "Use integer cents or a decimal type for money. Use approximate comparisons for real numbers.",
    tradeoff: "Changing money handling touches more code. It removes a class of rounding bugs for good.",
    talk: "Never use exact equality on floats, and never use floats for money. Decimal or integer cents, and approx in tests.",
    trigger: "Adding ARM runners to the matrix.",
    rootCause: "Money represented as binary floating point and compared exactly.",
    lesson: "Pick number types that match the meaning of the number.",
    basics: "Computers store most decimal fractions approximately. 0.1 plus 0.2 is not exactly 0.3 inside the machine. Tiny differences depend on the CPU. A test that demands an exact match fails on some machines.",
    steps: "Prices are stored as floats | A test checks a discount equals exactly 0.3 | ARM runners join the matrix | A slightly different result appears in the last digit | The team switches money to integer cents",
    terms: "Floating point = A way to store approximate real numbers | Decimal type = A number type that stores base 10 fractions exactly",
    advanced: "Fused multiply-add instructions and compiler optimisation can change float results across platforms. pytest.approx and toBeCloseTo compare with tolerances. For money, store minor units as integers or use Decimal with explicit rounding rules.",
    pipe: { tool: "gitlab", stage: "unit", exit: 1, cmd: "npm test",
      log: `
      |. matrix: { arch: arm64 }
      |! ● discounts › applies 10 percent to 3.00
      |!   expect(received).toBe(expected) // Object.is equality
      |!   Expected: 0.3
      |!   Received: 0.30000000000000004`,
      diag: ["The test compares floats exactly and money is stored as floats :: The values differ only in the last digit.",
        "The discount rule is wrong :: The result is correct within float precision.",
        "The ARM runner is faulty :: Float differences across platforms are expected behaviour.",
        "Jest changed toBe :: toBe uses exact equality as always."],
      fix: ["Store money as integer cents and compare exactly, or use toBeCloseTo for real numbers :: The comparison matches the meaning of the value.",
        "Drop ARM from the matrix :: The bug stays for ARM users.",
        "Round to 2 digits in the test only :: The code still accumulates float errors.",
        "Use toEqual instead of toBe :: It is still exact equality."] },
  }),
  P({
    id: "env-var-pollution", category: C.test, title: "A test sets an environment variable and breaks later tests",
    symptom: "Tests that read configuration fail with production URLs in CI. Run alone they pass.",
    why: "One test sets process environment variables to simulate prod and never restores them. Later tests in the same process read prod values.",
    detect: "Print environment at the failing test. Search tests for direct writes to the environment.",
    fixNow: "Restore the environment after the offending test.",
    fixLong: "Use helpers that set and restore environment automatically. Inject config into code instead of reading globals.",
    tradeoff: "Dependency injection takes a refactor. It makes tests independent of process state.",
    talk: "Environment variables are global state. I inject config and use set-and-restore helpers in tests.",
    trigger: "A test that changed NODE_ENV and API_URL.",
    rootCause: "Tests mutated process-wide environment without cleanup.",
    lesson: "Global state in tests always leaks eventually.",
    basics: "Environment variables are settings shared by the whole running program. If one test changes them to pretend it is in production and forgets to change them back, every later test thinks it is in production too.",
    steps: "A test sets API_URL to the prod value | It has no cleanup step | Later tests read config from the environment | They try to call prod URLs and fail | The team adds an automatic restore helper",
    terms: "Environment variable = A process-wide named setting | Dependency injection = Passing dependencies in instead of reading globals",
    advanced: "pytest monkeypatch.setenv restores automatically. Jest can snapshot process.env in beforeEach and restore it after. Config loaded once at import time is a common trap, because later changes to the environment do not apply.",
    pipe: { tool: "gha", stage: "unit", exit: 1, cmd: "npm test",
      log: `
      |! ● api client › uses the staging URL in tests
      |!   Expected: "http://localhost:4010"
      |!   Received: "https://api.example.com"
      |. src/config.prod.test.ts:8: process.env.API_URL = "https://api.example.com"  (no afterEach restore)
      |. passes alone: npx jest src/api/client.test.ts`,
      diag: ["config.prod.test.ts sets API_URL and never restores it :: The leaked value shows up in a later test and the test passes alone.",
        "The staging mock server is down :: The client never tried localhost.",
        "The client defaults to prod :: It reads API_URL, which was changed by another test.",
        "Jest caches modules incorrectly :: The value comes from process.env."],
      fix: ["Restore process.env after each test and inject config into the client :: No test sees another test's settings.",
        "Run config.prod.test.ts last :: Order coupling remains.",
        "Hardcode localhost in the client :: Breaks the real config.",
        "Set API_URL again at the top of every test :: Fragile and easy to forget."] },
  }),
  P({
    id: "fixture-mutation", category: C.test, title: "A test mutates a shared fixture object",
    symptom: "Tests in one file fail depending on which ran first. The failing assertion sees a cart with items it never added.",
    why: "Tests import the same fixture object and one test pushes items into it. Since it is the same object in memory, later tests see the change.",
    detect: "The unexpected data matches what another test added. The fixture is a module-level object.",
    fixNow: "Clone the fixture in the test that modifies it.",
    fixLong: "Use factory functions that return fresh objects, or freeze fixtures so mutation throws.",
    tradeoff: "Factories add a few lines. They make tests independent.",
    talk: "Shared fixture objects leak between tests. I use factories that return fresh data.",
    trigger: "A new test that added items to the shared cart fixture.",
    rootCause: "Mutable fixture objects were shared by reference between tests.",
    lesson: "Give each test its own copy of test data.",
    basics: "A fixture is sample data for tests. If all tests share one copy and one test changes it, the others see the change. It is like sharing one notebook and someone writing in it.",
    steps: "A cart fixture is exported as an object | A new test pushes an item into it | Later tests expect an empty cart | They see one item and fail | The team switches to a makeCart factory",
    terms: "Fixture = Prepared data used by tests | Factory function = A function that builds fresh test data each call",
    advanced: "Object.freeze, or deep freeze helpers, turn silent mutation into an immediate error. Libraries like fishery or factory_bot build fresh objects with overrides. Snapshot tests on fixtures can also reveal accidental changes.",
    pipe: { tool: "jenkins", stage: "unit", exit: 1, cmd: "npm test",
      log: `
      |! ● cart totals › empty cart has zero total
      |!   Expected: 0
      |!   Received: 19.99
      |. test/fixtures/cart.ts: export const cart = { items: [] }
      |. test/cart.add.test.ts:9: cart.items.push(book)`,
      diag: ["A test pushes into the shared cart fixture and later tests see the item :: The received total equals the book added elsewhere.",
        "The totals function is wrong :: An empty cart would total zero, the cart was not empty.",
        "Jest runs files in random order on purpose :: Order shows the coupling but is not the cause.",
        "The price data changed :: The total equals exactly one leaked item."],
      fix: ["Replace the shared object with a makeCart factory :: Each test starts with a fresh empty cart.",
        "Clear cart.items at the start of the empty cart test only :: Other tests still share the object.",
        "Run that file in band :: Mutation happens within one worker anyway.",
        "Change the expectation to 19.99 :: The test then asserts the bug."] },
  }),
  P({
    id: "test-sharding-imbalance", category: C.test, title: "Test shards are unbalanced and one shard takes forever",
    symptom: "The suite is split into 4 shards. Three finish in 6 minutes, one takes 24. Total pipeline time barely improved.",
    why: "Shards were split by file count. All slow browser tests live in a few files that ended up in one shard.",
    detect: "Compare shard durations. Look at the slowest files and where they landed.",
    fixNow: "Move the slowest files across shards by hand.",
    fixLong: "Split shards by recorded test durations and refresh the timing data regularly.",
    tradeoff: "Timing-based splits need stored timing data. Most CI tools and test runners support it.",
    talk: "Shard by time, not by file count. The slowest shard sets the pipeline time.",
    trigger: "Adding slow end-to-end files to the same folder.",
    rootCause: "Sharding ignored how long each test takes.",
    lesson: "Parallel work is only as fast as its slowest lane.",
    basics: "Sharding splits tests into groups that run at the same time. If one group gets all the slow tests, everyone waits for it. Splitting by time, not by the number of files, keeps groups even.",
    steps: "The team splits tests into 4 shards by file | Slow browser tests sit in one folder | They all land in shard 4 | Shard 4 takes four times longer | The team switches to timing-based splitting",
    terms: "Shard = One slice of a test suite run in parallel | Critical path = The longest chain that decides total time",
    advanced: "Playwright, Jest, pytest-split and CI platforms like CircleCI support timing-based splits. Each shard pays fixed setup cost, so more shards is not always faster. Measure and pick a shard count where setup cost and test time balance.",
    pipe: { tool: "gitlab", stage: "integration", status: "failed", exit: 1, slow: 3, cmd: "npm run test:shard -- --shard=4/4",
      log: `
      |. shard 1/4: 142 files, 6m 02s
      |. shard 2/4: 142 files, 5m 48s
      |. shard 3/4: 142 files, 6m 11s
      |? shard 4/4: 141 files, 24m 37s (includes e2e/checkout/*.spec.ts, e2e/admin/*.spec.ts)
      |! ERROR: Job failed: execution took longer than 20m0s seconds`,
      diag: ["Shards are split by file count and all the slow end-to-end files landed in shard 4 :: Equal file counts with one shard four times slower.",
        "Shard 4 has a hung test :: It finished, just slowly, because of its files.",
        "The runner for shard 4 is slower :: The files it holds explain the time.",
        "Too few shards :: Adding shards keeps the imbalance if splitting stays by count."],
      fix: ["Split shards by recorded test durations :: Each shard gets a similar total time.",
        "Raise the job timeout to 30 minutes :: Pipeline stays slow.",
        "Add 4 more shards split by file :: The slow files may still cluster.",
        "Delete the slow e2e tests :: The main user flows lose coverage."] },
  }),
];
