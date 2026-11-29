# Decision register

## D-29 — Step 10 final owner approval

27 November 2026. The owner explicitly approved the Step 10 Oracle database foundation, including the 49-table schema, 26 migrations, 214 automated tests, live evidence, schema reconciliation and retained Git checkpoint. Outstanding items remain assigned to their owning phases. MVP completion and production readiness have separate acceptance gates. [Final review](../database/step10-final-engineering-review.md)

## D-30 — Step 11 registration and email verification

27 November 2026. Approve Q-15 for global pending signup, explicit verification POST and atomic initial tenant and membership creation. The mailbox holder establishes the only password and provides the final owner profile and tenant name. The transition creates a `PENDING_ONBOARDING` tenant, assigns only its scoped `BUSINESS_OWNER` role and issues no session. Legal profile, location and primary sport are collected in onboarding. `BUSINESS_OWNER` receives the reviewed 19-code allowlist, excluding `subscription.manage`. Manager and Receptionist defaults remain inactive with zero assignments and mappings. Public requests never supply ownership or platform privileges.

Approve the Q-09/Q-11 HMAC-SHA-256 design for verification email only, with external versioned keys, digests and reference-only outbox intent. Approve the Q-23 password and rate limits for this workflow, including compromised-password screening, a 60-minute token, a 60-second resend cooldown, three issuance events per 15 minutes per account and configurable initial source limits of ten issuance requests and 30 confirmations per 15 minutes. Permit forward migration `000027` and minimal reviewed runtime grants. The remaining commercial and operating policies have their existing decisions and owning phases. [Registration contract](../auth/registration.md) · [Delivery procedure](../auth/email-verification.md)

## D-31 — Step 11 final approval and development integration authorization

28 November 2026. The owner approved Step 11 engineering after the final review, including D-30 security decisions, the 226 automated tests, three consecutive isolated Oracle runs, migration `000027` and local verification email delivery. The owner accepted that the original intermittent signup failure was not reproduced and its cause remains unconfirmed. [Final engineering review](../auth/step11-final-engineering-review.md)

The owner authorized migration `000027`, direct `CREATE VIEW` for `SPORTIFY_SCHEMA_OWNER` if required, and the exact reviewed Step 11 runtime grants on the designated development ATP `fce953xa`. Apply only after the documented baseline, maintenance, write-pause and recovery preconditions pass. Development workflow writes, corrective migrations, restore operations, public registration, deployment and Step 12 have separate authorization. The next login implementation must require an eligible `ACTIVE` user with verified credentials and authorized tenant access. [Development integration plan](../auth/step11-development-integration.md)

