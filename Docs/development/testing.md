# Testing and verification

## Step 15 web foundation

Run `pnpm exec vitest run apps/web/src` for the business formatting, native markup, Unicode text and contrast checks. From the repository root, start the dev server with `pnpm --filter @sportify/web dev` and open `http://127.0.0.1:3000/foundation`. The gallery uses local demonstration data.

The [Chromium script](../../apps/web/test/foundation-browser.mjs) uses Node's WebSocket and Chrome DevTools Protocol. Supply a local Chromium or Chrome executable and axe-core 4.10.3's `axe.min.js` from the [pinned package archive](https://registry.npmjs.org/axe-core/-/axe-core-4.10.3.tgz). Keep the scanner outside source, for example under the ignored `tmp/` directory. The script accepts only loopback URLs. It writes screenshots and its fresh browser profile under `test-results/step15/english-only`.

```powershell
node apps/web/test/foundation-browser.mjs http://127.0.0.1:3000 'C:/Program Files/Google/Chrome/Application/chrome.exe' 'tmp/step15/package/axe.min.js'
```

Build with `pnpm --filter @sportify/web build` and start with `pnpm --filter @sportify/web start` once the dev server is stopped. Run the same browser script with `production` as the final argument to check the gallery 404, English HTML and absence of preference storage and retired assets. See the [Step 15 verification record](../design/step15-verification.md) for actual results and manual checks.

## Step 14 authorization

The local suite covers route completeness, tenant role and service defenses, and UTC subscription boundaries. The [isolated Oracle instructions](../security/authorization-tests.md) pin the Step 14 disposable owner and the exact read grants needed by the test. Use the Windows formatting method below if root enumeration is blocked.

## Step 13 tenant resolution

On Windows, repository-wide Prettier enumeration can stop with `EPERM` in the ignored `tmp/step05-python/pypdf` directory. Use `git ls-files --cached --others --exclude-standard -z` to enumerate tracked and unignored new source paths. Pass those paths to `prettier --check --ignore-unknown` in batches within the Windows argument limit, using the repository's existing Prettier ignore rules. The closeout checked 584 paths with this method.

Run `npx --yes pnpm@10.34.9 test:coverage` to exercise the tenant module with the standard suite. The host unit cases cover structural parsing. The Nest HTTP fixtures use raw TCP for duplicate, omitted and malformed Host and a real loopback Node proxy for Host preservation. The fixture controllers are test-only. The [isolated Oracle harness](../security/step13-verification.md) runs the compiled guards and repositories with actual Oracle sessions and a bounded concurrency rendezvous. See the [host contract](../security/host-and-proxy-trust.md) for deployed ingress acceptance.

## Step 12 account authentication

The account HTTP tests use the actual Nest request pipeline and a database double. The Chromium fixture uses real HTTPS, the compiled browser boundary and two sibling hosts. The separate Oracle suite exercises the compiled API, scoped grants, a local reset-mail sink, committed writes and coordinated races. [Exact Oracle setup and verification](../auth/step12-verification.md)

```powershell
npx --yes pnpm@10.34.9 test:http
npx --yes pnpm@10.34.9 build
node database/tests/step12-browser.mjs 'C:/Program Files/Google/Chrome/Application/chrome.exe'
```

The browser fixture needs OpenSSL on PATH. `SPORTIFY_OPENSSL` can supply its absolute executable path. The test certificate is trusted only by the disposable browser instance through its public-key pin.

## Step 11 registration

`pnpm test:coverage` covers the API routes, Argon2id and compromised-password handling, source admission, and a loopback email sink. The compiled real-Oracle suite uses a distinct disposable Step 11 owner, drives concurrency and rollback, and grants only reviewed temporary privileges. [Exact verification commands](../auth/registration.md#isolated-oracle-verification)

## Step 10 foundation verification

`pnpm test:oracle:foundation` builds the compiled API, worker and migration dependencies and runs the operator-only Oracle suite. The runbook gives the equivalent commands with protected credentials loaded only by Node. Read-only `--baseline` and runtime `--lifecycle` can run independently. A missing owner prerequisite exits 1. Ordinary CI runs the standalone unit tests. [Commands](../database/step10-operator-setup.md) ? [Evidence](../database/verification-report.md)

Use Node 22.22.0 and pinned pnpm 10.34.9. If pnpm is absent, replace `pnpm` below with `npx --yes pnpm@10.34.9`. No global compiler or runner is needed.

| Command                             | Purpose                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| `pnpm lint` / `pnpm lint:fix`       | ESLint CLI with zero warnings; the latter explicitly applies fixes                         |
| `pnpm format:check` / `pnpm format` | Read-only Prettier validation / explicit formatting                                        |
| `pnpm typecheck`                    | Build shared dependencies, generate web route types, strictly check all workspaces         |
| `pnpm test`                         | Build shared packages, then deterministic non-watch Vitest run                             |
| `pnpm test:watch`                   | Build shared packages and watch focused tests during development                           |
| `pnpm test:coverage`                | Non-watch tests plus V8 coverage and thresholds                                            |
| `pnpm build`                        | Production builds in dependency order                                                      |
| `pnpm check`                        | Format check → lint → typecheck → non-watch tests → production build; stops on any failure |

## Current suites

One Vitest Node-environment runner discovers `apps/{api,worker}/src/**/*.test.ts`, `packages/validation/src/**/*.test.ts`, and `apps/api/test/**/*.e2e-spec.ts`. No browser emulator, static-text component test or global pass-with-no-tests option is configured. Behavior-free shared-types/shared-config packages and transport type declarations and the static web page have no behavior requiring a unit suite yet.

Tests cover absent defaults, accepted modes/port boundaries, malformed and empty input, safe errors, unknown input stripping, development-file precedence, production/test file isolation and read errors. Temporary test fixtures contain synthetic configuration, are isolated under OS temp directories and are removed in teardown. Tests do not need real `.env` files or external services.

Startup tests reject invalid config before Nest resource creation or worker lifecycle allocation. A real local Nest application uses an ephemeral listener, returns 404 and closes in teardown. Worker tests use fake timers and invoke the installed handler without signaling unrelated test-runner listeners; both shutdown paths clear timers/listeners and tolerate repeated shutdown. These are Node unit/local startup checks, not Oracle integration or proof of POSIX signal delivery.

Production TypeScript settings remain Node16/CommonJS for API/worker, while web keeps Next's bundler settings. For API source/tests, a scoped Vite plugin uses the existing TypeScript compiler with legacy decorators and emitted runtime metadata before Vitest transforms the module. This matches production decorator settings without changing its module mode or adding a runner. A real HTTP test verifies DTO parameter metadata by rejecting invalid input and preserving valid boolean false. Use concrete runtime DTO imports, not type-only imports, for decorated parameters. Production continues to use `tsc`.

## HTTP integration suites

`pnpm test:http` builds shared packages and runs `apps/api/test/**/*.e2e-spec.ts` through the existing Vitest runner. Root `test`, `test:coverage`, `check` and CI include them automatically. To run one file: `pnpm build:packages`, then `pnpm exec vitest run apps/api/test/health.e2e-spec.ts`.

`test/support/http-fixture.ts` registers test-only controllers/DTOs in a test module. It calls the same `configureApp()` as production before initialization, preserving early request-context/parser ordering, global prefix, filters, interceptor and pipe. Applications listen on ephemeral loopback ports and close in teardown or on fixture creation failure. The production TypeScript build excludes the entire test directory and source unit tests; AppModule imports only HealthModule.

Coverage exercises real HTTP success/error envelopes, status/body semantics, nested/unknown DTO fields and strict booleans, parser 400/413 failures, correlation isolation, secret redaction, route-template logs, single completion on client disconnect, already-sent response handling and readiness 200/503/no-store. Captured structured sinks avoid console assertions. Readiness uses injected application state, not a mocked Oracle result. Bound validation details and log-sink isolation also have focused unit checks. No dependency connection is attempted.

Client-disconnect tests close the native HTTP response and await an event-driven completion record with a bounded diagnostic timeout; completion clears its listener/timer. No fake production routes, busy polling or lingering servers are required. These are local HTTP integration tests, not browser end-to-end or Oracle integration tests.

## Coverage and diagnostics

Coverage includes executable API/worker source introduced in this step and the shared environment helper. Environment files and the shared parser require 95% statements/lines/functions and 90% branches. This high scoped gate protects configuration failure paths without inventing an artificial percentage across empty packages or a static UI. Main entry-point and lifecycle coverage is reported too; it is not excluded merely to improve percentages.

Reports: `coverage/index.html`, `coverage/lcov.info`, `coverage/coverage-summary.json`, and `test-results/unit.xml`. Outputs are ignored. CI uploads them when available, including after a failure. No claimed security scan is part of this step.

## Lint and formatting boundaries

The root flat ESLint configuration scopes the official Next core-web-vitals/React/hooks/accessibility rules to web, type-aware recommended TypeScript rules to application/shared TS projects, and untyped config checks to root tooling. Promise misuse, accidental `any`, unused imports/variables, app-internal shared imports and direct process environment access outside loaders are checked. Prefix an intentionally unused argument with `_`; do not use broad disables. Prettier disables conflicting formatting rules in ESLint.

Prettier covers authored code/config/CSS/YAML and maintained setup/planning documentation. Generated content, lockfiles, uploaded source packages/PDFs, generated agent instructions and untouched Step 01 reference documents are excluded. Existing reference documents are not rewritten to make checks green.

For failures, run the failing command or a focused `pnpm exec vitest run path/to/file.test.ts` after `pnpm build:packages`. Fix the cause rather than disabling a check. Root watch builds shared packages once; rebuild validation/api-contracts if their consumed implementations change.

## Future suites

Oracle integration belongs to an explicit later step, runs against actual isolated Oracle, and proves constraints/transactions/concurrency with separate connections. No mock or SQLite result substitutes for it. Browser end-to-end and accessibility suites will exercise real connected workflows separately; their tooling is not installed here. No business feature, deployment, database migration or cloud service is required by the current suite.

## Step 06 Oracle boundary tests

`pnpm test` and `pnpm test:coverage` include `packages/database/src/**/*.test.ts`, API readiness unit/real-HTTP tests and worker lifecycle tests. Driver mocks are explicitly unit tests: no real Oracle query/transaction/TLS evidence is implied. Environment loader tests inject isolated placeholder credentials, retain process/file precedence and skip local files in test/production. HTTP fixtures use production configureApp and inject readiness state; production application tests inject a fake database factory and close all applications/pools. Fake timers/listeners are restored. No production test controller, endpoint or database-health toggle was added.

The real suite is explicitly invoked as `pnpm test:oracle` (or separate `pnpm oracle:connectivity` / `pnpm oracle:privileges`), excluded from normal tests/checks/PR CI. It fails prerequisites with exit 1 instead of skipping when target designation or secrets are absent. See [live requirements, safe checks and pending fixture/outage gates](../database/oracle-verification.md). No runtime DDL rights or business mutations are allowed for tests. Transaction persistence remains pending until an approved owner-created disposable fixture and cleanup protocol exist.

The mTLS follow-up adds wallet configuration failures (missing/empty/relative/NUL paths or missing password), real temporary-file metadata/readability preflight tests (missing, empty, directory versus regular file) and exact forwarding of walletLocation/walletPassword to the mocked driver. Dummy wallet files contain authored non-certificate text and are removed after tests. These checks do not parse actual wallet material or prove decryption/TLS/Oracle behavior. A normal build/PR test run never requires a real wallet or credentials.

## Step 07 migration tests

`pnpm test` / `pnpm test:coverage` include packages/migrations/src/*.test.ts: artifact format/confinement/order/checksums, planning/repair admission, owner/target/config privacy, same-session advisory-lock protocol, registry bootstrap/refusal, failure stopping, lifecycle cleanup and exact catalog metadata comparisons. Driver/metadata fixtures are explicitly unit evidence; they do not prove DDL commits, FK enforcement, real locking or grants on Oracle. Existing API/worker tests remain in the normal run.

`pnpm test:oracle:runner` is retained as an alias for the full explicit disposable Step 07 suite described below. It is excluded from normal tests/CI, fails incomplete prerequisites instead of skipping, and requires approved artifacts plus a distinct empty SPORTIFY_TEST_OWNER. The implementation now includes controlled failure/repair, tenant integrity and positive/negative runtime privilege checks. Those checks have now passed on the designated Oracle target; see the dated execution/recovery evidence. The suite retains disposable installed schema/history and cleans only its own nonce lock-probe table; see [test safety](../../database/tests/README.md).

## Step 06 acceptance audit evidence

On 22 November 2026, `pnpm check` and `pnpm test:coverage` passed all 177 tests and existing gates. The existing compiled connectivity and original privilege tools passed using secure child-process environment injection against the operator-designated real database; these were separate from ordinary tests, and the aggregate root `test:oracle` command was not claimed executed. Actual API/worker built main entry points also started and stopped through Windows terminal Ctrl+C; wrapper interruption status was 1, with worker cleanup confirmed and API listener released. Read-only operator probes confirmed temporal rejection/reuse, charset and server release. No test fixture, business table, DDL privilege or migration was introduced. See [current acceptance record](../planning/progress.md) and [live limits](../database/oracle-verification.md).

## Resumed Step 07 tests

Fast pure/driver-mock tests now also include `database/tests/unit/**/*.test.mjs`; `pnpm test` builds the public operator package before imports. Recovery-plan checks preserve release checksums and refuse unresolved failure/tampered repair, and runtime configuration tests forbid falling back to owner credentials. These are unit tests, not Oracle evidence.

`pnpm test:oracle:step07` is the explicit full disposable suite (the previous runner alias is retained). It is excluded from ordinary tests/CI and requires an approved ready manifest, verified dedicated empty test owner, real runtime credentials and explicit disposable confirmation. The suite uses the same public migration functions as operator commands, tests exact Oracle error/constraint outcomes, rolls back integrity/customization DML, closes resources and retains deliberate failure/repair history in the disposable schema. It does not clear or reuse an application schema. [Safety/prerequisites](../../database/tests/README.md) and [owner configuration](../database/migration-guide.md) apply; the live suite and independent application clean/repeat/catalog checks now passed, documented in [dated evidence](../database/step07-verification.md).

Static commands: `python database/design/verify-design.py` (broader design/links) and `python database/verification/verify-step07-design.py` (restricted scoped SQL/metadata agreement). Neither compiles/executes Oracle SQL. Run full formatting/lint/typecheck/tests/build and meaningful coverage after code changes.

## Actual Oracle extended-string regression

Catalog unit tests now cover allowed internal LOB storage only for exact validated extended VARCHAR2 columns, and refuse unrelated/ordinary-column LOB claims. The explicit disposable reconciliation additionally has pure checksum/preservation and wrong-owner/history refusal tests. These unit checks do not replace its actual Oracle execution; see [live evidence](../database/oracle-verification.md) and [one-shot recovery safety](../../database/tests/README.md#explicit-first-run-extended-string-reconciliation).

## Step 08 explicit Oracle tests (executed under D-22)

`pnpm test:oracle:step08` builds the public migration package and runs database/tests/oracle-step08.mjs, excluded from ordinary tests/CI. It requires an accepted ready manifest, exact new disposable identity, known target, separate private configuration and initially empty owner. Old Step 07 test repairs are preserved in their separate owner. [Detailed prerequisites and barrier/cleanup semantics](../database/step08-verification.md) apply.

Unit tests validate half-open UTC fixture grids, explicit exact number/timestamp binding, identifier allowlists, owner restrictions and rejection classification. They do not prove Oracle constraints/concurrency. The actual suite checks full clean/repeat/catalog/checksum behavior, named-constraint integrity, A-E separate-session barriers and complete loser rollback/conversion, narrow runtime denials and known-fixture cleanup. No arbitrary sleeps, connection-failure-as-denial, schema wipe or production endpoint. A failed/used target is not automatically cleared or silently adopted. New fixture functions are test-only and are never application booking/payment services.

D-21 clears Step 08 policy review only. The isolated suite now also checks PENDING_PAYMENT, zero-total PAID/no receipt and CK_BOOKINGS_ZERO_PAYMENT rejection, conditional posted-payment/processed-refund uniqueness, and excluded correction/request history. Its normal invocation requires an empty SPORTIFY_STEP08_TEST_OWNER; the current used target supports only the guarded recovered-state flag documented below. Local unit/static checks do not execute these Oracle assertions; do not run the suite with the Step 07 test credential file.

D-22 executed the full Step 08 Oracle suite successfully after its initial CASE-comparator failure. Only the exact observed isolated state supports `node --env-file="<protected-step08-file>" database/tests/oracle-step08.mjs --reconcile-case-catalog`: first verify matching checksums/full catalog/zero business rows, retain FAILED 000017 and APPLIED repair 000018, then run all integrity/A-E/cleanup/denial cases. Unknown histories refuse recovery. Normal no-argument invocation still requires a genuinely empty owner. Do not drop/recreate or clear the used schema. Current acceptance: 40 Oracle rejection cases/A-E, 201 local tests and builds; [full recovery and limits](../database/step08-verification.md).

## Step 09 database-only checks

Run python database/verification/verify-step09-design.py for local dictionary/register/index/49-table artifact agreement (no Oracle execution), plus the existing Step 07/08 prefix verifiers and python database/design/verify-design.py. Run pnpm exec vitest run database/tests/unit/step09-fixtures.test.mjs for the focused test-harness units. pnpm check covers formatting, lint, types, all ordinary units/HTTP tests and builds; pnpm test:coverage reports production-source coverage independently.

pnpm test:oracle:step09 builds compiled migration dependencies and explicitly invokes the separate Oracle suite using injected operator configuration. Missing approvals/configuration must fail, not skip/pass. Prefer the protected Node --env-file invocation in the [operator guide](../database/step09-verification.md) so secrets are not supplied to a package-manager/build process. No ordinary CI enables it. Test sources live only under database/tests and are not production APIs/processors. Close sessions, roll back unfinished DML and remove only known isolated fixtures; retain failure/history/schema for inspection.

## D-24 reconciliation tests

The Step 09 fixture builders supply explicit synthetic MAX_ATTEMPTS; production SQL has no retry-budget/scheduling defaults. The real suite adds missing-budget ORA-01400 assertions and derives over-budget cases from the fixture cap. Fixture prices/codes/quotas/times are not commercial or operating configuration. Runtime guard tests still require review-hold refusal before credentials/connection, now for technical evidence rather than missing policy approval. No live suite is executed by ordinary checks. [Staged operator gates](../database/step09-verification.md).

## Step 09 executed Oracle evidence

The final complete isolated invocation used --reconcile-case-catalog after the observed 000019 CASE metadata failure. Its guard admits only the known failed/linked clean states in SPORTIFY_STEP09_TEST_OWNER; there is no general reset/resume. Original SQL/history checksums remain immutable, FAILED 000019 stays linked to test-only 000027, and no application repair entry exists. The suite passed integrity, transaction/concurrency, cleanup and runtime checks; application apply/repeat/verify/status passed afterward. [Exact commands and limitations](../database/step09-verification.md). Local suite is now 24 files / 210 unit/HTTP tests; coverage remains production-source evidence, not Oracle coverage. Do not rerun fresh-owner preparation against installed test owners.
