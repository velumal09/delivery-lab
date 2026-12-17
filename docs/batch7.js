// Batch 7: build failures, as Pipeline console scenarios.
// Plain sentences, no semicolons in prose, public and generic examples only.
import { P, C } from "./pc.js?v=9";

export const BATCH7 = [
  P({
    id: "npm-eresolve", category: C.build, title: "npm ERESOLVE: two packages want different peer versions",
    symptom: "npm install fails with 'ERESOLVE unable to resolve dependency tree'. It worked last week and nobody touched package.json except a single upgrade.",
    why: "npm 7 and later install peer dependencies and refuse a tree where two packages need incompatible versions of the same peer. One upgrade pulled in a plugin that wants the next major of a framework the app still pins.",
    detect: "Read the ERESOLVE block. It names the package that wants the peer, the version it wants and the version found. npm explain on the peer shows who asked for what.",
    fixNow: "Pin the plugin to the last version that supports your framework major, or upgrade the framework too.",
    fixLong: "Upgrade related packages together with a dependency bot group. Avoid legacy-peer-deps as a permanent setting because it hides real conflicts.",
    tradeoff: "Forcing the install gets you green today and a runtime crash later if the versions really are incompatible.",
    talk: "I read the ERESOLVE block before touching anything. It names both sides of the conflict, usually a plugin that wants the next major of its host. Then I line the versions up. I do not reach for --legacy-peer-deps unless I can say why it is safe.",
    trigger: "A single dependency upgrade that raised a peer requirement.",
    rootCause: "Related packages were upgraded one at a time with no check that their peer ranges still agreed.",
    lesson: "Read the resolver output. It usually names the exact pair that disagrees.",
    basics: "Some libraries are plugins for a bigger library and say which versions of it they work with. If one plugin needs version 18 and your app has version 17, npm refuses to guess and stops. The error message lists both sides.",
    steps: "A developer bumps one plugin to its latest version | The new plugin needs the next major of the framework | CI runs npm ci on a clean runner | npm finds two incompatible peer requirements and stops | The engineer reads the ERESOLVE block and aligns versions",
    terms: "Peer dependency = A package your dependency expects you to install yourself in a compatible version | ERESOLVE = The npm error code for an impossible dependency tree",
    advanced: "The flag legacy-peer-deps restores npm 6 behaviour and skips peer installation, and force accepts a broken tree. Both are escape hatches. Overrides in package.json can pin a transitive version on purpose, which is safer because it is explicit and reviewed. Group framework and plugin upgrades in one pull request.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "npm ci",
      log: `
      |npm ERR! code ERESOLVE
      |! npm ERR! ERESOLVE unable to resolve dependency tree
      |npm ERR!
      |npm ERR! While resolving: web-app@3.4.0
      |npm ERR! Found: react@17.0.2
      |npm ERR! node_modules/react
      |npm ERR!   react@"^17.0.2" from the root project
      |npm ERR!
      |! npm ERR! Could not resolve dependency:
      |! npm ERR! peer react@"^18.2.0" from react-select-plus@6.1.0
      |npm ERR! node_modules/react-select-plus
      |npm ERR!   react-select-plus@"^6.1.0" from the root project
      |? npm ERR! Fix the upstream dependency conflict, or retry with --force or --legacy-peer-deps
      |. npm ERR! A complete log of this run can be found in /home/runner/.npm/_logs/2026-01-14T09_12_41_088Z-debug-0.log`,
      diag: ["react-select-plus 6.1.0 needs react 18 as a peer but the app pins react 17 :: The \"Could not resolve dependency\" block in the log names both the peer and the version npm found.",
        "The npm registry is down :: A registry outage gives network errors like ETIMEDOUT or 503, not a resolution error.",
        "The lockfile is corrupted :: A corrupted lockfile fails to parse. This log shows npm resolving versions and finding a real conflict.",
        "Node is too old for npm ci :: The resolver ran and gave a specific peer conflict, so the runtime is not the problem."],
      fix: ["Pin react-select-plus to the last 5.x release that supports react 17, or upgrade react and the plugin together :: Aligning the versions removes the conflict and keeps the tree honest.",
        "Add --force to npm ci :: Force installs a tree npm knows is wrong. The plugin may then crash at runtime.",
        "Delete package-lock.json and run npm install :: The conflict is in the declared ranges, so a fresh lock hits the same error and loses your pins.",
        "Clear the npm cache in CI :: The cache only stores downloaded tarballs. It has nothing to do with peer ranges."] },
  }),
  P({
    id: "lockfile-out-of-sync", category: C.build, title: "npm ci fails: package.json and the lockfile disagree",
    symptom: "CI fails at install with a message that package.json and package-lock.json are not in sync. It installs fine on the laptop of the person who made the change.",
    why: "npm ci installs exactly what the lockfile says and refuses to run if package.json asks for something the lockfile lacks. The developer edited package.json, ran npm install locally which updated their lockfile, and then forgot to commit it.",
    detect: "The error lists the missing or invalid packages. git diff shows package.json changed in the pull request but package-lock.json did not.",
    fixNow: "Run npm install locally, commit the updated lockfile and push.",
    fixLong: "Add a pre-commit hook or a CI check that fails early when the lockfile is stale. Keep npm ci in CI because it is the strict mode you want.",
    tradeoff: "Switching CI to npm install makes the error vanish and silently resolves new versions, which is how builds drift.",
    talk: "Commit the lockfile. npm ci is doing its job.",
    trigger: "A manifest change pushed without the matching lockfile.",
    rootCause: "Nothing checked that the lockfile was committed with every manifest change.",
    lesson: "The lockfile is part of the change. Commit it every time the manifest moves.",
    basics: "package.json says roughly which libraries you want. The lockfile says exactly which versions you got. CI uses the exact list so every build is the same. If you change the wish list but not the exact list, CI stops and asks you to make them agree.",
    steps: "A developer adds a new dependency to package.json | Their local npm install updates the lockfile | Only package.json is staged and committed | CI runs npm ci, which checks both files | npm stops with a sync error and the developer commits the lockfile",
    terms: "npm ci = A strict install that uses only the lockfile and fails on mismatch | Lockfile = The file that records the exact version of every installed package",
    advanced: "Yarn and pnpm have the same idea through the immutable and frozen-lockfile flags. In monorepos with workspaces, a change in one package can need lockfile changes at the root. A bot that rebases dependency pull requests must also regenerate the lockfile or they all fail this check.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "npm ci",
      log: `
      |! npm ERR! code EUSAGE
      |npm ERR!
      |! npm ERR! \`npm ci\` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync. Please update your lock file with \`npm install\` before continuing.
      |npm ERR!
      |! npm ERR! Missing: zod@3.23.8 from lock file
      |npm ERR!
      |npm ERR! Clean install a project
      |. npm ERR! Usage:
      |. npm ERR! npm ci`,
      diag: ["The pull request changed package.json but did not include the updated package-lock.json :: The log says 'Missing: zod@3.23.8 from lock file', which only happens when the lock lags the manifest.",
        "zod was unpublished from npm :: An unpublished package gives a 404 or E404, not a sync error.",
        "npm ci is the wrong command and CI should use npm install :: npm ci is correct for CI. It caught a real problem.",
        "The runner has an old npm without zod support :: npm does not need support for individual packages. It is a lockfile check."],
      fix: ["Run npm install locally and commit the updated package-lock.json :: The lockfile then lists zod and npm ci passes with exact versions.",
        "Change the CI step to npm install :: That hides the problem and lets CI resolve new versions on every run.",
        "Add zod to devDependencies as well :: It is still missing from the lockfile, so npm ci fails the same way.",
        "Delete the lockfile from the repository :: Without a lockfile npm ci refuses to run at all and builds lose reproducibility."] },
  }),
  P({
    id: "pip-resolver-conflict", category: C.build, title: "pip ResolutionImpossible: two libraries pin different versions",
    symptom: "pip install -r requirements.txt fails with ResolutionImpossible after someone added a new library. The error lists two packages and their requirements.",
    why: "The pip resolver refuses to install a set where requirements contradict. The new library pins an older urllib3 while the HTTP client already in the file needs a newer one.",
    detect: "Read the conflict lines. pip prints which package requires which range. pipdeptree on a working environment shows the current tree.",
    fixNow: "Pick versions that agree. Often an older release of the new library or a newer release of the old one has compatible ranges.",
    fixLong: "Use a lock tool such as pip-tools, Poetry or uv so the full tree is resolved once, committed and reviewed. Upgrade in groups.",
    tradeoff: "Installing with no-deps skips the check and moves the conflict to runtime.",
    talk: "ResolutionImpossible means the declared ranges cannot all be true. I read the two constraints and find versions that agree, then lock the full tree.",
    trigger: "Adding a library whose pins clash with an existing one.",
    rootCause: "Top-level requirements without a locked, resolved tree, so conflicts appear only at install time in CI.",
    lesson: "Resolve and lock the whole tree on purpose instead of letting CI discover conflicts.",
    basics: "Python libraries say which versions of other libraries they need. If library A needs urllib3 below 2 and library B needs urllib3 2 or higher, no single version makes both happy. pip stops and tells you who wants what.",
    steps: "A developer adds a new SDK to requirements.txt | The SDK needs urllib3 below version 2 | The existing HTTP client needs urllib3 2 or newer | pip in CI cannot find a version that satisfies both | The engineer picks an SDK release with a wider range",
    terms: "Resolver = The part of pip that chooses versions that satisfy every requirement | Constraint = A version range a package declares, like below 2.0",
    advanced: "pip backtracks through versions to find a solution, which can take a very long time on large trees, so a timeout can look like a hang. Lock tools resolve once and store hashes. A constraints file can cap transitive versions across many services in one place.",
    pipe: { tool: "gitlab", stage: "install", exit: 1, cmd: "pip install -r requirements.txt",
      log: `
      |Collecting requests==2.32.3
      |  Using cached requests-2.32.3-py3-none-any.whl (64 kB)
      |Collecting legacy-cloud-sdk==1.8.0
      |  Downloading legacy_cloud_sdk-1.8.0-py3-none-any.whl (212 kB)
      |INFO: pip is looking at multiple versions of legacy-cloud-sdk to determine which version is compatible with other requirements.
      |! ERROR: Cannot install -r requirements.txt (line 4) and -r requirements.txt (line 9) because these package versions have conflicting dependencies.
      |
      |The conflict is caused by:
      |!     httpx-retry 0.9.2 depends on urllib3>=2.0
      |!     legacy-cloud-sdk 1.8.0 depends on urllib3<2.0
      |
      |? To fix this you could try to:
      |? 1. loosen the range of package versions you've specified
      |? 2. remove package versions to allow pip to attempt to solve the dependency conflict
      |
      |! ERROR: ResolutionImpossible: for help visit https://pip.pypa.io/en/latest/topics/dependency-resolution/#dealing-with-dependency-conflicts`,
      diag: ["legacy-cloud-sdk needs urllib3 below 2 while httpx-retry needs urllib3 2 or higher :: The conflict lines show both constraints on urllib3.",
        "PyPI is unreachable from the runner :: Packages downloaded fine. The failure is in resolution, after the downloads.",
        "The Python version on the runner is too new :: A Python version problem names Requires-Python, which does not appear here.",
        "requirements.txt has a syntax error :: pip parsed the file and read lines 4 and 9 successfully."],
      fix: ["Choose a legacy-cloud-sdk release that allows urllib3 2, or replace it, and lock the resolved tree :: Once the ranges overlap, pip finds a single urllib3 version.",
        "Install with --no-deps :: pip then skips the check and one of the libraries breaks at runtime with the wrong urllib3.",
        "Pin urllib3==1.26.18 at the top of the file :: httpx-retry still requires 2.0 or newer, so the conflict remains.",
        "Upgrade pip on the runner :: The new resolver is what correctly found the conflict. A newer pip reports the same thing."] },
  }),
  P({
    id: "maven-version-conflict", category: C.build, title: "Maven: NoSuchMethodError from a dependency version conflict",
    symptom: "The build compiles but unit tests fail with java.lang.NoSuchMethodError in a Jackson class. Nobody changed the code that calls Jackson.",
    why: "Maven picks one version of each artifact using nearest-wins mediation. A new library brought an older jackson-databind closer to the root than the one the app expects. Code compiled against the newer API now runs against the older jar.",
    detect: "mvn dependency:tree with -Dverbose shows which version was chosen and which were omitted for conflict. Look for the class named in the error.",
    fixNow: "Pin jackson-databind in dependencyManagement, or import the Jackson BOM so all modules agree.",
    fixLong: "Use BOMs for families of libraries and the Maven Enforcer plugin with dependencyConvergence so conflicts fail the build with a clear message.",
    tradeoff: "Excluding transitive jars by hand works but is fragile. A BOM or managed version is easier to keep correct.",
    talk: "NoSuchMethodError at test time after a dependency change means version mediation picked an older jar. I check dependency:tree and manage the version with a BOM.",
    trigger: "A new dependency that transitively pulls an older Jackson.",
    rootCause: "No managed versions or convergence rule, so mediation silently chose a version the code was not built for.",
    lesson: "Let the build enforce one version per library instead of trusting nearest-wins.",
    basics: "Java projects often get the same library through several paths in different versions. Maven keeps only one. If it keeps an older one, code that expects a newer method fails when it runs, even though it compiled.",
    steps: "A team adds a new reporting library | It depends on an older jackson-databind | Maven picks that older version because it is nearer in the tree | Tests call a method that only exists in the newer version | The JVM throws NoSuchMethodError and the team pins Jackson with a BOM",
    terms: "Dependency mediation = How Maven chooses one version when several are requested | BOM = Bill of materials, a POM that fixes versions for a family of libraries",
    advanced: "Gradle chooses the highest version by default, so the same project can behave differently in each tool. The Enforcer rules dependencyConvergence and requireUpperBoundDeps catch this class early. Shaded jars can hide copies of a library inside another jar, which dependency:tree does not show.",
    pipe: { tool: "jenkins", stage: "unit", exit: 1, cmd: "mvn -B verify",
      log: `
      |[INFO] --- surefire:3.2.5:test (default-test) @ orders-service ---
      |[INFO] Running com.example.orders.OrderMapperTest
      |! [ERROR] Tests run: 6, Failures: 0, Errors: 3, Skipped: 0, Time elapsed: 0.412 s <<< FAILURE! -- in com.example.orders.OrderMapperTest
      |! [ERROR] com.example.orders.OrderMapperTest.mapsDates -- Time elapsed: 0.031 s <<< ERROR!
      |! java.lang.NoSuchMethodError: 'com.fasterxml.jackson.databind.cfg.MapperBuilder com.fasterxml.jackson.databind.json.JsonMapper$Builder.enable(com.fasterxml.jackson.core.StreamReadFeature[])'
      |	at com.example.orders.OrderMapper.<init>(OrderMapper.java:22)
      |	at com.example.orders.OrderMapperTest.mapsDates(OrderMapperTest.java:18)
      |[INFO]
      |? [WARNING] Dependency convergence rules are not configured
      |. [INFO] jackson-databind:2.9.10 (omitted 2.17.1 for conflict, nearer: report-lib:4.2.0)
      |[ERROR] Tests run: 41, Failures: 0, Errors: 3, Skipped: 0
      |[INFO] BUILD FAILURE`,
      diag: ["Maven chose jackson-databind 2.9 from report-lib instead of 2.17, so a newer method is missing at runtime :: The log shows 2.17.1 omitted for conflict and NoSuchMethodError in Jackson.",
        "The test has a logic bug in date mapping :: A logic bug gives an assertion failure, not a missing method.",
        "The JDK on the agent is too old :: A JDK mismatch gives UnsupportedClassVersionError, not a missing Jackson method.",
        "The Maven local repository is corrupted :: Corruption shows as invalid jar or checksum errors. Here a valid older jar was chosen on purpose."],
      fix: ["Import the Jackson BOM in dependencyManagement and add the Enforcer convergence rule :: Every module then gets 2.17 and future conflicts fail clearly.",
        "Mark the failing tests as ignored :: Production code would hit the same NoSuchMethodError at runtime.",
        "Run mvn clean before verify :: Clean does not change which version mediation picks.",
        "Downgrade the app's Jackson code to the 2.9 API :: That moves the app backwards and still leaves two versions fighting."] },
  }),
  P({
    id: "private-registry-401", category: C.build, title: "Private package registry returns 401 in CI",
    symptom: "Install fails with 401 Unauthorized for the company's internal scope only. Public packages download fine. It works on developer laptops.",
    why: "Laptops have a personal token in a user-level .npmrc. CI has no such file. The project .npmrc points the scope at the private registry and expects a token from an environment variable that the workflow never sets, or the token has expired.",
    detect: "Check the status code and the URL in the error. A 401 on the private scope only means missing or bad credentials. Look at the CI secret, its expiry and whether the step exports it.",
    fixNow: "Pass the registry token from a CI secret into the variable that .npmrc reads, then rerun.",
    fixLong: "Use a short-lived token from the platform, such as the built-in workflow token for a package registry on the same host, or OIDC. Document the variable name next to .npmrc.",
    tradeoff: "Committing a token in .npmrc fixes CI today and leaks it to everyone with repository access.",
    talk: "A 401 for one scope with public packages working means auth, not network. I check which variable the npmrc expects and that CI provides it.",
    trigger: "A new CI pipeline, a rotated token or a renamed secret.",
    rootCause: "Builds depended on a credential that existed on laptops but was not provisioned for CI.",
    lesson: "Make CI the reference environment for credentials, not a developer laptop.",
    basics: "Companies often keep private packages in their own registry that needs a password. Your laptop has that password saved. The CI machine is new every time and only knows secrets you give it. Without the token, the registry says 401, which means who are you.",
    steps: "The project .npmrc points the company scope at a private registry | Developers have a token in their home directory | A new workflow runs npm ci without exporting the token | The registry answers 401 for every private package | The team wires the CI secret into the expected variable",
    terms: "401 Unauthorized = The server does not know who you are because credentials are missing or invalid | Scope = A prefix like @acme that maps packages to a registry",
    advanced: "A 403 is different from a 401. 403 means the server knows you but you lack permission, for example a token without read access to that package. Many registries also return 404 for private packages to unauthorised users. Always check which status you got before changing anything.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "npm ci",
      log: `
      |? npm WARN config //npm.internal.example.com/:_authToken: \${NPM_INTERNAL_TOKEN} is empty
      |npm http fetch GET 200 https://registry.npmjs.org/lodash 112ms (cache hit)
      |npm http fetch GET 200 https://registry.npmjs.org/express 98ms (cache hit)
      |! npm http fetch GET 401 https://npm.internal.example.com/@acme%2fui-kit 41ms
      |! npm ERR! code E401
      |! npm ERR! Unable to authenticate, need: Bearer realm="internal", Basic realm="internal"
      |. npm ERR! A complete log of this run can be found in /home/runner/.npm/_logs/2026-01-14T09_12_09_212Z-debug-0.log`,
      diag: ["The NPM_INTERNAL_TOKEN variable is empty in CI, so the private registry rejects the request :: The warning says the token is empty and only the private scope gets 401.",
        "The private registry is down :: A down registry gives timeouts or 5xx. It answered 401 in 41 ms.",
        "The ui-kit package was deleted :: A deleted package gives 404, not an authentication challenge.",
        "Public npm is rate limiting the runner :: Public packages returned 200 in the same run."],
      fix: ["Set NPM_INTERNAL_TOKEN from a CI secret in the install step env :: The .npmrc then sends a valid token and the private scope downloads.",
        "Commit a personal token into .npmrc :: It works and leaks a credential to everyone who can read the repository.",
        "Point the @acme scope at the public registry :: The private packages do not exist there, or worse, someone else's package with that name does.",
        "Add a retry loop around npm ci :: A missing credential fails every time, so retries only waste minutes."] },
  }),
  P({
    id: "dns-fetch-deps", category: C.build, title: "Dependency download fails with a DNS error on self-hosted runners",
    symptom: "Builds on the self-hosted pool fail at install with getaddrinfo EAI_AGAIN. Hosted runners pass. The failures come and go.",
    why: "The self-hosted runners use a resolver inside the private network that is overloaded or cannot forward public names. EAI_AGAIN means the lookup did not get an answer in time, not that the name is wrong.",
    detect: "Run nslookup or dig for the registry host from a runner. Compare resolver settings in /etc/resolv.conf between pools. Check the resolver's error rate.",
    fixNow: "Point runners at a healthy resolver or route installs through an internal mirror that resolves reliably.",
    fixLong: "Monitor DNS from runners, use a local caching resolver on each runner host and proxy dependencies through a mirror inside the network.",
    tradeoff: "Hardcoding IP addresses in hosts files breaks when the registry's addresses change.",
    talk: "EAI_AGAIN is a temporary DNS failure. When it hits one runner pool and not another, I check that pool's resolver path, and long term I put a mirror in front of public registries.",
    trigger: "Resolver overload on the private network during a busy hour.",
    rootCause: "Build runners depended on a single unmonitored resolver to reach public registries.",
    lesson: "Builds have network dependencies too. Monitor them like any service.",
    basics: "Before a computer downloads anything it asks a DNS server for the address of the site. If the DNS server is too busy or broken, the question gets no answer. The install fails even though the package site itself is fine.",
    steps: "Self-hosted runners use the office network resolver | The resolver is overloaded at peak hours | npm cannot resolve registry.npmjs.org in time | Some builds fail with EAI_AGAIN and others pass | The team adds a caching resolver and a package mirror",
    terms: "DNS = The system that turns host names into IP addresses | EAI_AGAIN = A temporary name resolution failure, usually a timeout",
    advanced: "ENOTFOUND means the resolver answered that the name does not exist, which points to a typo, a split horizon or a missing record. EAI_AGAIN points to the resolver path. Containers inherit the host resolver unless configured, so a Docker build step can fail differently from the host step.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "npm ci",
      log: `
      |. Runner name: 'self-hosted-linux-07'
      |. Runner group name: 'build-private'
      |npm http fetch GET 200 https://registry.npmjs.org/react 2311ms (cache revalidated)
      |? npm WARN fetch retry 1 of 2 GET https://registry.npmjs.org/webpack attempt failed: getaddrinfo EAI_AGAIN registry.npmjs.org
      |? npm WARN fetch retry 2 of 2 GET https://registry.npmjs.org/webpack attempt failed: getaddrinfo EAI_AGAIN registry.npmjs.org
      |! npm ERR! code EAI_AGAIN
      |! npm ERR! syscall getaddrinfo
      |! npm ERR! errno EAI_AGAIN
      |! npm ERR! request to https://registry.npmjs.org/webpack failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org`,
      diag: ["The runner's DNS resolver is timing out when looking up the registry host :: getaddrinfo EAI_AGAIN is a temporary name resolution failure on the runner side.",
        "webpack was removed from npm :: A removed package gives 404. Here the host name never resolved.",
        "The lockfile points to a wrong version of webpack :: The request never reached the registry, so the version does not matter yet.",
        "The npm cache is full :: A full disk gives ENOSPC, not a DNS error."],
      fix: ["Fix the runner resolver path or use a caching resolver and an internal mirror :: Reliable resolution makes installs stop failing at random.",
        "Increase npm fetch retries to 10 :: Retries hide the symptom and add minutes while the resolver is still sick.",
        "Switch the registry URL to http :: DNS happens before the protocol choice, and http removes transport security.",
        "Run npm install instead of npm ci :: Both commands need DNS to download packages."] },
  }),
  P({
    id: "bad-merge-compile-error", category: C.build, title: "Compile error on main right after a clean merge",
    symptom: "main fails to compile with a type error in a file nobody touched in the last merge. Both merged pull requests were green.",
    why: "Two pull requests were tested against an old main. One renamed a function, the other added a new call to the old name. git merged both without text conflicts, so the combined code had never been compiled.",
    detect: "The failing commit is a merge. The error names a symbol that a recent pull request renamed. Building either parent commit alone works.",
    fixNow: "Push a small fix that updates the new call to the new name, or revert the later merge.",
    fixLong: "Use a merge queue or require branches to be up to date before merging so the combined code is built before it lands.",
    tradeoff: "A merge queue adds a few minutes per merge. That is far cheaper than a red main blocking everyone.",
    talk: "Two green pull requests can produce a red main because each was tested against a stale base. A merge queue builds the real result before it lands.",
    trigger: "Two compatible-looking pull requests merged close together.",
    rootCause: "CI validated each change against an outdated base, never the merged result.",
    lesson: "Build what will land, not what was proposed.",
    basics: "When two people change code at the same time, git can often combine their work without complaint. But it only checks text, not meaning. If one person renamed something the other just started using, the combined code does not compile.",
    steps: "Pull request A renames getUser to fetchUser | Pull request B adds a new call to getUser | Both pass CI against the same old main | Both merge within minutes | The main build fails with cannot find name getUser",
    terms: "Merge queue = A system that builds each change on top of the latest main before merging it | Semantic conflict = A conflict in meaning that git cannot see as a text conflict",
    advanced: "Compiled and typed languages surface semantic conflicts at build time, which is the lucky case. In dynamic languages the same conflict may only fail at runtime in a rarely used path. That is one more reason to test the merged result.",
    pipe: { tool: "gha", stage: "build", exit: 2, cmd: "npm run build",
      log: `
      |> web-app@3.4.0 build
      |> tsc -p tsconfig.build.json && vite build
      |
      |! src/pages/Profile.tsx:41:26 - error TS2304: Cannot find name 'getUser'.
      |
      |41   const user = await getUser(session.userId)
      |                            ~~~~~~~
      |
      |. Found 1 error in src/pages/Profile.tsx:41
      |$ git log -1 --format=%s
      |Merge pull request #2318 from team/profile-page`,
      diag: ["A merged pull request calls getUser, which another pull request renamed, and the combination was never built :: The error is a missing name in code from a fresh merge commit.",
        "TypeScript was upgraded and is stricter :: A stricter compiler gives new kinds of errors, not a missing function name.",
        "The build cache is stale :: tsc reported a real missing symbol in source, not a cache artifact.",
        "A dependency removed getUser :: getUser is a local function in the app, renamed in a recent pull request."],
      fix: ["Update the new call to fetchUser and enable a merge queue for main :: The build passes now and future merges are tested together.",
        "Rerun the workflow :: The code is wrong, so a rerun fails the same way.",
        "Add a ts-ignore comment on the line :: The call would fail at runtime because the function does not exist.",
        "Revert both pull requests :: Reverting one is enough and the merge queue prevents the repeat."] },
  }),
  P({
    id: "wrong-runtime-version", category: C.build, title: "The runner has a different Node version than the project needs",
    symptom: "Build fails with SyntaxError or an engine error on CI only. Developers use a newer Node through a version manager.",
    why: "The workflow uses whatever Node the runner image has by default. The project now uses a syntax or API from a newer major version, and nobody pinned the runtime in CI.",
    detect: "Print node --version in the job. Compare with .nvmrc or the engines field in package.json.",
    fixNow: "Add a setup step that installs the version from .nvmrc.",
    fixLong: "Read the runtime version from one file such as .nvmrc, .python-version or .tool-versions in both local tooling and CI. Set engine-strict so mismatches fail with a clear message.",
    tradeoff: "Pinning means planned upgrades. Unpinned runtimes upgrade themselves at the worst time.",
    talk: "Runtime version is a build input. I pin it in one file that both laptops and CI read.",
    trigger: "Code that uses a feature from a newer runtime.",
    rootCause: "CI relied on the runner image default instead of a pinned runtime.",
    lesson: "Pin the language runtime like any other dependency.",
    basics: "Programming languages get new features in new versions. If your code uses a new feature but the CI machine has an older version, the code looks like nonsense to it. Telling CI exactly which version to install removes the guesswork.",
    steps: "Developers move to Node 22 locally | Code starts using a Node 22 only API | The workflow has no setup-node step | The runner image default is Node 18 | The build fails and the team pins Node from .nvmrc",
    terms: "Runtime = The program that runs your code, such as Node or Python | .nvmrc = A file that names the Node version for a project",
    advanced: "Runner images update their defaults on a schedule, so an unpinned job can also break when the image moves forward. Container jobs that run inside a chosen image avoid this. Matrix builds across versions are a good way to support several runtimes on purpose.",
    pipe: { tool: "gha", stage: "build", exit: 1, cmd: "npm run build",
      log: `
      |. node --version
      |v18.20.4
      |> web-app@3.4.0 build
      |> node scripts/prebuild.mjs && vite build
      |? npm WARN EBADENGINE Unsupported engine { package: 'web-app@3.4.0', required: { node: '>=22' }, current: { node: 'v18.20.4' } }
      |! file:///home/runner/work/web-app/scripts/prebuild.mjs:7
      |!   const groups = Object.groupBy(routes, (r) => r.section)
      |!                         ^
      |! TypeError: Object.groupBy is not a function`,
      diag: ["The runner uses Node 18 but the project requires Node 22 :: The engine warning and Object.groupBy, which arrived in newer Node, point straight at it.",
        "The routes data file is malformed :: The error is that groupBy does not exist, not bad data.",
        "Vite has a bug :: The failure is in the prebuild script before Vite runs.",
        "A dependency was not installed :: Object.groupBy is a built-in, not a package."],
      fix: ["Add actions/setup-node with node-version-file: .nvmrc :: CI then runs the same Node major as developers.",
        "Polyfill Object.groupBy in the script :: It may pass today but the next newer API breaks again because the runtime is still wrong.",
        "Remove the engines field so the warning goes away :: The warning was right. Removing it only hides the cause.",
        "Use a bigger runner :: Runner size does not change the Node version."] },
  }),
  P({
    id: "missing-build-env-var", category: C.build, title: "Build fails because an environment variable is missing in CI",
    symptom: "The production build fails with an error that API_BASE_URL is not defined. Locally it builds because developers have a .env file.",
    why: "The build reads configuration at compile time. Developers have a .env file that is ignored by git. CI has no .env and the workflow never sets the variable.",
    detect: "Read the error for the variable name. Search the workflow for where it should be set. Check that the value exists in CI variables for that environment.",
    fixNow: "Add the variable to the CI environment configuration and the job env.",
    fixLong: "Validate required variables at the start of the build with a clear message. Keep a committed .env.example and a schema. Prefer runtime configuration for values that differ per environment so one build can be promoted.",
    tradeoff: "Baking environment values into the build means one artifact per environment, which breaks build-once-promote-many.",
    talk: "Missing config in CI is a parity problem. I validate required variables up front and prefer runtime config so the same artifact runs everywhere.",
    trigger: "A new required variable added locally but not in CI.",
    rootCause: "Configuration lived in untracked local files with no validation in the pipeline.",
    lesson: "Fail fast and loud on missing configuration, with the variable name in the message.",
    basics: "Apps often read settings from environment variables, like the address of the API. On your laptop these come from a local file that is not shared. CI starts empty, so unless the pipeline sets them, the build does not know the value and stops.",
    steps: "A developer adds API_BASE_URL to their local .env | The code requires it at build time | The pull request does not touch CI variables | The CI build throws because the value is undefined | The team adds the variable to CI and a startup check",
    terms: "Environment variable = A named value given to a process by its environment | Build-time config = Settings baked into the artifact when it is built",
    advanced: "Frontend frameworks often inline variables with a public prefix at build time, which means secrets must never use that prefix. A small schema check, for example with zod or envalid, turns a confusing undefined into a precise error naming every missing variable at once.",
    pipe: { tool: "gitlab", stage: "build", exit: 1, cmd: "npm run build",
      log: `
      |> web-app@3.4.0 build
      |> node scripts/check-env.mjs && vite build
      |vite v5.4.2 building for production...
      |transforming (412) src/config.ts
      |! [vite] Internal server error: Environment variable VITE_API_BASE_URL is required but was not provided
      |!     at src/config.ts:5:9
      |. CI_ENVIRONMENT_NAME=staging
      |. Variables defined for this job: CI, CI_JOB_ID, NODE_ENV`,
      diag: ["VITE_API_BASE_URL is not set in the CI job environment :: The error names the variable and the job variable list does not include it.",
        "src/config.ts has a syntax error :: Vite transformed the file and threw a deliberate config error, not a parse error.",
        "The staging API is down :: The build never calls the API. It only needs its address.",
        "Vite needs an upgrade :: The message comes from the app's own config check."],
      fix: ["Define VITE_API_BASE_URL as a CI variable for the staging environment and pass it to the build :: The config check passes with a real value.",
        "Hardcode the staging URL in src/config.ts :: Prod builds would then call staging.",
        "Commit the developer .env file :: It may contain personal secrets and still holds laptop values.",
        "Remove the config check :: The app would build and then fail in the browser with an undefined URL."] },
  }),
  P({
    id: "build-oom-137", category: C.build, title: "Build killed with exit code 137 (out of memory)",
    symptom: "The build step stops with exit code 137 and no stack trace. It started after the app grew and only fails on the standard runner size.",
    why: "Exit code 137 means the process received SIGKILL, usually from the kernel out-of-memory killer or a container memory limit. A bundler or compiler with a large heap used more memory than the runner has.",
    detect: "Look for exit code 137 and Killed in the log. Check runner memory and the build's peak memory. Node builds may also log JavaScript heap out of memory before being killed.",
    fixNow: "Run the build on a runner with more memory, or cap the tool's heap so it garbage collects instead of growing.",
    fixLong: "Find what grew: source maps for huge bundles, type checking in the same process, or too many parallel workers. Split the build, reduce parallelism and measure peak memory in CI.",
    tradeoff: "Bigger runners cost more per minute. Reducing parallel workers lowers memory but makes the build slower.",
    talk: "137 is 128 plus 9, so the process got SIGKILL, and in CI that is almost always memory. I check peak memory, then decide between a bigger runner and a build that uses less.",
    trigger: "Codebase growth past the memory of the standard runner.",
    rootCause: "Nobody tracked build memory, so it grew until it hit the runner limit.",
    lesson: "Exit codes above 128 are signals. 137 almost always means memory.",
    basics: "Every program gets a certain amount of memory. If a build uses more than the machine has, the operating system kills it to protect itself. There is no friendly error, just the number 137, which means killed.",
    steps: "The app and its bundle keep growing | The build process needs more memory each month | One day it passes the 7 GB the runner has | The kernel kills the process with SIGKILL | The job ends with exit code 137",
    terms: "Exit code 137 = A process killed by signal 9, SIGKILL | OOM killer = The kernel feature that kills a process when memory runs out",
    advanced: "In containers, the memory limit of the cgroup applies, not the host total, so docker builds can be killed even on a big machine. For Node, max-old-space-size raises the heap limit but cannot exceed physical memory. Webpack and Vite memory can drop a lot by turning off source maps for CI-only builds or moving type checking to a separate job.",
    pipe: { tool: "gha", stage: "build", exit: 137, cmd: "npm run build",
      log: `
      |> web-app@3.4.0 build
      |> vite build --sourcemap
      |vite v5.4.2 building for production...
      |transforming (8912) node_modules/@mui/icons-material/esm/index.js
      |? <--- Last few GCs --->
      |? [2214:0x6c3a0a0]   112834 ms: Mark-Compact 3961.2 (4130.5) -> 3940.9 (4134.0) MB, 2210.4 / 0.0 ms  (average mu = 0.144) allocation failure
      |! Killed
      |. + free -g
      |.                total        used        free
      |. Mem:             15          15           0`,
      diag: ["The build ran out of memory and the kernel killed it with SIGKILL :: Exit code 137, the word Killed and the GC pressure lines all point at memory.",
        "A test failed :: Tests are not running. This is the build step.",
        "The runner lost its network :: Network loss gives connection errors, not Killed.",
        "The job timed out :: A timeout is reported as cancelled by the platform with a timeout message."],
      fix: ["Reduce build memory by dropping CI source maps and splitting type checking, or use a larger runner :: Peak memory then fits under the limit.",
        "Rerun until it passes :: It may pass on a quieter host and fail again tomorrow as the app grows.",
        "Set NODE_OPTIONS to a 16 GB heap :: The heap cannot exceed the memory the runner actually has, so the kernel still kills it.",
        "Clear the npm cache :: The cache is on disk and does not affect build memory."] },
  }),
  P({
    id: "runner-disk-full", category: C.build, title: "No space left on device on the build runner",
    symptom: "Random steps fail with ENOSPC or no space left on device. Usually it is the docker build or the dependency install. Rerunning on another runner passes.",
    why: "Self-hosted runners keep Docker layers, caches and old workspaces between jobs. Without cleanup the disk fills up. Hosted runners also have limited free disk, and large images or monorepos can exceed it.",
    detect: "Run df -h at the start of the job. docker system df shows images and build cache. The failing runner name repeats.",
    fixNow: "Prune Docker and old workspaces on that runner, or take it out of the pool.",
    fixLong: "Use ephemeral runners or scheduled cleanup. Alert on runner disk usage. Keep images small and caches bounded.",
    tradeoff: "Aggressive pruning loses warm caches and slows the next builds a little.",
    talk: "ENOSPC on runners is housekeeping debt. I make runners ephemeral or prune on a schedule and alert on disk before it fills.",
    trigger: "Accumulated images and caches on a long-lived runner.",
    rootCause: "Runners kept state forever with no cleanup or disk monitoring.",
    lesson: "Every long-lived machine needs a cleanup plan.",
    basics: "Each build leaves files behind: downloaded packages, container layers, old folders. On a machine that is never wiped, these pile up until the disk is full. Then any step that writes a file fails.",
    steps: "A self-hosted runner has served builds for months | Docker build cache grows by gigabytes a week | The disk reaches 100 percent | The next docker build cannot write a layer | The team prunes and switches to ephemeral runners",
    terms: "ENOSPC = The error code for no space left on device | Docker build cache = Stored layers Docker reuses to speed up builds",
    advanced: "Inodes can run out before bytes do, which also reports no space left on device while df shows free space. Check df -i. Hosted runners often have more free space on a second mount, and actions exist to remove preinstalled toolchains to free tens of gigabytes when a job truly needs it.",
    pipe: { tool: "jenkins", stage: "docker", exit: 1, cmd: "docker build -t orders:${GIT_COMMIT} .",
      log: `
      |#9 [build 4/7] RUN npm ci
      |#9 38.21 added 1412 packages in 37s
      |#10 [build 5/7] RUN npm run build
      |! #10 12.04 Error: ENOSPC: no space left on device, write '/app/dist/assets/index-3f2a1c.js'
      |! #10 ERROR: process "/bin/sh -c npm run build" did not complete successfully: exit code: 1
      |. + df -h /var/lib/docker
      |. Filesystem      Size  Used Avail Use% Mounted on
      |! /dev/nvme1n1    200G  200G     0 100% /var/lib/docker
      |. Running on build-agent-03 in /var/lib/jenkins/workspace/orders
      |. + uptime
      |.  09:14:02 up 142 days,  3:11,  0 users,  load average: 2.10, 1.98, 1.87`,
      diag: ["The runner's Docker disk is full from months of layers and caches :: df shows 100 percent on /var/lib/docker and the write failed with ENOSPC.",
        "The build output is too big for the image :: Images have no fixed size limit. The host disk is full.",
        "npm ci installed the wrong packages :: Install succeeded. The failure is a write during build.",
        "The Dockerfile has a bad COPY :: A bad COPY fails with file not found, not ENOSPC."],
      fix: ["Prune Docker data on the agent and move to ephemeral or scheduled-cleanup runners with disk alerts :: The disk has room and stays that way.",
        "Retry the stage :: It may land on the same agent with the same full disk.",
        "Add more RAM to the agent :: Memory is not disk.",
        "Delete the dist folder in the Dockerfile :: The build needs to write it, and the host disk is still full."] },
  }),
  P({
    id: "build-timeout", category: C.build, title: "The build job hits its timeout and is cancelled",
    symptom: "The job is cancelled after exactly 60 minutes with a timeout message. The step was still printing progress when it was killed.",
    why: "Jobs have a maximum duration. The build grew slower over time, and now a cold cache run crosses the limit. The timeout is a symptom of slowness, not the problem itself.",
    detect: "Compare step durations over recent runs. Check whether the cache was restored for this run. Look for a step that suddenly takes much longer.",
    fixNow: "Restore caching for the slow step and rerun. Raise the timeout only as a short bridge.",
    fixLong: "Track build duration as a metric, cache dependencies and outputs, build only what changed and split long jobs.",
    tradeoff: "A higher timeout avoids cancellation but lets real hangs waste an hour of runner time.",
    talk: "A timeout tells me the build is too slow or hung. I look for what changed in duration, usually a missed cache, and fix that rather than only raising the limit.",
    trigger: "A cache miss made a slow build cross the job timeout.",
    rootCause: "Build duration crept up unmonitored until normal variation crossed the limit.",
    lesson: "Timeouts are guardrails. When you hit one, find the slowness.",
    basics: "CI systems stop a job that runs too long, like a parking meter running out. If your build slowly gets longer, one day a slow run goes past the limit and gets stopped, even though nothing is broken in the code.",
    steps: "The build takes 40 minutes with a warm cache | The cache key changes after a tooling update and misses | A cold build takes 70 minutes | The job timeout of 60 minutes cancels it | The team fixes the cache key and tracks build time",
    terms: "Job timeout = The maximum time a job may run before the platform cancels it | Cold build = A build with no cached results to reuse",
    advanced: "Distinguish a hang from slowness. A hang shows no output for a long time, slowness keeps printing progress. For hangs, add step-level timeouts so you fail fast with a stack dump. For slowness, profile the build. Gradle and Bazel can produce build scans that show where time goes.",
    pipe: { tool: "gha", stage: "build", status: "cancelled", cmd: "./gradlew assemble --no-daemon",
      log: `
      |? Cache not found for input keys: gradle-Linux-9f2c1d7e...
      |> Task :core:compileJava
      |> Task :api:compileKotlin
      |> Task :reports:compileKotlin
      |<=============> 74% EXECUTING [59m 41s]
      |! ##[error]The job running on runner GitHub Actions 41 has exceeded the maximum execution time of 60 minutes.
      |! ##[error]The operation was canceled.`,
      diag: ["The Gradle cache missed so a cold build ran longer than the 60 minute job timeout :: Cache not found plus a job cancelled at the time limit while still making progress.",
        "Gradle is deadlocked :: The progress bar kept moving until the end, so it was not stuck.",
        "Kotlin has a compile error :: A compile error fails the task with an error message.",
        "The runner crashed :: A crashed runner reports lost communication, not exceeded execution time."],
      fix: ["Fix the cache key so Gradle caches restore and track build duration :: The warm build fits well inside the timeout.",
        "Set timeout-minutes to 360 :: Builds pass slowly and real hangs now burn six hours.",
        "Split nothing and rerun at night :: The cold build is still over the limit.",
        "Disable the Kotlin module :: That removes part of the product from the build."] },
  }),
  P({
    id: "case-sensitive-path", category: C.build, title: "Import works on macOS and fails on Linux: file name case",
    symptom: "CI fails with 'Module not found' for a file that clearly exists. The developer sees it in the editor and the build passes on their Mac.",
    why: "macOS file systems are case-insensitive by default, so Button.tsx and button.tsx are the same file there. Linux file systems are case-sensitive. An import that uses the wrong case works on a Mac and fails on the Linux runner.",
    detect: "Compare the import path with the actual file name in git. git ls-files shows the stored case.",
    fixNow: "Fix the import or rename the file with git mv so the case matches.",
    fixLong: "Add a lint rule that checks import path case, or run builds in a Linux container locally.",
    tradeoff: "Enforcing case adds a small lint cost and saves confusing CI-only failures.",
    talk: "First thing I check when an import fails only in CI is the case of the path. macOS does not care, Linux does.",
    trigger: "A file renamed with a case change on a Mac.",
    rootCause: "Development and CI used file systems with different case rules and nothing checked import case.",
    lesson: "Make CI and local builds see the file system the same way.",
    basics: "On a Mac, the names Button and button point to the same file. On Linux they are two different names. If your code asks for button but the file is called Button, the Mac finds it and Linux does not.",
    steps: "A developer renames button.tsx to Button.tsx on a Mac | git records the rename but an import still says ./button | The Mac build works because case does not matter | The Linux CI build cannot find ./button | The team fixes the import and adds a lint rule",
    terms: "Case-sensitive = Treating uppercase and lowercase letters as different | git mv = A git command that renames a file and records it",
    advanced: "A case-only rename on a case-insensitive file system may not even be recorded by git unless core.ignorecase is handled carefully, which leaves the repository with the old name. Docker builds on Mac run in a Linux VM, so building inside a container locally reproduces CI behaviour.",
    pipe: { tool: "gha", stage: "build", exit: 1, cmd: "npm run build",
      log: `
      |vite v5.4.2 building for production...
      |! [vite]: Rollup failed to resolve import "./components/button" from "src/pages/Checkout.tsx".
      |! error during build:
      |! Error: Could not resolve './components/button' from src/pages/Checkout.tsx
      |. + git ls-files src/pages/components | grep -i button
      |. src/pages/components/Button.tsx
      |. Image: ubuntu-24.04`,
      diag: ["The import uses lowercase button but the file is Button.tsx, and Linux paths are case-sensitive :: git ls-files shows the capital B while the import is lowercase.",
        "The file was not committed :: git ls-files lists Button.tsx, so it is in the repository.",
        "Rollup has a resolver bug :: Rollup correctly refused a path that does not exist on Linux.",
        "The components folder is in .gitignore :: The file is tracked, so it is not ignored."],
      fix: ["Change the import to ./components/Button and add a case-checking lint rule :: The path then exists on every file system.",
        "Run CI on a macOS runner :: That hides the bug and the Linux container in prod still fails.",
        "Add a symlink named button :: It works around one import and leaves a confusing extra file.",
        "Rerun the job :: The path is wrong, so it fails every time."] },
  }),
  P({
    id: "crlf-line-endings", category: C.build, title: "Shell script fails with bad interpreter because of CRLF line endings",
    symptom: "A build script fails with /usr/bin/env: 'bash\\r': No such file or directory. The script was edited on Windows.",
    why: "Windows editors may save files with CRLF line endings. On Linux the carriage return becomes part of the first line, so the shebang asks for a program called bash with a hidden character at the end.",
    detect: "The error shows \\r after the interpreter name. file script.sh reports CRLF line terminators.",
    fixNow: "Convert the file to LF and commit.",
    fixLong: "Add a .gitattributes file that forces LF for shell scripts and other text that runs on Linux. Configure editors with .editorconfig.",
    tradeoff: "Global autocrlf settings differ per developer. Repository attributes are consistent for everyone.",
    talk: "If the error message has a \r in it, it is line endings. I fix it once in .gitattributes so it does not come back from the next Windows editor.",
    trigger: "A script edited and committed from a Windows editor.",
    rootCause: "The repository did not define line ending rules, so each editor chose its own.",
    lesson: "Make text formatting rules part of the repository, not each person's setup.",
    basics: "Windows and Linux end lines of text in slightly different ways. Windows adds an extra invisible character. Linux sees that character as part of the text, so the first line of a script asks for a program name with junk on the end, and nothing by that name exists.",
    steps: "A developer edits deploy.sh on Windows | The editor saves it with CRLF endings | git commits the file as it is | The Linux runner tries to run the script | env cannot find bash with a carriage return on the end",
    terms: "CRLF = Carriage return plus line feed, the Windows line ending | Shebang = The first line of a script that names its interpreter",
    advanced: "A .gitattributes rule such as eol=lf for sh files makes git normalise on commit and checkout. git add --renormalize fixes existing files. Some tools like dos2unix are handy but only fix one copy. Containers built from a Windows checkout copy CRLF files into the image too.",
    pipe: { tool: "gitlab", stage: "build", exit: 127, cmd: "./scripts/build.sh",
      log: `
      |! /usr/bin/env: 'bash\\r': No such file or directory
      |. $ file scripts/build.sh
      |. scripts/build.sh: Bourne-Again shell script, ASCII text executable, with CRLF line terminators
      |. last commit touching file: "update build script" (edited on Windows)`,
      diag: ["The script has CRLF line endings so the shebang asks for bash with a hidden carriage return :: The error shows bash\\r and file reports CRLF terminators.",
        "bash is not installed on the runner :: The message names bash\\r, which is not the same as bash. bash is present.",
        "The script is not executable :: That gives Permission denied, not No such file.",
        "The scripts folder is missing :: env ran, read the shebang and failed on the interpreter name."],
      fix: ["Convert the script to LF and add a .gitattributes rule for shell files :: The shebang becomes plain bash and future commits stay LF.",
        "Call it with sh scripts/build.sh :: The carriage returns still break every line of the script.",
        "Install bash again on the runner image :: bash is installed. The file is wrong.",
        "chmod +x the script :: Permissions are not the issue."] },
  }),
  P({
    id: "native-module-build", category: C.build, title: "Native module fails to build: missing system libraries",
    symptom: "Install fails while compiling a native addon with node-gyp or a Python wheel. The error mentions a missing header such as libpq-fe.h.",
    why: "Some packages ship C or C++ code that is compiled during install when no prebuilt binary matches the platform. Compiling needs system headers and a compiler. A slim base image or a new runtime version without prebuilt binaries triggers the compile path.",
    detect: "Look for gyp ERR or Building wheel failed. Find the missing header name and the package that provides it.",
    fixNow: "Install the system packages that provide the headers in the build image, or pin to a version with prebuilt binaries for your platform.",
    fixLong: "Use a builder stage with compilers and a slim runtime stage. Prefer packages that ship prebuilt binaries for your target platforms.",
    tradeoff: "Adding compilers to the final image makes it bigger and adds attack surface. Keep them in the build stage only.",
    talk: "When a native addon fails to build, I find the missing header, install the dev package in a builder stage and keep the runtime image slim.",
    trigger: "A runtime upgrade with no prebuilt binary, so the package compiles from source.",
    rootCause: "The build image lacked toolchain and headers that the compile fallback needs.",
    lesson: "Know which dependencies compile native code and give them a build stage.",
    basics: "Some libraries include parts written in C for speed. Usually you download a ready-made version. If none fits your system, the installer tries to build it, which needs a compiler and some system files. If those are missing, the install fails.",
    steps: "The team upgrades to a new Node major | The pg-native package has no prebuilt binary yet for it | npm falls back to compiling from source | The slim image has no libpq headers | node-gyp fails and the team adds a builder stage",
    terms: "Native addon = A package with compiled C or C++ code | Header file = A C file that declares functions a library provides",
    advanced: "Python wheels follow the same pattern with manylinux tags. musl-based images like Alpine often lack prebuilt wheels, so pip compiles everything and builds get slow or fail. Choosing a glibc slim image often fixes both. Cache compiled artifacts to avoid recompiling each run.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "npm ci",
      log: `
      |npm ERR! path /app/node_modules/pg-native
      |npm ERR! command sh -c node-gyp rebuild
      |? npm ERR! prebuild-install warn install No prebuilt binaries found (target=22.11.0 runtime=node arch=x64 libc=glibc platform=linux)
      |npm ERR! gyp info spawn make
      |! npm ERR! ../src/addon.cc:1:10: fatal error: libpq-fe.h: No such file or directory
      |npm ERR!     1 | #include <libpq-fe.h>
      |! npm ERR! compilation terminated.
      |! npm ERR! gyp ERR! build error`,
      diag: ["No prebuilt binary exists so pg-native compiles from source and the libpq development headers are missing :: The log shows no prebuilt binaries and libpq-fe.h not found.",
        "The Postgres database is down :: Install does not connect to any database.",
        "npm cannot reach the registry :: The package downloaded and started compiling.",
        "node-gyp is not installed :: gyp ran and invoked make. It failed on a missing header."],
      fix: ["Install libpq-dev and build tools in a builder stage, or pin a version with prebuilt binaries for Node 22 :: The compile succeeds or is skipped.",
        "Use --ignore-scripts :: The addon is never built and the app crashes when it loads pg-native.",
        "Switch the base image to Alpine :: Alpine has even fewer prebuilt binaries and still needs headers.",
        "Delete node_modules and retry :: The headers are still missing on the runner."] },
  }),
  P({
    id: "cache-key-never-hits", category: C.build, title: "The CI cache never hits",
    symptom: "Every run says 'Cache not found' and downloads all dependencies again. The cache step was added months ago to speed things up.",
    why: "The cache key includes something that changes every run, such as the commit SHA or a timestamp, or hashes a file that is regenerated each time. A key that always changes never matches a saved entry.",
    detect: "Print the cache key across several runs. If it differs when dependencies did not change, the key has a volatile input.",
    fixNow: "Key the cache on the lockfile hash and the OS. Add restore keys for partial matches.",
    fixLong: "Review cache hit rate as a metric. Keep keys based only on inputs that should invalidate the cache.",
    tradeoff: "Restore keys can bring back slightly stale caches. That is fine for dependency caches but not for build outputs.",
    talk: "A cache key should change only when the cached content should. I key dependency caches on the lockfile hash and watch hit rate.",
    trigger: "A cache key built from the commit SHA.",
    rootCause: "The key included a value that changes every run, so saved entries were never reused.",
    lesson: "Check that your cache actually hits. A cache that never hits is just extra upload time.",
    basics: "A cache saves files from one run to reuse in the next. It finds them by a label called a key. If the label is different every time, it never finds anything, and you pay the time to save the cache without ever using it.",
    steps: "A team adds a dependency cache step | The key includes the commit SHA | Every commit has a new SHA, so the key is always new | Each run misses and then uploads a new cache | Someone prints the keys and changes them to the lockfile hash",
    terms: "Cache key = The label used to save and find a cache entry | Restore key = A fallback prefix used when the exact key is not found",
    advanced: "Some platforms scope caches by branch, so feature branches can only read caches from the default branch. If main never saves a cache, branches never hit either. Caches also have size limits and eviction, so a very large cache may be evicted before the next run.",
    pipe: { tool: "gha", stage: "install", status: "failed", exit: 1, slow: 1.6, cmd: "npm ci",
      log: `
      |. ##[group]Run actions/cache@v4
      |. key: npm-Linux-a91c3e7d2f0b-1736846009
      |? Cache not found for input keys: npm-Linux-a91c3e7d2f0b-1736846009
      |. ##[endgroup]
      |added 1412 packages, and audited 1413 packages in 3m 41s
      |! ##[error]Step exceeded the 3 minute install budget set by the team (3m 41s). See docs/ci-budgets.md
      |. previous runs keys: npm-Linux-7e02b1c9a4d3-1736845120, npm-Linux-55c1e0f9d2aa-1736844210`,
      diag: ["The cache key uses the commit SHA and a timestamp, so it is new every run and never hits :: All recent keys differ even though the lockfile did not change.",
        "The npm registry is slow today :: Installs are slow because nothing is restored, every run.",
        "The cache service is down :: The step ran and reported not found for a key that never existed.",
        "The install budget is too strict :: The budget caught a real regression, a dead cache."],
      fix: ["Key the cache on runner OS plus hashFiles of package-lock.json, with a restore key prefix :: Runs with the same lockfile reuse the cache.",
        "Raise the install budget to 10 minutes :: The cache stays dead and every run stays slow.",
        "Add the branch name to the key :: It is still combined with the SHA, so it never matches.",
        "Cache node_modules with the same key :: Same broken key, bigger upload, still no hits."] },
  }),
  P({
    id: "stale-cache-restore", category: C.build, title: "The cache restores stale build outputs",
    symptom: "The build passes in CI but the deployed app still has yesterday's behaviour in one module. A clean build fixes it.",
    why: "The pipeline caches build output folders as well as dependencies, with a key that does not include all source inputs. A restore brings back compiled files that are newer by timestamp than the source, so the tool skips rebuilding them.",
    detect: "Compare the deployed artifact with a clean build. Check which folders are cached and what the key includes.",
    fixNow: "Purge the cache and rebuild from clean.",
    fixLong: "Cache dependencies by lockfile. Cache build outputs only with a tool that keys on content hashes, such as a remote build cache. Never cache output folders with a broad key.",
    tradeoff: "Caching outputs saves a lot of time when done right and ships wrong code when done wrong. Use tools built for it.",
    talk: "Caching build outputs is only safe when the key covers every input. Otherwise I cache dependencies and let the build tool handle output caching.",
    trigger: "A cached dist folder restored for a commit that changed a source file.",
    rootCause: "Output caching used a key that missed source inputs, combined with timestamp-based rebuild checks.",
    lesson: "A cache can make a build fast and wrong at the same time.",
    basics: "Some pipelines save the finished build to skip work next time. If the saved copy is reused after the code changed, the build tool may think it is already up to date and skip work. You ship old code that looks new.",
    steps: "CI caches the dist folder keyed on the lockfile | A developer changes a source file only | The key matches and the old dist is restored | The compiler sees newer timestamps and skips the module | The release contains the old module",
    terms: "Build output = Files produced by the build, such as compiled code | Incremental build = A build that only redoes work for changed inputs",
    advanced: "Timestamp-based incremental builds and restored caches do not mix, because restore sets new timestamps. Content-addressed caches, as in Bazel, Gradle and Nx remote caches, avoid this by keying each task on hashes of its inputs. Verify by building twice and comparing artifact hashes.",
    pipe: { tool: "gitlab", stage: "smoke", exit: 1, cmd: "npm run smoke -- --env staging",
      log: `
      |Restoring cache
      |Checking cache for deps-6f2a91-protected...
      |Successfully extracted cache
      |$ npm run build
      |vite v5.4.2 building for production...
      |✓ 214 modules transformed (from cache, 0 rebuilt)
      |  ✓ home page loads (412 ms)
      |  ✓ login works (688 ms)
      |!  ✗ checkout shows new VAT line
      |!    Expected: "VAT (20%)"
      |!    Received: "Tax"
      |!    at smoke/checkout.spec.ts:33:21
      |$ git diff --stat HEAD~1
      | src/checkout/Summary.tsx | 4 ++--`,
      diag: ["The cache restored an old dist folder keyed only on the lockfile, so the changed checkout module was never rebuilt :: 0 modules rebuilt even though Summary.tsx changed.",
        "The smoke test is flaky :: It fails with the exact old text every time.",
        "The staging deploy went to the wrong environment :: Other pages show the new build. Only the cached module is old.",
        "The developer forgot to push the change :: git log shows the Summary.tsx change in this commit."],
      fix: ["Stop caching dist and only cache dependencies, or use a content-hashed build cache :: The changed module is always rebuilt.",
        "Update the smoke test to expect Tax :: That blesses the stale code as correct.",
        "Clear the cache once by hand :: It works today and breaks again on the next source-only change.",
        "Add a sleep before smoke tests :: Timing is not the cause."] },
  }),
  P({
    id: "generated-code-stale", category: C.build, title: "Generated code was not regenerated",
    symptom: "The build fails with a missing type or field from the API client. The API schema changed in the same pull request.",
    why: "Some code is generated from a schema, such as OpenAPI clients, protobuf or GraphQL types. The developer changed the schema and forgot to run the generator. CI builds the committed generated code, which is now out of date.",
    detect: "The missing symbol exists in the schema but not in the generated folder. Run the generator in CI and check for a diff.",
    fixNow: "Run the generator, commit the output and push.",
    fixLong: "Either generate in CI on every build, or keep generated code committed and add a CI check that regenerates and fails on any diff.",
    tradeoff: "Generating in CI keeps the repository clean but makes builds depend on the generator. Committing output makes review show the change.",
    talk: "Generated code is a build step someone can forget. I regenerate in CI or check for a diff so a forgotten step fails clearly.",
    trigger: "A schema change without regenerating the client.",
    rootCause: "A manual generation step with no check that its output matched the source.",
    lesson: "If a file is derived from another file, CI should prove they match.",
    basics: "Some code is written by a program, not a person, from a description file. If you change the description but forget to rerun the program, the code and the description disagree. The build then complains that something described is missing.",
    steps: "A developer adds a field to the OpenAPI schema | The handler uses the new field from the generated client | The generator is not rerun | CI compiles against the old generated client | The build fails on the missing property",
    terms: "Code generation = Producing source code from a schema or template | Schema = A formal description of data or an API",
    advanced: "A common CI check runs the generator and then git diff --exit-code on the generated folder. Pin the generator version, because a new generator can produce a different output for the same schema and create noisy diffs. Buf and similar tools also detect breaking schema changes.",
    pipe: { tool: "gha", stage: "build", exit: 2, cmd: "go build ./...",
      log: `
      |! # example.com/orders/internal/handlers
      |! internal/handlers/refund.go:58:19: req.RefundReason undefined (type *api.RefundRequest has no field or method RefundReason)
      |. + grep -n refundReason api/openapi.yaml
      |. 412:        refundReason:
      |. + grep -rn RefundReason internal/api/ | wc -l
      |. 0`,
      diag: ["The OpenAPI schema has refundReason but the generated Go client was not regenerated :: The schema has the field and the generated package has zero matches.",
        "Go was upgraded and broke struct fields :: Go upgrades do not remove fields from your types.",
        "The handler has a typo :: The name matches the schema. It is the generated code that lacks it.",
        "Module download failed :: The error is a compile error in local code, not a missing module."],
      fix: ["Run the generator, commit the output and add a CI check that fails if regeneration produces a diff :: The client has the field and future drift is caught.",
        "Hand edit the generated file to add the field :: The next generator run overwrites it.",
        "Remove refundReason from the schema :: That deletes the feature the pull request was adding.",
        "Rerun the build :: The code is still out of date."] },
  }),
  P({
    id: "matrix-one-os-fails", category: C.build, title: "The build matrix fails on Windows only",
    symptom: "Linux and macOS jobs pass. The Windows job fails in a test that builds a file path.",
    why: "Code that joins paths with a hardcoded forward slash or compares paths as strings works on Unix systems and breaks on Windows, which uses backslashes and drive letters.",
    detect: "Look at which matrix cell fails and read its error. Path separators, line endings and case are the usual suspects.",
    fixNow: "Use the language's path library instead of string concatenation.",
    fixLong: "Keep the Windows cell in the matrix if you support Windows. Add lint rules against hardcoded separators.",
    tradeoff: "Dropping Windows from the matrix makes CI green and ships the bug to Windows users.",
    talk: "A single failing matrix cell points at a platform difference. I fix the portable code, not the matrix.",
    trigger: "New code that builds paths with string concatenation.",
    rootCause: "Platform assumptions in code that is meant to be portable.",
    lesson: "The matrix exists to catch platform bugs. Believe it.",
    basics: "A build matrix runs the same tests on several systems. Windows writes folder paths with backslashes, Linux and macOS with forward slashes. Code that assumes one style passes on two systems and fails on the third.",
    steps: "The project supports Linux, macOS and Windows | A new helper joins paths with a forward slash | Tests compare the result with an expected string | Windows produces a different separator | Only the Windows cell fails",
    terms: "Build matrix = Running one job across combinations of OS and versions | Path separator = The character between folder names in a path",
    advanced: "Set fail-fast to false so one failing cell does not cancel the others, which helps you see whether a failure is platform-specific. Normalise paths in tests with the path library. Git on Windows may also convert line endings, which breaks snapshot tests unless .gitattributes pins them.",
    pipe: { tool: "gha", stage: "unit", exit: 1, cmd: "npm test",
      log: `
      |. matrix: os=windows-2022 node=22
      |! FAIL src/fs/resolve.test.ts
      |!   ● resolveConfigPath › joins project root and config name
      |!     Expected: "C:\\\\work\\\\app\\\\config\\\\app.json"
      |!     Received: "C:\\\\work\\\\app/config/app.json"
      |       12 |   expect(resolveConfigPath(root, "app.json"))
      |. other cells: ubuntu-24.04 passed, macos-14 passed`,
      diag: ["The code joins paths with a hardcoded forward slash, which breaks on Windows :: The received path mixes backslashes with forward slashes.",
        "The Windows runner is broken :: Other tests ran and this one failed on a specific path value.",
        "Node 22 changed path behaviour :: The same Node version passes on Linux and macOS.",
        "The test is flaky :: The output is the same wrong path every time."],
      fix: ["Use path.join for the config path :: The separator then matches the platform.",
        "Remove windows from the matrix :: Windows users get the bug.",
        "Make the test replace backslashes before comparing :: The test passes and the app still builds wrong paths on Windows.",
        "Mark the test as skipped on Windows :: Same as dropping coverage for that platform."] },
  }),
  P({
    id: "submodule-not-checked-out", category: C.build, title: "Git submodule is empty in CI",
    symptom: "The build fails because a vendored folder is empty. Locally the folder is full.",
    why: "The folder is a git submodule. Developers cloned with recursive submodules long ago. The CI checkout step does not fetch submodules by default, so the folder exists but has no files.",
    detect: "The missing path is listed in .gitmodules. The checkout log shows no submodule fetch.",
    fixNow: "Enable submodule checkout in the CI checkout step and give it credentials if the submodule is private.",
    fixLong: "Consider replacing the submodule with a package dependency. If it stays, document it and check it in CI.",
    tradeoff: "Submodules pin exact commits but add steps for everyone. Packages are easier to consume and version.",
    talk: "An empty folder that is fine locally is often a submodule CI did not fetch. I enable submodule checkout and consider moving it to a package.",
    trigger: "A new pipeline using the default checkout settings.",
    rootCause: "The repository relied on submodules but the pipeline did not fetch them.",
    lesson: "A clean clone in CI shows every hidden setup step your laptop already did.",
    basics: "A submodule is a repository inside another repository. Cloning the outer one does not fetch the inner one unless you ask. Your laptop fetched it once long ago. CI starts fresh each time and gets an empty folder.",
    steps: "The project includes a protocol definitions repo as a submodule | Developers cloned with recurse-submodules | The new workflow uses checkout with default settings | The submodule folder is empty | The build cannot find the definition files",
    terms: "Submodule = A git repository embedded in another at a fixed commit | Recursive clone = A clone that also fetches all submodules",
    advanced: "Private submodules need a token with access to the other repository, and the default workflow token is often scoped only to the current repository. Submodule URLs over ssh fail in CI without keys, so use https with a token or relative URLs.",
    pipe: { tool: "gha", stage: "build", exit: 1, cmd: "make proto",
      log: `
      |. ##[group]Run actions/checkout@v4
      |. with: fetch-depth: 1, submodules: false
      |. ##[endgroup]
      |protoc -I third_party/protos --go_out=gen third_party/protos/orders/v1/*.proto
      |! Could not make proto path relative: third_party/protos/orders/v1/*.proto: No such file or directory
      |! make: *** [Makefile:14: proto] Error 1
      |. + cat .gitmodules
      |. [submodule "third_party/protos"]`,
      diag: ["third_party/protos is a submodule that the checkout step did not fetch :: Checkout ran with submodules false and .gitmodules lists the folder.",
        "protoc is not installed :: protoc ran and complained about missing files.",
        "The proto files were deleted upstream :: The folder is empty because it was never fetched.",
        "The Makefile has a typo :: The path matches .gitmodules exactly."],
      fix: ["Set submodules: recursive on the checkout step with a token that can read the submodule :: The files are present before make runs.",
        "Copy the proto files into the main repository by hand :: They drift from the source of truth.",
        "Install a newer protoc :: The files are still missing.",
        "Rerun the job :: Checkout settings are the same, so the folder is still empty."] },
  }),
  P({
    id: "shallow-clone-versioning", category: C.build, title: "Shallow clone breaks git describe and versioning",
    symptom: "The build fails or produces version 0.0.0-unknown. The versioning tool says no names found, cannot describe anything.",
    why: "CI checks out only the latest commit for speed. Tools that compute versions from tags, like git describe or semantic release tools, need history and tags. With depth 1 there are no tags to find.",
    detect: "The checkout uses fetch-depth 1. git describe fails in the job and works in a full clone.",
    fixNow: "Fetch full history and tags for the job that computes the version.",
    fixLong: "Compute the version once in a dedicated job with full history and pass it to other jobs. Keep shallow clones for jobs that do not need history.",
    tradeoff: "Full clones of big repositories are slower. Fetch tags only, or use a deeper but bounded depth.",
    talk: "Shallow clones are fast but have no tags. Versioning from git needs history, so I fetch it only where needed.",
    trigger: "Switching checkout to fetch-depth 1 to speed up CI.",
    rootCause: "A speed optimisation removed the git history that versioning depended on.",
    lesson: "Know what each job reads from git before trimming the clone.",
    basics: "A shallow clone downloads only the newest snapshot of the code, not the full history. That is faster. But some tools work out the version number by looking at past tags. With no history, they find nothing.",
    steps: "A team speeds up CI with shallow clones | The release job runs git describe | No tags exist in a depth-1 clone | The version comes out empty or the step fails | The team fetches tags in the release job only",
    terms: "Shallow clone = A clone with limited history, often just one commit | git describe = A command that names a commit relative to the nearest tag",
    advanced: "actions/checkout with fetch-depth 0 fetches all history and tags. git fetch --tags --unshallow converts an existing shallow clone. Some tools such as setuptools-scm or GitVersion silently fall back to a default version, which can publish wrong version numbers, so make them fail loudly.",
    pipe: { tool: "gha", stage: "build", exit: 128, cmd: "VERSION=$(git describe --tags --always --dirty --match 'v*' --abbrev=0) && make release VERSION=$VERSION",
      log: `
      |. ##[group]Run actions/checkout@v4
      |. with: fetch-depth: 1
      |. ##[endgroup]
      |! fatal: No names found, cannot describe anything.
      |. + git rev-parse --is-shallow-repository
      |. true
      |. + git tag | wc -l
      |. 0`,
      diag: ["The checkout is shallow so there are no tags for git describe to find :: The repository is shallow and has zero tags.",
        "The repository has never been tagged :: Tags exist in the repository. The clone did not fetch them.",
        "git is too old on the runner :: git ran and correctly reported no names.",
        "The match pattern v* is wrong :: There are no tags at all in the clone, so no pattern could match."],
      fix: ["Use fetch-depth 0 or fetch tags in the job that computes the version :: git describe sees the tags and returns the right version.",
        "Hardcode VERSION=1.0.0 :: Every build gets the same wrong version.",
        "Remove the --tags flag :: Lightweight tags still do not exist in the clone.",
        "Rerun the job :: The clone is shallow every time."] },
  }),
  P({
    id: "lfs-not-pulled", category: C.build, title: "Git LFS files are pointers in CI",
    symptom: "A test or build fails reading an image or model file. The file contains three lines of text starting with version https://git-lfs.github.com/spec/v1.",
    why: "Files stored in Git LFS are replaced by small pointer files in the repository. The checkout step does not download LFS content unless asked, so the build reads the pointer instead of the real file.",
    detect: "The file is tiny and starts with the LFS pointer header. .gitattributes marks the path with filter=lfs.",
    fixNow: "Enable LFS in the checkout step.",
    fixLong: "Fetch LFS only in jobs that need the files, cache LFS objects, and watch LFS bandwidth quotas.",
    tradeoff: "Fetching LFS in every job costs time and bandwidth. Limit it to the jobs that read those files.",
    talk: "A three-line text file where a binary should be is an LFS pointer. I enable LFS in the checkout of the jobs that need it.",
    trigger: "A job that reads LFS-tracked assets with default checkout.",
    rootCause: "The pipeline did not fetch LFS content that the build needed.",
    lesson: "Pointers are not content. Check what your checkout actually downloads.",
    basics: "Git LFS keeps big files outside the main repository and leaves a small note in their place. Your laptop downloads the real file automatically. CI only gets the note unless you turn LFS on, so a program trying to open an image finds a small text file instead.",
    steps: "Test fixtures are stored in Git LFS | The CI checkout has LFS turned off | The fixture files are 130 byte pointers | The image decoder fails on the first test | The team enables LFS for the test job",
    terms: "Git LFS = Large File Storage, a git extension for big files | Pointer file = A small text file that stands in for an LFS object",
    advanced: "LFS has storage and bandwidth quotas on hosted platforms, and CI can burn through bandwidth quickly. Cache the .git/lfs folder keyed on the LFS object list. Some tools such as git lfs fsck and pre-push hooks catch files that should be in LFS but were committed directly.",
    pipe: { tool: "gitlab", stage: "unit", exit: 1, cmd: "pytest tests/imaging",
      log: `
      |. GIT_LFS_SKIP_SMUDGE=1
      |tests/imaging/test_thumbnails.py::test_resize_jpeg FAILED
      |! E   PIL.UnidentifiedImageError: cannot identify image file 'tests/fixtures/cat.jpg'
      |. $ head -c 200 tests/fixtures/cat.jpg
      |. version https://git-lfs.github.com/spec/v1
      |. oid sha256:4d7a214614ab2935c943f9e0ff69d22eadbb8f32b1258daaa5e2ca24d17e2393
      |. size 284112`,
      diag: ["The fixture is a Git LFS pointer because the job skips LFS content :: The file starts with the LFS spec header and GIT_LFS_SKIP_SMUDGE is set.",
        "The JPEG file is corrupted in the repository :: The real object is 284 KB. The job only has its pointer.",
        "Pillow is missing JPEG support :: Pillow would say decoder jpeg not available, not that it cannot identify the file.",
        "The test path is wrong :: The file exists at that path. It is just a pointer."],
      fix: ["Remove GIT_LFS_SKIP_SMUDGE for this job or run git lfs pull before tests :: The real image is present.",
        "Commit the images directly to git :: It bloats history and defeats LFS for everyone.",
        "Reinstall Pillow with extras :: The input file is still a pointer.",
        "Mark the imaging tests as expected failures :: The feature goes untested."] },
  }),
  P({
    id: "warm-cache-only-build", category: C.build, title: "The build only works with a warm cache",
    symptom: "After the cache is cleared or expires, the build fails at a dependency that no longer exists upstream. With the old cache it passed for months.",
    why: "The cache held a copy of a package version that was later removed or yanked upstream. The build silently depended on the cache to have it. A cold run exposed that the declared dependency can no longer be downloaded.",
    detect: "Run the build with caches disabled. The failure names a version that the registry no longer serves.",
    fixNow: "Move to a version that exists, or restore the artifact into an internal mirror if you must keep it.",
    fixLong: "Run a scheduled cold build with no cache. Mirror dependencies internally so upstream removals do not break builds.",
    tradeoff: "Cold builds cost runner time. One a night is cheap insurance.",
    talk: "Caches should only make builds faster, never make them possible. I run a scheduled cold build to prove that.",
    trigger: "Cache eviction after a dependency was yanked upstream.",
    rootCause: "The cache hid a broken dependency declaration for months.",
    lesson: "If it only builds with the cache, it does not build.",
    basics: "A cache keeps copies of downloads. If the original disappears from the internet, the cache still has a copy, so builds keep working. When the cache is cleared, the copy is gone too, and the build fails because it cannot download the missing piece.",
    steps: "A library version is yanked from the registry | CI keeps passing because it restores the package from cache | The cache expires after a period of inactivity | The next run tries to download the yanked version | The install fails and the team upgrades the dependency",
    terms: "Cold build = A build with no cache | Yank = Withdrawing a published version from a registry",
    advanced: "The same applies to Docker base images pulled by tag that were deleted, and to Gradle or Maven snapshots. A nightly job with caches disabled turns this hidden risk into a visible failure on your schedule rather than during an urgent fix.",
    pipe: { tool: "gha", stage: "install", exit: 1, cmd: "cargo build --locked",
      log: `
      |? Cache not found for input keys: cargo-Linux-1f9e2c7d0b41, cargo-Linux-
      |    Updating crates.io index
      |! error: failed to select a version for the requirement \`quickparse = "=0.4.2"\`
      |! candidate versions found which didn't match: 0.4.3, 0.4.1, 0.3.9
      |! location searched: crates.io index
      |! required by package \`ingest v1.2.0 (/home/runner/work/ingest)\`
      |? note: version 0.4.2 is yanked`,
      diag: ["quickparse 0.4.2 was yanked and the build only worked because the cache still held it :: Cache not found, then the exact pinned version is reported as yanked.",
        "crates.io is down :: The index updated and listed other versions.",
        "The --locked flag is wrong :: --locked correctly refused to change the lockfile.",
        "Rust is too old :: The resolver found versions and rejected only the yanked one."],
      fix: ["Upgrade to quickparse 0.4.3 in Cargo.lock and add a nightly cold build :: The dependency resolves and future yanks are caught early.",
        "Restore an old cache archive :: It works until the next eviction.",
        "Drop --locked so Cargo picks a version :: It may pick an untested version silently.",
        "Retry the job :: The version is still yanked."] },
  }),
];