The owner subsequently authorized the development maintenance window and accepted a verified rebuild of the seed-only, 26-migration baseline as fallback recovery. Prefer forward recovery. A destructive operation requires separate explicit approval. The verified recovery inputs and ledger are archived outside the checkout. The guarded ADMIN check confirmed zero application sessions and jobs, then issued direct `CREATE VIEW`. On 28 November the application owner applied `000027` and all 21 reviewed runtime grants. Catalog, replay, seed preservation and read-only runtime checks passed. Public registration remains disabled. [Development verification](../auth/step11-development-integration.md#integration-checkpoint)

## D-32 — Step 12 account authentication implementation

The user authorized login, current account lookup, current-device logout, password reset and server-side dashboard sessions, with scoped verification. The approved Argon2id policy and separate Oracle session audiences are inherited. The browser implementation is same-origin by construction. D-33 supplies the subsequent host and operating policy approvals. [Account contract](../auth/login-and-logout.md) · [Browser boundary](../auth/browser-security.md) · [Session policy](../auth/server-side-sessions.md)

## D-33 — Step 12 policy approval and isolated Oracle verification

28 November 2026. The owner conditionally accepted the implementation and historical local evidence. Final Step 12 approval requires successful live Oracle migration, workflow, rollback, concurrency and privilege verification.

- **Browser architecture (Q-08).** Intended dashboard `https://app.sportify.lk` and same-origin API `https://app.sportify.lk/api/v1`. Use secure HttpOnly host-only `__Host-` cookies with `Path=/`, no Domain and `SameSite=Lax`, exact-origin verification and signed CSRF. Keep platform-admin and local HTTP sessions separate. Proxy trust stays disabled until verified ingress configuration.
- **Sessions and reset (Q-23 scope).** Configurable initial session defaults are 12 hours absolute and 30 minutes idle with at most one persisted touch per minute. Separate devices keep their sessions. Logout revokes the current session. Reset links last 30 minutes with a 60-second cooldown and at most three issuances per account in a rolling 15-minute window. Replacement revokes previous live links. Confirmation invalidates outstanding links, revokes all sessions and requires a fresh login. An eligible verified owner with an active membership can sign in during onboarding without commercial access.
- **Abuse controls.** Approved source defaults are 30 login attempts, 10 reset requests and 30 reset confirmations per 15 minutes. The deployed login-pair and session-source budgets and reset job budget remain explicit settings. Retention, ingress and scoped email dispatch/provider evidence remain separate.
- **Oracle authorization.** Apply and verify `000028` only in the disposable `SPORTIFY_STEP12_TEST_OWNER` schema on `fce953xa`, with at most 256 MB DATA quota. Preserve the application and prior disposable schemas. Application integration, deployment and route enablement await separate authorization. [Verification](../auth/step12-verification.md) · [Proposed development integration](../auth/step12-development-integration.md)

The isolated live suite passed on 28 November 2026. The read-only postchecks confirmed the disposable 28-migration catalog and cleanup, and the normal application owner's unchanged 27-migration catalog. Engineering verification is ready for final owner approval. [Live evidence](../auth/step12-verification.md#live-oracle-evidence)

## D-34 — Step 12 final approval and development integration authorization

28 November 2026. The owner gave final approval for the Step 12 engineering scope. They accepted D-33, the 238 passing tests, 92.67% overall line coverage, 93.39% auth module line coverage, the live Chromium evidence and the complete isolated Oracle suite.

The owner authorized the controlled maintenance window, migration `000028` and the nine exact reviewed runtime grants for `SPORTIFY_SCHEMA_OWNER` on development ATP `fce953xa`. Before application DDL, verify the target, the original 27-entry ledger, grant and aggregate data baselines, disabled account flags, no conflicting writers and a usable recovery strategy. The verified rebuild fallback applies only if development remains seed-only. Forward recovery is preferred, and destructive recovery requires separate approval. Public rollout, deployment and Step 13 remain separately authorized work. [Verification evidence](../auth/step12-verification.md) · [Application integration and release gates](../auth/step12-development-integration.md)

The controlled development run passed on 28 November 2026. ADMIN confirmed zero application sessions and jobs. The migration runner applied only `000028`, replay was a no-op, and the nine reviewed grants and read-only runtime checks passed. All original history and reference rows matched the private preflight snapshot. [Application verification](../auth/step12-development-integration.md#application-verification-results)

## D-35 — Step 13 tenant resolution and scoped repositories

The explicit Step 13 prompt authorizes the tenant boundary implementation and isolated verification. D-24 remains the authority for the Oracle website slug mapping. D-33 remains the authority for the same-origin dashboard and the separate session audiences. Use a per-request tenant public UUID with a fresh membership check, and keep a website lookup separate from member authority. Accept only the preserved wire Host, with Express proxy trust disabled. The route matrix and resource admission behavior are recorded for owner review. Commercial admission, action and branch authorization, custom domains, production grants and deployment have separate acceptance gates. [Tenant and host decisions](../security/tenant-resolution.md) · [Step 13 verification](../security/step13-verification.md)

## D-36 — Step 13 final owner approval

28 November 2026. The owner approved Step 13 as verified and passed for the application-level and development Oracle scope. Deployed Nginx and Cloudflare behavior, trusted ingress and direct-origin restrictions, TLS and cache isolation are mandatory pre-production gates. The Step 11 and Step 12 authentication, email delivery and deployment security prerequisites still govern public route activation. Both public route flags remain disabled. Step 14 requires a separate scope approval. [Final Step 13 evidence](../security/step13-verification.md) · [Ingress acceptance](../security/host-and-proxy-trust.md#deployment-acceptance) · [Authentication release prerequisites](../auth/step12-development-integration.md#release-prerequisites)

## D-37 — Step 14 authorization scope and open policy

The Step 14 prompt authorizes action permissions, branch scope, subscription guard infrastructure and authorization verification. D-30 owner grants and the existing per-tenant role and location assignment model are authoritative. Manager and Receptionist defaults retain their previously approved inactive and unmapped state. Q-10 commercial admission and Q-21 feature, unit and quota policy remain open. Synthetic cases exercise the enforcement model and do not establish commercial policy. The pre-production gates under D-36 still apply. [Authorization matrix](../security/authorization-matrix.md) · [Subscription guards](../security/subscription-guards.md)

## D-38 — Step 14 conditional approval and isolated verification

The owner conditionally approved the Step 14 implementation and authorized the complete live verification suite only against `SPORTIFY_STEP14_TEST_OWNER` on development ATP `fce953xa`. Application data, the application owner and previous disposable owners remain outside the write scope. D-37 keeps Manager and Receptionist defaults, grace policy, positive commercial admission and quota values open. D-36 keeps public authentication disabled through the existing release gates.

29 November 2026. The first disposable run passed its live authorization assertions and exited 1 during fixture cleanup. The owner approved recovery and a full resume exclusively on the same disposable owner. Recovery and resume both exited 0. Independent checks confirmed 28 applied migrations, zero pending, zero fixtures and zero temporary grants. The owner then authorized read-only application verification. The verified `SPORTIFY_SCHEMA_OWNER` on `fce953xa` matched all 28 applied checksums, the exact catalog, reference seeds and runtime grant baselines. Both public auth flags were disabled. Engineering verification passed. [Engineering review](../security/authorization-tests.md)

## D-39 — Step 14 final owner approval

29 November 2026. The owner approved Step 14 as verified and complete for the application and development Oracle scope. The isolated authorization suite and cleanup passed, and the application-owner ledger, catalog, reference seeds and runtime grant postchecks matched the verified baseline. All Step 14 acceptance checks are complete. D-37 retains the open role-default and commercial policies. Public account and registration routes stay disabled under D-36, and its production release gates remain mandatory. Step 15 awaits a separate scope from the owner. [Final verification](../security/authorization-tests.md)

## D-40 — English-only product and interface

29 November 2026. The owner approved English as the sole language for all SPORTIFY interfaces and application-authored content, including tenant websites, dashboards, authentication, onboarding, booking, administration, notifications, email and system messages. This supersedes D-09's three-language requirement and any conflicts in the PRD, MVP, UX, architecture, roadmap or past instructions. Language switches, preference storage, alternate-language routing and multilingual frameworks require explicit new owner approval. Preserve Unicode user data, explicit business currency and time zone, numeric precision, accessibility and the existing security and release boundaries.

The owner conditionally approved Step 15 subject to the corrected implementation and verification. The revised web foundation passed the required checks and is approved and complete. Screen-reader, cross-browser and physical touch-device verification remain pre-production gates. [Product and architecture amendment](product-and-architecture-amendment.md) · [Step 15 verification](../design/step15-verification.md)

## Earlier decisions and reviews

Status: **D-18 and D-21 scoped decisions approved; remaining unscoped questions retain their review/verification gates.** Source codes resolve in the [source register](../README.md#source-register). Requirement IDs resolve in [traceability](requirements-traceability.md); step numbers resolve in the [roadmap](development-roadmap.md).

Established D-IDs record the user's confirmed direction and later scoped approvals. D-18 and D-21 supersede the corresponding historical proposals; unrelated Q-ID subparts remain open for their stated policy/implementation or verification gates. Approval does not establish implementation or Oracle evidence. To resolve a Q-ID, record the user's decision, date, affected contracts/migrations/requirements and actual verification separately.

## Established direction

| ID | Established decision | Authority and implications |
|---|---|---|
| D-01 | MVP scope takes precedence over the broader roadmap | User Step 01; MVP §§3–4. Future schema entities do not become delivery requirements |
| D-02 | One business per tenant, shared Oracle schema, tenant filtering and composite tenant FKs | User baseline; MVP §3.1; DB §§1, 5. Branches are entitlement-limited |
| D-03 | pnpm/TypeScript, Next.js, NestJS modular monolith, separate Node worker | User technical direction; ARCH §§4–5. Version/ARM64 selection belongs to Step 02 |
| D-04 | Oracle ATP, node-oracledb and parameterized SQL; restricted runtime grants | User technical direction; ARCH §7. Initial pool caps API 8 / worker 2 must be validated against aggregate deployment capacity |
| D-05 | One reservation engine, 15-minute units, database-enforced uniqueness and atomic transactions | User baseline; MVP §6; DB §6. Frontend availability is never the concurrency guard |
| D-06 | Guest booking auto-confirms after valid hold conversion; payment is separate | User baseline; MVP §§3.7, 3.10, 6.5. No approval queue or payment gateway |
| D-07 | Three tenant roles and separately controlled platform administration | User baseline; MVP §§3.12–3.13. Permission/branch checks remain mandatory |
| D-08 | Server sessions with hashed tokens, secure cookies and Argon2id | User technical direction; ARCH §8.4. Cookie topology remains Q-08 |
| D-09 | One responsive branded template and verified tenant subdomains. The original three-language requirement is superseded by D-40. | User baseline; MVP §§2.1, 3.6. No marketplace/custom domains |
| D-10 | Database jobs/outbox, OCI Object Storage, Docker ARM64, Nginx and Cloudflare | User technical direction; ARCH §§11–15. No initial Redis or Kafka |
| D-11 | Preserve financial/booking history and require verified recovery before commercial operations | User baseline; MVP §§6.7, 9.7, 11; ARCH §17. Concrete commercial recovery route remains Q-13 |
| D-12 | Step 01 changes documentation only and stops for user review | User Step 01. No scaffolding, dependency installation/version selection, infrastructure edits, commits or pushes |
| D-13 | Step 05 database design uses NUMBER identity/internal keys, UUID public IDs, TIMESTAMP(6) UTC instants, UTC sessions, IANA zones with Colombo default, NUMBER(12,2)/currency, tenant-aware composite FKs and restricted runtime accounts | Explicit confirmed architectural direction in the user's Step 05 prompt. This fixes the timestamp representation direction of Q-01; it does not approve new policy proposals or establish Oracle execution evidence |

## Open reconciliation and design questions

### Q-01 — Timestamp representation

Step 05 clarification: the user's confirmed direction explicitly selects TIMESTAMP(6) stored as UTC and UTC session initialization. That representation is established, not still an open recommendation. Exact target/driver binding, precision, session lifecycle and real Oracle verification remain open; no runtime result is claimed.

- **Evidence:** ARCH §7.5 recommends `TIMESTAMP WITH TIME ZONE`; SCHEMA §2, DB §2 and SQL-001 use `TIMESTAMP(6)` with a UTC-only convention and `LOCALTIMESTAMP` defaults. DB explains the slot primary-key constraint as the reason.
- **Impact:** Driver binding, pool initialization and date conversion can otherwise shift persisted reservations. REQ-013, REQ-049, REQ-050.
- **Proposed resolution:** Adopt the detailed schema's UTC `TIMESTAMP(6)` representation, amend the architecture record, initialize every newly created pooled session to UTC and explicitly control bind/read conversion. Keep the venue IANA timezone for presentation. Verify the target Oracle release and driver behavior rather than treating the document's database claim as executed evidence.
- **Gate:** Step 03 before time-sensitive schema/driver work; Step 07 round-trip/concurrency tests.

### Q-02 — Partial payments and refunds

**Approved scoped resolution, 23 November 2026:** D-21 resolves this Step 08 policy subpart: full-only payment/refund, zero-total PAID/no receipt, dormant partial labels, effective-record uniqueness and ledger-derived transactional summary. The proposal below is retained as source reconciliation; policy approval is no longer pending, while actual Oracle and production-transaction verification remain incomplete.

- **Evidence:** MVP §6.10 and API §5.11 allow only `UNPAID`, `PAID`, `REFUNDED` in active workflows. SQL-001 bookings permits `PARTIALLY_PAID` and `PARTIALLY_REFUNDED`. API §7.4 caps receipt/refund amounts but does not require a full settlement/refund; its error catalog mentions partial-payment exclusion.
- **Impact:** A valid smaller receipt/refund has no agreed MVP display state; totals and labels could disagree. REQ-029–032.
- **Proposed resolution:** Keep schema superset states dormant and allow only full outstanding settlement and full remaining refundable amount in MVP. Obtain explicit product confirmation; otherwise approve an intentional scope/contract expansion for partial states. Define zero-value bookings and receipt corrections too. Never silently map a partial amount to `PAID` or `REFUNDED`.
- **Gate:** Before Step 10 payment implementation and its DTO/UI contract.

### Q-03 — Complete SQL availability and Oracle execution evidence

- **Evidence:** SCHEMA §§9, 11 references the bootstrap and verification scripts. Both are present in `Docs/SPORTIFY_Database_Design_Package_v1.0/`. Full bootstrap includes 61 table definitions, 361 named constraints, 90 explicit indexes and seeds. Three ERDs and the detailed specification are present.
- **Impact:** There is no missing complete DDL input; there is also no evidence it compiles on the target ATP release. Counts are static, not runtime validation. REQ-048–050.
- **Proposed resolution:** Preserve the supplied bootstrap. At Step 03 inspect constraints/indexes, execute against a dedicated empty staging schema, stop on errors and run SQL-002 plus integration checks. Record corrections through controlled migration/bootstrap review; never invent a replacement schema or edit an applied migration. Review redundant unique-key/index declarations rather than assuming every declaration succeeds.
- **Gate:** Step 03 needs a target Oracle environment and restricted connection access. This does not block Step 02 foundation planning.

### Q-04 — Maintenance concurrency and locking order

**Approved scoped resolution, 23 November 2026:** D-21 approves Tenant -> Location -> Resource -> Hold -> Booking -> Payment and conservative maintenance conflict rejection. PENDING_PAYMENT/CONFIRMED are active; expired holds still conflict while their slot rows exist. Keep the proposed broader entitlement/retention/idempotency requirements scoped to future work; no production coordination or complete race proof is claimed.

Step 05 refinement: the latest concrete proposal is the short tenant-row admission mutex and fixed ordering in [booking invariants](../database/booking-invariants.md). It supersedes the earlier unaccepted preference below for finer-grained admission gates. The coarse design is explicit, unmeasured and requires acceptance/load testing before implementation.

- **Evidence:** DB §6.3 locks a resource before stale-hold cleanup; §6.4 locks a hold for conversion. API §§6.2–6.5 mirrors this. MVP §6.8 forbids maintenance overriding bookings. No complete common lock order covers resource/hold/booking/tenant/branch-block and schedule mutations.
- **Impact:** Resource→hold versus hold→resource paths can deadlock; a branch-wide block or schedule change can race new holds. REQ-015, REQ-018–020, REQ-026, REQ-042.
- **Proposed resolution:** Specify one lock protocol before coding: proposed hierarchy tenant admission gate → branch gate → affected resource IDs ascending → hold/booking records → financial records. Design the admission gates to serialize suspension and branch-wide restrictions without unnecessarily serializing every normal tenant booking. Revalidate optimistic discovery after locks; all booking/block/schedule/resource-state paths participate. Establish bounded deadlock/timeout retry behavior. Validate lock granularity under pilot load before adoption.
- **Gate:** Step 07 design approval and actual Oracle races: hold vs conversion/expiry, booking vs maintenance, cancellation vs new booking and suspension vs conversion.

### Q-05 — Buffer reservation semantics

- **Evidence:** MVP §3.5 makes buffer configurable, starting at zero. SQL-001 resources has before/after minutes, but slot reservations have no core/buffer distinction and no buffer snapshot. API requires the full interval and buffer available.
- **Impact:** Adjacent bookings can consume one another's buffers; later configuration changes can alter historical interpretation. Non-grid buffers do not fit the reservation key model directly. REQ-013, REQ-015, REQ-018.
- **Proposed resolution:** Define occupancy as `[start − before, end + after)`; require buffers to be nonnegative multiples of 15 and reserve every occupied slot under the same hold/item. Price only play duration. Snapshot applied buffers and clarify whether occupancy must fit operating hours, and whether adjacent buffers can overlap (recommend no overlap initially). Default zero remains valid, but do not silently remove the configurable-buffer requirement. Any new snapshot columns require a reviewed migration.
- **Gate:** Step 06 configuration contract, before Step 07 slot algorithm.

### Q-06 — Overnight schedules and local grid alignment

- **Evidence:** MVP §3.5 requires schedules; SQL-001 permits one interval per weekday with `open < close <= 1440`. It cannot directly express a 22:00–02:00 interval in one row. API §2.7 selects local wall time; SQL-001 checks UTC minute alignment. International expansion is product intent, not permission to guess ambiguous times.
- **Impact:** Overnight booking, holiday boundaries and timezone offsets can invalidate an otherwise selectable interval. REQ-012–014, REQ-049.
- **Proposed resolution:** Store overnight openings as two day segments and validate the entire requested interval across dates. Define resource overrides as restrictions within branch opening hours, not an implicit reopening. Split break periods into blocks. Apply holidays in venue-local dates. Validate local grid and resulting UTC slot grid; support `Asia/Colombo` first, and explicitly reject unsupported/ambiguous/nonexistent conversions. If splitting requires multiple intervals on a day, revise the schedule model rather than silently losing hours.
- **Gate:** Step 06 schedule contract and Step 07 boundary tests. Overnight support expectations require user decision before exposing it.

### Q-07 — Price at hold versus price at confirmation

**Approved scoped resolution, 23 November 2026:** D-21 accepts the recommended valid-hold quote freeze/copy, one start-time rate, exact half-up line calculation and no expired conversion. Pricing edits cannot change the stored valid quote. Actual application pricing/quote enforcement and ambiguous-rule admission remain future transaction verification.

- **Evidence:** MVP §6.6 describes saving price at confirmation. DB §6 and SQL-001 hold items already snapshot rate/total. API §6.3 converts the hold but does not explicitly settle a rate edit during those ten minutes.
- **Impact:** Repricing at confirmation can contradict the amount the customer reviewed. REQ-016–017, REQ-023.
- **Proposed resolution:** Honor the committed hold's rate/total until expiry; copy it into the booking transaction. Reprice a newly acquired hold after expiry, with explicit review. Define the effective-rule selection instant, rounding, currency and what happens if the service spans a rate boundary (recommend one start-time rate for the whole MVP reservation).
- **Gate:** Step 07 pricing/hold acceptance tests; Step 09 display contract.

### Q-08 — API host, host-only cookies and admin session separation

- **Evidence:** ARCH §§4.2, 14.4 routes apps at `app`/`admin` and same-host `/api/v1`; API §2.1 proposes `api.sportify.lk`, while §2.4 says host-only cookies where practical. SQL-001 auth_sessions stores user/token/expiry but no active tenant or application audience.
- **Impact:** An API-host cookie does not automatically implement separate dashboard/admin sessions; central public API requests also lose the tenant website Host unless trusted forwarding is specified. REQ-007–008, REQ-036, REQ-052, REQ-058.
- **Proposed resolution:** Serve same-origin `/api/v1` through each approved host, use separate host-only dashboard/admin session cookies (no parent-domain cookie), store audience and validated active membership server-side, and reject tenant-site sessions at admin. Proxy must overwrite forwarding headers and reject unrecognized hosts. Document login CSRF, origin checks, logout/rotation and multi-membership selection. Align OpenAPI servers with the approved topology; a central API-host alternative needs an equally explicit trust model.
- **Gate:** Step 03 session schema amendment; Step 04 auth and Step 12 proxy/browser verification.

### Q-09 — Guest ownership and confirmation access

- **Evidence:** ARCH §8.6 and API §§2.4, 4.5, 5.6–5.7 require high-entropy hold tokens and no reference-only customer retrieval. Hold tokens are stored hashed; API §2.9 also requires response replay. UX WF-05 has a confirmation screen, not a later lookup policy.
- **Impact:** Replaying a hold response can persist raw token material in idempotency storage; refresh/retry can expose PII or duplicate operations without an ownership policy. REQ-020–023, REQ-028.
- **Proposed resolution:** Treat hold token as a short-lived secret, validate tenant/owner on confirm/release, keep it out of URLs/logs and avoid durable browser storage. Decide a secret-safe idempotent hold response design (e.g. protected short-lived response storage or separate checkout ownership); hashing alone cannot reproduce the raw token. Permit confirmation replay only to the proven original checkout. Do not add reference-only lookup or customer account flows. Any durable confirmation access token requires explicit scope and expiry decisions.
- **Gate:** Step 07 ownership/idempotency design, Step 09 refresh and recovery tests.

### Q-10 — Suspension, expiry, grace and entitlements

- **Current scoped status:** D-24 approves the Step 09 lifecycle/snapshot/multiple-invoice-receipt structure only. Commercial prices/codes/quotas, trial/grace lengths and later enforcement matrices remain undecided; prior Step 07/08 decisions are preserved.
- **Evidence:** MVP §9.7 blocks new public bookings and preserves history. SQL-001 has tenant and subscription lifecycles including grace/past due, but no complete action matrix. API §11.1 leaves several policy decisions open.
- **Impact:** Existing holds, manual bookings, owner login, receipts, plan downgrades and reactivation can be treated inconsistently. REQ-040–042.
- **Proposed resolution:** Approve a matrix per tenant/subscription state. Recommend suspension blocks new holds and conversion (including pre-existing holds), preserves authorized historical read/receipt/refund access, and clearly explains renewal steps. Decide manual booking restrictions separately. Define grace duration as configuration, plan downgrade over-limit behavior, precedence of explicit suspension over paid renewal and trial start. Enforce at transaction admission under Q-04, not only in UI.
- **Gate:** Step 07 public admission contract; full Step 11 lifecycle implementation.

### Q-11 — Outbox versus job queue

- **Current scoped status:** D-24 approves atomic outbox-to-consumer-job handoff/fan-out and fenced bounded leases. Numeric retry/lease/backoff/operating configuration and retention remain undecided; production dispatch/delivery is unimplemented.
- **Evidence:** ARCH §13 says outbox or job queue; DB §4.7 and SQL-001 include both. Outbox lacks the queue's explicit lock owner/time fields. No exactly-once external delivery guarantee is specified.
- **Impact:** Dual scheduling or crashing after delivery can duplicate notifications; stale processing records can stall work. REQ-045–046, REQ-059.
- **Proposed resolution:** Domain transactions write outbox events. A dispatcher durably converts events to uniquely keyed jobs and marks dispatch in one Oracle transaction. Workers claim with locking/leases, bounded backoff and stale-lease recovery; persist attempts and terminal failures. Delivery is at least once: use provider idempotency where available and document duplicate risk otherwise. Scheduled cleanup/subscription checks are queue jobs; notification logs record delivery attempts. Choose lease schema and retention before implementation.
- **Gate:** Step 03 schema review, Step 07 outbox foundations and Step 12 crash/recovery tests.

### Q-12 — Broad schema catalog versus MVP

- **Evidence:** DB §§1, 4 labels future areas; MVP §4 and UX §15 exclude them. SQL-001 creates recurring, gateway/webhook, domains/verification, marketplace/review and support tables.
- **Impact:** Full bootstrap coverage can be mistaken for a feature backlog. REQ-063.
- **Proposed resolution:** Retain source bootstrap as supplied, explicitly label dormant objects and implement only required MVP routes/services/UI. Decide at Step 03 whether the staging bootstrap uses the broad catalog or reviewed staged migrations; no automatic activation of future tables. Neither option adds future-feature work to this roadmap.
- **Gate:** Step 03 migration plan and every later scope review.

### Q-13 — Recovery before commercial production

- **Evidence:** PRD §20.6 and ARCH §17 require paid production-grade recovery; MVP §11 also permits another verified solution meeting agreed requirements. DB §14 explicitly says the supplied DDL has not run on the live database. Cloud/free-tier descriptions are unverified provisioning assumptions.
- **Impact:** A successful pilot or logical export is not evidence of commercial disaster recovery. REQ-061–062.
- **Proposed resolution:** Prefer a suitable paid ATP configuration before business-critical commercial service. Agree RPO/RTO, backup frequency/retention, export protection and restore owners; demonstrate recovery into an isolated compatible target. Any alternative needs explicit approval and equivalent measured evidence. Check actual tenancy/region/shape/session/storage/backup capabilities during provisioning.
- **Gate:** Step 12 restore drill and Step 13 commercial gate; foundation work is not blocked.

### Q-14 — Public identifiers missing from DDL

- **Evidence:** API §§2.6, 5.14, 11.1 requires opaque API IDs; SQL-001 lacks them on many addressed tables. OAS additionally returns operatingHourId, auditLogId and subscriptionPaymentId as UUIDs beyond the minimum migration checklist.
- **Impact:** Direct DTO mapping would expose sequential keys or fabricate IDs. REQ-051.
- **Proposed resolution:** Inventory every API-exposed identifier; add stable public IDs and appropriate unique constraints/backfill for locations, resources, memberships/invitations, hours, holidays, blocks, pricing, receipts/refunds, website media/settings and other UUID-bearing API entities. Keep internal identity joins private. Stable sport/plan codes remain public keys. Review each platform/tenant uniqueness scope.
- **Gate:** Step 03 migration plan, then Step 04 and Step 06+ endpoint contracts.

### Q-15 — Registration and email verification sequence

- **Evidence:** UX flow 01 creates tenant/membership after verification; API §§4.1, 5.1 returns tenantPublicId during registration and provisions a baseline before dashboard access. DB §9.2 and API §11.1 leave transaction boundaries to reconcile.
- **Impact:** Interrupted verification can create orphaned identities, duplicate tenants or ambiguous trial start. REQ-005–006, REQ-009.
- **Proposed resolution:** Provision a recoverable pending registration/tenant baseline atomically, prevent normal dashboard access until verification, and activate onboarding after verification. Specify abandoned registration expiry, invitation reuse and subscription/trial start without deleting retained history. Update the UX sequence and API/DB transaction description together.
- **Gate:** Step 04 registration design, with needed schema changes reviewed at Step 03.

### Q-16 — Hold duration configuration

- **Evidence:** User/MVP §3.5 calls it an initial configurable default; UX ONB-06 mentions hold settings. API §11.1 specifies centrally configured ten minutes and says tenant-level customization is not yet modeled.
- **Impact:** Exposing an editable wizard setting promises behavior the schema/API cannot store. REQ-019.
- **Proposed resolution:** Use a centrally configurable ten-minute default initially and show an informational value in onboarding. Obtain confirmation that this satisfies the intended configurability; tenant/resource overrides require explicit configuration schema and API amendments.
- **Gate:** Step 06 wizard and Step 07 hold configuration.

### Q-17 — Staff invitation roles, branch persistence and owner safety

- **Evidence:** UX STAFF-01 lists inviting Owner/Manager/Receptionist; OAS StaffInviteRequest allows Manager/Receptionist only. SQL-001 tenant_invitations has a role but no pending branch-assignment storage. Existing-account invitation acceptance also lacks a clear authenticated identity-linking flow.
- **Impact:** An invite cannot reliably retain its authorized branches, and careless acceptance/role changes could escalate privileges or remove the last owner. REQ-003, REQ-034.
- **Proposed resolution:** Limit invitations to Manager/Receptionist for MVP; provision Owner at registration. Define owner-transfer separately before offering it. Persist requested branch assignments with tenant-aware relations, validate them again at acceptance and require the existing account to authenticate rather than reset its password through an invite. Protect the last owner and audit/revoke affected sessions.
- **Gate:** Step 03 schema decisions, Step 04 identity linking, Step 10 staff workflow.

### Q-18 — Contract consistency: permissions, PATCH and nullability

- **Evidence:** API §4.4 prose uses business.read for many facility reads; OAS uses location.read/resource.read, which SQL-001 does not seed. API §3.3 lists other missing permissions. PATCH /customers uses a schema requiring fullName/mobile despite API §5.13 partial-update semantics. API examples contain null for optional email/notes and branch-level resourceId/closed times, while OAS types generally disallow null. Some PATCH schemas permit empty bodies despite the prose rule.
- **Impact:** Generated types, guards and runtime DTOs would disagree, including receptionist access. REQ-003, REQ-051–052.
- **Proposed resolution:** Review an action-to-permission matrix, seed required tenant codes and mappings, and keep platform policy separate from tenant RBAC. Create true partial DTO schemas with at least one mutable field; explicitly choose null versus omission for clearing fields and closed schedules. Align examples and validators before generation. Do not assume YAML parsing equals OpenAPI 3.1 semantic validation.
- **Gate:** Step 03 permissions, Step 04 guards and Step 06 onward affected DTOs.

### Q-19 — Idempotency ownership, replay and retention

- **Current scoped status:** D-24 approves scoped owner/fingerprint/replay/processing-conflict/expired-key reconciliation behavior. Numeric TTL/lease values and secret replay/retention remain undecided; no end-to-end API idempotency is implemented.
- **Evidence:** API §2.9 scopes keys tenant+operation and expects original status/body. ARCH §9.4 also requires authenticated/guest context. SQL-001 has fingerprint/body/expiry but no explicit actor, in-progress state or lease. Q-09 exposes hold-token persistence tension.
- **Impact:** Two actors reusing a key may see another response, and concurrent/crashed requests may repeat effects or remain stuck. REQ-028.
- **Proposed resolution:** Bind replay to validated actor or checkout ownership, include operation/resource scope and a canonical fingerprint, and authorize before replay. Define atomic claim/result storage, concurrent wait/conflict policy, failed transaction recovery and expiry. Choose TTL and protect any sensitive response material. Idempotency is not authorization.
- **Gate:** Step 07 protocol and Oracle failure tests; reuse for Step 10 financial writes.

### Q-20 — Manual booking/payment order and reporting definitions

- **Evidence:** UX flow 03 and WF-09 let staff set payment status before confirming; API §§5.8, 6.4 creates confirmed/unpaid booking and a separate receipt. Report endpoints need unambiguous date basis and treatment of refunds/cancellations.
- **Impact:** UI-selected `PAID` could have no receipt; booking success could be obscured by a later failed payment call. REQ-024, REQ-030–032, REQ-039.
- **Proposed resolution:** Create booking first, then offer a separate idempotent receipt action. If receipt fails, clearly show the existing confirmed/unpaid booking and retry receipt only. Define booking value by service date and collections by receipt date (proposed), disclose timezone, show refunds separately and exclude voided receipts from collections. Confirm cancellation and zero-value treatment with Q-02.
- **Gate:** Step 08 manual UX, Step 10 ledger/report contracts.

### Q-21 — Missing definitions and supporting artifacts

- **Evidence:** Required PDFs, complete SQL, API, ERDs and UX package are present. Separate authentication specification, provisioning guide, setup specification and Figma high-fidelity/design-system files referenced as next deliverables in ARCH §23/MVP §14 are not present. Runtime grant scripts, later migrations and test evidence are absent. API lacks dedicated public media/pricing/hours/contact expansion fields sufficient for every tenant-home wireframe; no complete customer history payload, subdomain allocation or subscription invoice creation workflow is defined. SQL holidays has no inactive status despite a deactivate route. Customer matching/branch visibility, draft vs live website edits and schedule null uniqueness also need explicit contracts. ERD 03 says monthly_price while SQL uses price_amount.
- **Impact:** Not every UX action can be built from the current contract, and labels can imply missing storage. REQ-012, REQ-023, REQ-033, REQ-035–040, REQ-048, REQ-052.
- **Proposed resolution:** Produce only the relevant missing specification in its owning roadmap step. Agree customer matching/branch lookup policy, tenant-safe history response, public website media/pricing/schedule/contact payload, subdomain allocation, invoice-number scope/issuance, holiday removal semantics and draft publication behavior. Reconcile ERD fields to validated DDL. Verify Oracle uniqueness with nullable resource_id on the target engine rather than assuming SQL behavior. Do not fabricate a Figma file or claim these deliverables exist.
- **Gate:** Auth details Step 04; configuration/public payload design Steps 06/09; customers/reports Step 10; invoices Step 11; infrastructure/recovery Step 12. None of these missing future deliverables prevents Step 02 foundation work.

### Q-22 — Extra seeds and financial method enums

- **Evidence:** MVP §3.3 specifies eight launch sports, while SQL-001 seeds a ninth `OTHER`. API/SQL receipt enums include `OTHER`, while the confirmed MVP lists cash/bank/card-at-venue. Schema plan prices are intentionally unseeded despite illustrative PRD prices.
- **Impact:** An extra enum/seed or sample price could accidentally become an approved product option.
- **Proposed resolution:** Keep eight named sports as the launch promise; confirm whether `OTHER` is available or dormant. Expose only the three approved receipt methods unless `OTHER` is explicitly accepted. Never treat sample rates/plan prices as commercial configuration.
- **Gate:** Step 03 seed plan, Step 06 catalog, Steps 10/11 payment/plan UI.

### Q-23 — Security and operational configuration not yet defined

- **Current scoped status:** D-24 explicitly leaves commercial values/codes/quotas, trial/grace, collection/retention, numeric operating configuration and secret replay behavior/retention undecided. No formerly proposed numeric retry default is approved.
- **Evidence:** API §§2.4, 2.9, 9 and 14 leaves password threshold, idempotency TTL and rate limits to decisions; ARCH §§12, 17 and PRD §22.4 require upload/security/recovery/retention policy without all numeric settings. Trial, session/token lifetime, email provider and concrete entitlement feature codes are not fully approved.
- **Impact:** Invented defaults can change access, data retention or user-facing promises. REQ-007–008, REQ-038, REQ-040, REQ-061, REQ-064.
- **Proposed resolution:** Maintain validated environment configuration with explicit owners and documented values as each step needs them. Confirm password/session/token policy at Step 04, uploads at Step 06, quotas and TTL at Step 07, plans/trials at Step 11 and recovery/retention at Step 12. Keep secrets outside source control. Verify current vendor capabilities only when selecting/provisioning; this audit does not validate external prices, limits or laws.
- **Gate:** The relevant implementation step; no fabricated values in Step 01.

## Review priority

For Step 02, review the established baseline and roadmap; there is no missing source input blocking foundation work. Before Step 03, prioritize Q-01, Q-03, Q-08, Q-11, Q-14, Q-15, Q-17 and Q-18 because they affect persistent structures or identity. Before the booking engine, resolve Q-04–Q-10, Q-16 and Q-19. Financial/product details must be settled before their owning steps. Future execution evidence remains mandatory even after a decision is approved.

## Step 05 design review

The explicit Step 05 prompt supersedes historical step numbers in earlier Q-ID gates: this step designs only; actual Oracle execution and later feature activation require separate authorization. The [database package](../database/README.md) is the concrete review proposal. None of the recommendations below is silently approved; D-13 records only explicit user architecture.

| Question | Source conflict/gap and impact | Proposed resolution / concrete design | Gate |
| --- | --- | --- | --- |
| Q-01 / Q-03 | ARCH 7.5 used zoned timestamps; schema PDF lists account creation before ATP; broad bootstrap has duplicate PLATFORM_ADMINS PK/UK and redundant HOLIDAYS index | D-13 fixes UTC plain timestamp direction; provision ATP before accounts. Target 19c-compatible design, verify actual release. Omit duplicate key/index in new MVP baseline; retain source uploads. [Migration strategy](../database/migration-strategy.md) | Representation explicit; target/compiler/execution verification still mandatory |
| Q-12 | Catalog creates 61 tables, including excluded features | Proposed MVP-only baseline includes 52 source tables, excludes nine; add exactly two justified association/snapshot tables. [Disposition](../database/mvp-table-scope.md) | Structural approval before executable baseline |
| Q-04 | Source create locks resource first while conversion locks hold first; no exclusion mechanism for maintenance | Shared tenant admission mutex, then fixed sorted subscription/location/resource/hold/booking/payment order. Maintenance rejects overlapping active holds/bookings, never becomes a third slot owner. [Transactions](../database/booking-invariants.md) | Lock protocol acceptance and real races before booking implementation; throughput unmeasured |
| Q-05 / Q-06 | No immutable buffer occupancy snapshots; open-hours CHECK can accept missing times as UNKNOWN; API permits one weekday interval | Explicit non-null conditional checks, quarter-hour buffer snapshots and occupied instants; proposed SEGMENT_NO for overnight segments. Oracle partially-null unique keys already enforce equal remaining key components, so no null-uniqueness workaround is assumed. [Constraints](../database/relationships-and-constraints.md) | Accept buffer/overnight policy and deliberate API schema change before schedule migration/routes |
| Q-07 | Confirmation pricing versus already-quoted hold | Protect committed hold quote; snapshot price-rule ID, rate, currency, buffers/policy; start-time hourly rule and half-up line rounding. [Booking](../database/booking-invariants.md) | Policy acceptance before pricing/hold workflows |
| Q-08 / Q-14 | Sessions lack audience/active membership; API-addressable tables lack public UUIDs | Session audience + all-or-none membership/user FK; explicit public IDs listed in dictionary, associations keep composite PKs. [Dictionary](../database/data-dictionary.md) | Shape acceptance before migration/auth; cookie/proxy trust remains separate |
| Q-09 / Q-11 | Hash-only tokens cannot be reconstructed for async email/replay; notification tenant is required even for pre-tenant account mail; nullable scope can bypass log FK | Proposed external-key deterministic purpose-separated HMAC token derivation with record UUID/key version and stored digest only. Scoped platform/tenant notification/log records with non-null normalized scope FK; global/email-only templates. Outbox enqueue is atomic; jobs use fenced leases. [Operations](../database/operational-data.md) | Security/operational schema review before implementation; key access/rotation must be tested |
| Q-17 | Invitation branch list exists in API but no pending assignment storage | Add INVITATION_LOCATIONS composite PK and tenant-safe invitation/location FKs; recheck every role/branch on acceptance and create STAFF_ASSIGNMENTS atomically. No owner invite expansion. | Structural approval before staff schema/auth linking |
| Q-10 | Source term rows do not preserve assigned plan limits; suspended current term omitted from unique-current index | Add immutable subscription term/feature snapshots, proposed SCHEDULED future-renewal state, include SUSPENDED among current rows, tenant-gated overlap/date checks. [Finance](../database/financial-rules.md) | Structural/lifecycle acceptance before subscription migrations; no automatic billing |
| Q-02 / Q-20 / Q-22 | Three active payment labels versus five source states; OTHER method/sport extra; refund versus collection/outstanding ambiguity | Propose full venue settlement/refund only, zero-value PAID/no receipt, no overpayment/recollection after refund/cancellation; document all five derived states and precedence. Restrict venue methods to three; seed eight named sports. Separate service-date value, receipt-date collection and refund-date net reporting. [Finance](../database/financial-rules.md) | Product decision before finance workflow; partial labels remain dormant, not approved |
| Q-19 | Retry key lacks proven owner/lease; original-envelope replay conflicts with fresh Step 04 request IDs | Add owner scope/type, execution state/fencing, safe payload/status cache; re-authorize replay and reconstruct current request envelope. No raw bearer credential persisted. | Security/shape acceptance before idempotency implementation; numeric TTL remains Q-23 |
| Q-21 | Holiday deactivation has no status; booking preference/policy snapshots absent; invoice number URL omits tenant while key is tenant-qualified | Add holiday status and relational booking preference/policy snapshots. Require tenant-qualified invoice resolution or separately approve global invoice numbering. Proposed no automatic customer merges/account links; staff may select an authorized existing customer. Published website edits stay direct as MVP states; no draft-version subsystem added. | Schema review before affected migrations; approve customer matching and invoice route before endpoints |
| Q-23 / Q-13 | Numeric retention, retry timing, trial/grace/access and operational recovery policy not supplied | Record explicit owners/gates; no purge until retention accepted, bounded source retry count 5 proposed, durations/TTL remain configuration to approve. No guessed legal compliance, commercial plan prices or recovery result. | Retention/security before affected jobs; recovery before destructive/commercial work |

Execution blockers are structural proposal acceptance, exact target capabilities/privileges and reviewed executable migrations. Feature-specific gates can follow in their owning step if no incompatible schema assumption is committed: trial/grace durations, permission mapping, customer matching, invoice addressing, retention, abuse thresholds and provider policy. A conditional design can be reviewed now; it is not unconditional permission to deploy or run the broad bootstrap.

## D-14 ? Step 06 implementation boundary (20 November 2026)

The explicit Step 06 prompt authorizes account scripts and runtime connectivity only, with distinct SPORTIFY_API and SPORTIFY_WORKER accounts. Retain the Step 05 SPORTIFY_SCHEMA_OWNER name; illustrative SPORTIFY_APP is superseded. Owner uses narrowly required CREATE SESSION/TABLE/SEQUENCE plus finite approved DATA quota, runtimes CREATE SESSION only until reviewed business-object migrations. No runtime/admin identity sharing or generic role bundle is approved.

Use a server-only Thin driver package, per-process bounded pools (API max 8, worker max 2), reset UTC at every checkout, exact NUMBER strings and explicit timestamp projections, explicit transactions without write retries, and Oracle-required readiness. Walletless TLS follows the source preference **as an implementation assumption only**. A real target and actual TLS-versus-mTLS mode were not provided; mode confirmation, secure credentials, provisioning and live verification remain blocked gates. This does not approve a cloud/network change or claim an actual instance permits TLS. Prior unresolved product/schema policy questions are unchanged; no business tables or Step 07 work is authorized.

## D-15 - Selected mTLS mode for changing developer IPs

The user explicitly selected Secure access from everywhere with required mTLS on the intended Mumbai Always Free Transaction Processing development instance, then reported completing creation. This supersedes D-14's conditional walletless-TLS implementation assumption. Keep the pinned Thin driver, require protected instance PEM wallet material and its separate decryption password, retain strict certificate/server-identity checks and finite pool/timeouts, and implement only this selected mode. This decision does not authorize broad runtime privileges or business tables. The agent has not provisioned accounts or connected to Oracle; actual resource identity/status, secure wallet/password availability and live evidence remain gates. Future production ingress/network policy remains separate deployment work.

## D-16 - Step 07 scoped execution infrastructure and unresolved structures

The explicit Step 07 prompt authorizes a staged authentication/tenancy/facility subset, reference seeds, migration execution and verification, excluding the wider booking/payment/subscription/website/outbox catalog. This changes the earlier all-MVP baseline recommendation to contiguous small phases in the same ledger, with 000001 history, 000002 reference catalogs and 000003 launch sports as the independent initial artifacts. No source upload or applied migration was changed; no Oracle execution is established.

Use an operator-only Node/TypeScript package and explicit statement manifest with exact canonical-metadata/UTF-8-LF SQL checksums. One verified owner session holds DBMS_LOCK release_on_commit FALSE across DDL commits; no fallback or runtime lock rights. Actual ATP capability remains unverified and no grant is automatically applied. Runtime object grants stay empty because implemented HTTP/worker behavior does not use the new objects.

**No new product/security proposal is approved by this record.** The user was asked explicitly to resolve (1) session audience/membership, added UUID/token key-version and invitation-location structures Q-08/Q-09/Q-14/Q-17, (2) quarter-hour buffers/schedule segments/closed-null and holiday deactivation Q-05/Q-06/Q-21, and (3) source-only versus reconciled tenant permission codes Q-18. Answers have not been received. At this initial foundation checkpoint the manifest remained review-gated and dependent schema/seeds/integrity tests were not implemented; D-17 below records the subsequent reviewable draft without claiming approval. Q-15 registration sequence, session/token lifetimes and later authorization behavior also remain owning-step decisions; no guessed numeric policy is added here.

## D-17 - Step 07 resumption prepares a reviewable SQL/test release, not policy approval

The new explicit Step 07 prompt authorizes completing independent migration implementation and preparing concrete artifacts for the still-open structural decisions. Prepare the documented 26-table subset in the existing ledger, with the combined 20-code permission catalog as a candidate only. Keep the global review gate closed until security/schedule/catalog choices are actually answered and recorded. This does not close Q-05/Q-06/Q-08/Q-09/Q-14/Q-17/Q-18/Q-21 or approve later token algorithms/lifetimes/application behavior.

The prompt explicitly requires role-name uniqueness within its tenant scope, so the unapplied draft adds UQ_ROLES_TENANT_NAME(TENANT_ID,ROLE_NAME), with the matching register/index/dictionary entry. Exact Oracle string comparison is enforced; broader name canonicalization remains at the future API boundary. No original applied migration/source upload was edited.

Prepare owner-only DBMS_LOCK EXECUTE and dedicated disposable test-owner procedures with strict target/ADMIN/precondition checks; do not execute grants, reset passwords or substitute broad privileges automatically. Actual support/authorization and credentials are required for Oracle execution. A protected local owner configuration may be prepared outside source with an empty owner password; this does not approve a migration release or authorize loading owner credentials into API/worker processes.

## D-18 - Explicit user approval of scoped Step 07 structures and 20-code catalog

The user explicitly approved the Step 07 proposals in this session: separate ADMIN/DASHBOARD session audiences, tenant-safe membership relationships, public UUIDs, hash-only token storage and encoded password hashes, location-scoped staff invitations; opening times, booking starts/durations and buffers in 15-minute increments; overnight schedules split across days; holiday full closure/special hours/deactivation; owner-configurable resource duration limits and buffers within that grid; and all 20 tenant permission codes with role-based assignment, never automatic all-permission staff assignment.

This accepts only the Step 07 structural subparts of Q-05/Q-06/Q-08/Q-09/Q-14/Q-17/Q-18/Q-21. It supersedes the older source's 14-code seed, single weekday interval and holiday shape without deactivation. SQL already contains the approved structures: fixed SLOT_INTERVAL_MINUTES=15, configurable MINIMUM/MAXIMUM_DURATION_MINUTES and before/after buffers, conditional non-null times and SEGMENT_NO, HOLIDAY_STATUS, session audience/composite membership FK, UUID/digest columns and INVITATION_LOCATIONS. Default 60/180-minute duration bounds and zero buffers remain editable resource defaults, not fixed booking lengths. No new SQL policy was guessed and no already-applied SQL was edited.

The manifest release status is now ready with an empty design blockedBy list. This means approved for designated development execution, not Oracle-tested. The 11 ordered entries/SQL bytes retain their checksums; global gate status is outside entry checksums. Schema-owner/test-owner target, credential, lock, catalog and live integration gates remain mandatory. The user explicitly authorized continuing Step 07 connectivity, locking, test-owner provisioning, migrations and Oracle verification, and explicitly prohibits Step 08 until live verification succeeds.

Remaining application decisions are not silently approved: password/session lifetimes, cryptographic issuance/reconstruction algorithms/key rotation, cookies/CSRF/proxy topology, role-to-action mappings, overlap resolution and booking transactions. Registration, pricing, retention, finance and other Q-ID subparts keep their original owning-step gates. Permission seed codes assign no privileges or tenant roles by themselves.

## D-19 - Oracle execution evidence and scoped verifier correction (23 November 2026)

D-18 policy is unchanged. Actual target metadata uses internal LOB storage for RESOURCES.DESCRIPTION VARCHAR2(2000 CHAR), DATA_LENGTH=8000 under AL32UTF8; the first test run recorded FAILED 000008 after successful DDL. Correct only the catalog comparator to recognize internal storage for an exactly verified extended VARCHAR2 column, with positive/negative regression coverage; keep unexpected objects/storage rejected. Original release SQL/metadata/checksums remain immutable.

Explicit same-lock test-only reconciliation verified exact first-run immutable history/full catalog before its own checksummed 000012 RUNNING/APPLIED lifecycle and link from the retained FAILED original. No automatic relabel, clearing, schema recreation or application repair entry. The resumed full suite passed; controlled failure 000013 and explicit 000015 repair also passed and remain retained. The application owner independently applied all original 11 phases cleanly, repeated no-op and passed exact catalog checks. [Executed evidence](../database/step07-verification.md) includes integrity, seeds, locks, runtime denials, cleanup and local results.

Step 07 engineering/Oracle gate passed and is awaiting user verification. Do not start Step 08 automatically, grant speculative runtime object access or mark authentication/authorization/booking implemented. Future deployments and broader Q-ID decisions retain their own gates.

## D-20 - Step 08 scoped database draft and explicit unresolved policy gates

The new prompt authorizes facilities/booking/venue-finance schema migrations and real tests only. Existing seven facility/schedule/price structures are reused. Prepare only ten missing tables in the same application sequence 000012-000017, excluding deferred PAYMENT_TRANSACTIONS and unscheduled infrastructure. Keep original 11 applied entries/SQL immutable; no destructive replacement or invented backfill.

Explicit Step 08 requirements align with the existing conditional UX_BOOKINGS_SOURCE_HOLD index (both expressions null for manual bookings), tenant/resource/item slot owner keys, positive exact money/currency chain and restrictive history. Refund booking identity is normalized through PAYMENTS; no independently mutable REFUNDS.BOOKING_ID is invented. Existing pricing supports one resource/effective rate; introducing dynamic priority rules would exceed MVP.

New questions are precise subparts of Q-02/Q-04/Q-05/Q-07/Q-09/Q-16/Q-20/Q-23: committed quote/snapshot handling, full settlement/refund/zero-value and balance projection policy, and conservative tenant/location/resource/hold/booking/payment lock order. They remain unanswered. Do not infer acceptance from this prompt's request to confirm approved definitions. D-18 grid/UUID/session/invitation decisions remain approved, while new dependent SQL/test execution stays review-gated. Later cryptographic algorithm/TTL, reporting, subscription, retention duration and idempotency-service decisions remain owning-step work; no purge, gateway or automatic refund is added.

Preserve used SPORTIFY_TEST_OWNER and its retained Step 07 repair versions. Prepare exact allowlisted SPORTIFY_STEP08_TEST_OWNER and separate protected credentials for fresh Step 08 tests, without extending runtime identities or granting runtime DDL. No provisioning/migration was executed. [Current evidence/prerequisites](../database/step08-verification.md). This decision records scope/procedure, not approval of the open policies or successful Oracle verification.

## D-21 - Explicit Step 08 policy approval and reconciliation, 23 November 2026

The user explicitly approves all three Step 08 policy groups and their recommendations. Do not request these approvals again. This supersedes D-20's unanswered-policy status only; D-18 and unrelated future Q-ID subparts remain intact.

1. Booking/hold: ACTIVE -> CONVERTED/EXPIRED/RELEASED through the corresponding controlled atomic transaction; UTC expiry; one conversion; expired rows retain protection until safe release. Guest holds need no CUSTOMER and use hashed ownership tokens. Booking states are PENDING_PAYMENT, CONFIRMED, COMPLETED, CANCELLED and NO_SHOW; the first two are active, independently of payment status. Preserve committed valid-hold quotes against price edits, copy original rate/currency/duration/breakdown/buffer/policy snapshots without repricing at conversion, retain historical financial snapshots and reject expired conversion. Recommended one start-time rate and exact half-up line calculation are accepted; no dynamic pricing is enabled.
2. Venue finance: full payments only, no overpayments and at most one effective successful posted full receipt per booking; retain voided correction history. Full authorized manual refunds only, linked to an eligible successful receipt, in its currency and not exceeding its eligible original amount. No automatic refund or invented cancellation eligibility/penalty. CASH/BANK_TRANSFER/CARD_AT_VENUE remain the recording methods. Zero totals are PAID/no receipt. Retain UNPAID/PARTIALLY_PAID/PAID/PARTIALLY_REFUNDED/REFUNDED vocabulary; normal MVP operations generate only UNPAID/PAID/REFUNDED. Calculate from effective receipts and processed refunds, excluding ineffective states, with refund precedence and transactional summary/reconciliation. Cancellation alone does not alter the summary; partial/recollection workflows remain deferred.
3. Concurrency/maintenance: Tenant -> Location -> Resource -> Hold -> Booking -> Payment, relevant rows only, deterministic ascending numeric resource IDs, locks held until commit/rollback and current scope/state rechecked after locking. All future reservation/hold/conversion/cancellation/maintenance/payment/refund writers must coordinate through the same relevant order. Reject maintenance overlapping occupied UTC [start,end) intervals including buffers for PENDING_PAYMENT/CONFIRMED bookings, active holds and expired holds whose slot rows remain. Never silently cancel or refund. This is an approved protocol requirement, not implemented production services or a deadlock/throughput proof.

Read-only target/history inspection confirms only 000001-000011 APPLIED and no SPORTIFY_STEP08_TEST_OWNER. Thus 000012-000017 remain unapplied and can be corrected before first execution. Add PENDING_PAYMENT, CK_BOOKINGS_ZERO_PAYMENT, UX_PAYMENTS_POSTED_BOOKING and UX_REFUNDS_PROCESSED_PAYMENT; the conditional indexes exclude ineffective history in both expressions. Preserve all original applied bytes/history; no account/grant/DDL/DML is executed here. Manifest ready/empty blockedBy records completed policy approval, not Oracle success.

Full amounts, receipt/refund eligibility and cross-row caps, legal state transitions, immutable snapshot updates, complete slot coverage and maintenance coordination remain future authorized transaction logic. Row checks/indexes and test-only harnesses do not implement these services. Reporting, subscription, TTL/cryptographic issuance, idempotency and other unscoped future decisions are not implicitly approved. [Current verification gate and operator instructions](../database/step08-verification.md).

## D-22 - Step 08 Oracle execution, verifier correction and retained recovery

23 November 2026. The explicitly designated development target and separate test owner passed identity/least-privilege/quota/empty-state checks. Initial 000017 DDL completed but catalog comparison rejected Oracle's equivalent simple CASE index representation. A narrowly scoped comparator correction preserves literal/branch semantics and has positive/drift regression tests. No migration SQL was changed. Exact-state isolated recovery verifies the full catalog and empty business tables before adding test-only APPLIED 000018 and atomically linking retained FAILED 000017. The old Step 07 test history is unchanged.

Real fixtures also corrected undocumented FK report-order assumptions, invalid :resource bind naming and zero-wait marker-probe contention. No constraint was disabled/relaxed and no schema/history reset occurred. The final complete isolated suite passed 40 integrity cases, A-E races, cleanup and runtime denials. Only then did application 000012-000017 apply cleanly, repeat no-op and pass catalog/status verification. Application history has no repair/failure/pending; test recovery stays separate. Full local checks passed 201 tests/builds and coverage gates. D-21 policies are unchanged; no new policy approval or production booking/payment implementation is inferred. [Executed evidence](../database/step08-verification.md). Step 08 awaiting user verification; stop before Step 09.

## D-23 - Step 09 scoped draft and explicit unresolved policies

23 November 2026. The user's Step 09 database-only request supersedes the historical Step 08 stop and authorizes scoped local SQL/tests/runbooks. Baseline local checks and existing 17-phase Oracle catalog/status passed. Original 17 entry metadata/168 SQL-seed byte hashes remain immutable.

The disposition matrix governs: add subscription catalog/terms plus feature snapshots, invoices/manual receipts, website theme/settings/media, audit/outbox/jobs/idempotency; omit DOMAINS/custom domains, notifications and unassigned settings/onboarding structures. No new commercial/feature/theme/permission seed or runtime object grant is justified by current implemented duties. Unapplied catalog price/currency/interval/trial defaults are removed consistently so explicit commercial inputs are required; source column presence/types are preserved. Exact separate SPORTIFY_STEP09_TEST_OWNER preserves old test histories; it is prepared locally, not provisioned.

Three explicit policy questions remain unanswered: STEP09_SUBSCRIPTIONS (Q-10/Q-21 term snapshots/lifecycle and multiple invoice receipts), STEP09_WEBSITE_AUDIT (host reservation/no reuse plus Q-11 actor/privacy model), STEP09_OPERATIONS (Q-19 handoff/fenced retries and Q-23 scoped fingerprint/replay/expiry). The [focused proposal and implementation impacts](../database/step09-verification.md) and linked guides contain the exact recommendations. Numeric commercial/retention/TTL/lease/backoff periods, guest-secret replay and actual catalog codes remain future explicit inputs; no value is silently invented as approved. Manifest status review and all three blockedBy entries refuse execution. D-18/D-21 approvals remain scoped and are not re-requested; no unrelated Q-ID is marked resolved. This is a scope/procedure record, **not policy approval**.

Actual server-version/strict-JSON read-only probes are recorded separately from the unreadable COMPATIBLE parameter. New owner preparation, Oracle 000018-000026, integrity/concurrency and grant verification are pending. Step 09 awaiting user verification; no Step 10/application service/commit/push/deploy.

## D-24 - Explicit Step 09 approvals and excluded configuration

23 November 2026. The user explicitly approves all three Step 09 recommendations. Do not request these approvals again. This supersedes D-23's unanswered policy status only; D-18, D-21, D-22, all Step 07/08 records/checksums and unrelated decisions remain intact.

1. STEP09_SUBSCRIPTIONS: approve the lifecycle, historical plan/feature snapshots and multiple manual invoice-payment receipts up to outstanding. Venue full-only payment/refund policy is unchanged. Cross-row overlap/allocation/authorization and snapshot immutability still require later locked services; DDL does not implement them.
2. STEP09_WEBSITE_AUDIT: approve canonical slug reservation across retained states, prohibit unapproved reuse, and adopt the privacy-minimal scoped actor/audit model. No hostname reassignment workflow, IP/user-agent collection or retention period is authorized.
3. STEP09_OPERATIONS: approve outbox-to-consumer-job atomic handoff/fan-out dedupe, fenced bounded leases and scoped idempotency owner/fingerprint/replay/expired-key reconciliation behavior. No production processor, timing policy or secret replay implementation is authorized.

Explicitly undecided: commercial prices; plan/feature codes; commercial feature quotas/entitlements; trial/grace durations; audit/data-retention periods; numeric lease/retry/operational timing; IP/user-agent collection; secret replay behavior and retention. Do not invent or seed those values. Empty catalog tables and storage fields are not configuration approval. Test-only synthetic inputs/time bounds are not product policy. Prior catalog price/currency/interval/trial default removal is preserved. Remove unapplied OUTBOX_EVENTS/JOB_QUEUE MAX_ATTEMPTS=5 and immediate scheduling defaults; require explicit inputs. Entitlement IS_ENABLED also requires explicit input, avoiding implicit commercial enablement. Existing initial counters/state/version and creation timestamps remain storage state, not new operating configuration.

The three STEP09 policy blockers are cleared. Manifest remains review under STEP09_ORACLE_COMPATIBILITY and STEP09_TEST_OWNER_PROVISIONING until actual compatibility and exact test-owner postconditions are recorded. Those are evidence holds, not renewed policy approval requests. The isolated migration suite can run only after those holds clear; application-owner migrations additionally require complete isolated-suite success. Never place the isolated-pass requirement in a way that prevents the isolated suite from establishing it. No Oracle connection/provisioning/migration/fixture was executed during this reconciliation. [Updated report and exact staged operator sequence](../database/step09-verification.md). Step 09 awaiting user verification; no Step 10, deployment, commit or push.


## D-25 - Operator-confirmed Step 09 Oracle compatibility

23 November 2026. The user supplied actual SQLcl results on the already designated development database: SYS_CONTEXT target fce953xa, SESSION_USER ADMIN, V$PARAMETER compatible 23.5.0 (session banner 20:49:46). Record this as operator evidence, not an agent-executed connection or inference from the server version. It clears STEP09_ORACLE_COMPATIBILITY only. D-24 approvals and explicit excluded configuration, D-18/D-21/D-22 and all prior history/checksums remain unchanged. The manifest stays review for STEP09_TEST_OWNER_PROVISIONING. Fresh test-owner postconditions and complete isolated-suite success remain prerequisites to application migrations. No provisioning/DDL/DML/test execution, policy invention, Step 10, deployment, commit or push. [Current report and next operator action](../database/step09-verification.md).


## D-26 - Step 09 isolated CASE catalog correction and retained recovery

23 November 2026. Operator initial test-owner postconditions and private local prerequisites passed; both D-25 compatibility and account holds are cleared. Original application 17 APPLIED/checksums/catalog and pre-release table counts were independently captured without application DDL/DML. The isolated first invocation reached 000019, executed all ten original SQL files, then retained FAILED 000019 because Oracle represents CASE WHEN SUBSCRIPTION_STATUS IN (...) THEN TENANT_ID END as equivalent simple CASE arms. Actual read-only metadata found that one index-spelling mismatch; no schema constraint was relaxed.

The comparator is extended only for simple CASE arms whose string-literal tests all return the same identifier, with no ELSE/expression/changed selector. Literal contents/order are preserved. Captured metadata regression and semantic-drift cases passed, and the corrected verifier passed the full original 19-phase Oracle catalog. The exact disposable recovery accepts only the observed 18 APPLIED + FAILED 000019 state, its checksummed linked prefix, or the completely installed linked release, with full catalog and no fixture/business rows. It refuses application/old-test owners and unknown history before repair writes; 18 focused unit tests passed.

The reviewed recovery will record deterministic test-only 000027 and link original FAILED 000019 atomically after catalog verification, then resume original 000020-000026. It does not rewrite original SQL/checksums, mark the original failure APPLIED, clear history, drop objects, recreate accounts or change the application manifest. No additional business/configuration policy is approved. The complete isolated suite and separate clean application apply/repeat/catalog/data-preservation checks are still required. No Step 10, commit, push or deployment.

## D-27 - Step 09 Oracle execution gate passed

23 November 2026. Operator compatibility 23.5.0 and exact test-owner postconditions passed; private local prerequisites validated. The complete isolated suite ultimately passed: original apply/repeat/catalog/seeds/checksum refusal, 53 specific integrity cases, positive scopes/history, outbox atomicity/fan-out, job claim/reclaim/fencing, tenant/platform idempotency races/atomic completion, fixture cleanup and both runtime checks. D-26's actual FAILED 000019 remains linked to APPLIED test-only 000027; no original SQL/checksum was edited and no ledger/schema/account reset occurred.

One intermediate complete invocation failed during worker privilege verification after passing integrity/transactions/API checks. Its cause remains unconfirmed; worker-only verification passed unchanged, safe stage logging was added, and the subsequent COMPLETE invocation passed. No grant/password/timeout change or partial-pass substitution is claimed.

Only after that complete isolated gate did original application 000018-000026 apply cleanly. Repeat applied:[], standard verify/status and independent catalog/old history/table-count preservation checks passed: 26 APPLIED/no repairs/pending, 49 tables/569 columns/463 constraints/101 explicit indexes/zero invalid objects. Eight sports/20 permissions and all previous counts remain unchanged; new unapproved catalogs/business tables are empty. Both runtimes also passed positive actual identity/UTC probes and 17 actual application read/audit-mutation denials each. No new runtime grants, commercial seeds or business services. D-18/D-21/D-24 approvals/exclusions and all older test histories remain intact. [Exact evidence and limits](../database/step09-verification.md). Step 09 awaiting user verification; stop before Step 10. No commit, push or deployment.

## D-28 Step 10 verification target and evidence boundary

Final engineering review, 27 November 2026. The [review report](../database/step10-final-engineering-review.md#vpd-and-application-context) records the ARCH §8.2 VPD/application-context evaluation. D-02 repository scoping and authorization remain the required MVP controls. VPD is deferred as an optional additional defense, with target and pool isolation evidence required before enabling it. No grants or policy definitions changed. The onboarding resume and asynchronous email storage contracts remain owning-phase decisions. Final approval remains pending.

24 November 2026. Use the existing development application owner for read-only inspection and separate fresh CLEAN and UPGRADE owners for the two replay paths. Only test-owned, narrowly granted fixtures may exercise persistent runtime DML. The foundation gate requires the complete live suite and recorded evidence. The existing business decisions continue to govern the schema artifacts. [Evidence matrix](../database/verification-report.md) ? [Operator setup](../database/step10-operator-setup.md)
