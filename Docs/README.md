# SPORTIFY documentation

## Current verification

Step 15 establishes the [web design tokens](design/design-tokens.md), [typography](design/typography.md), [components](design/component-guidelines.md), [accessibility](design/accessibility.md) and [English presentation](design/presentation.md). See the [verification record](design/step15-verification.md) and [preview instructions](development/testing.md#step-15-web-foundation).

Step 14 introduces the [authorization matrix](security/authorization-matrix.md), [roles and permissions](security/roles-and-permissions.md), [branch access](security/branch-access.md) and [subscription guards](security/subscription-guards.md). [Verification](security/authorization-tests.md)

**Step 13 tenant resolution passed and is owner-approved for application-level and development Oracle scope.** Mandatory pre-production ingress and authentication activation gates remain open. See [request surfaces](security/tenant-resolution.md), [host and proxy trust](security/host-and-proxy-trust.md), [tenant-scoped repositories](security/tenant-scoped-repositories.md) and [final verification](security/step13-verification.md).

**Step 12 account authentication is owner-approved and development integration passed.** The application owner has 28 verified migrations and the exact reviewed runtime grants. Public account routes remain disabled. See the [account API](auth/login-and-logout.md), [sessions](auth/server-side-sessions.md), [password reset](auth/password-reset.md), [browser boundary](auth/browser-security.md), [isolated verification](auth/step12-verification.md) and [development verification](auth/step12-development-integration.md#application-verification-results).

**Step 10 Oracle foundation passed and received final owner approval on 27 November 2026.** The clean install and verified continuation covered the entire live suite. [Step 10 verification report](database/verification-report.md) · [Operator setup and retained state](database/step10-operator-setup.md)

The [Final Engineering Verification Report](database/step10-final-engineering-review.md) provides the [61-table reconciliation](database/step10-schema-reconciliation.md), architecture evaluation, outstanding pilot and production gates, and the conditional approval recommendation.

**Step 11 engineering is owner-approved and development integration passed.** The application owner has 27 applied migrations and the exact reviewed runtime grants. Public registration remains disabled. See the [engineering review](auth/step11-final-engineering-review.md), [development verification](auth/step11-development-integration.md#integration-checkpoint), [registration](auth/registration.md), [verification email and operations](auth/email-verification.md), [initial owner membership](auth/initial-owner-membership.md) and [original decision review](auth/step11-decision-review.md).

Previous scope: **Step 09 executed and verified on Oracle; awaiting user verification.** Application 26 APPLIED/no pending migrations and exact 49-table catalog passed after complete isolated verification. Original Step 07/08 history/data counts are preserved; retained test-only CASE recovery remains separate. No new commercial seeds/runtime grants/product services. [Exact Step 09 gates and operator commands](database/step09-verification.md), [subscription history](database/subscription-history.md), [website ownership](database/website-ownership.md), [audit/operations/idempotency](database/step09-operations.md), [scoped ERD](database/erd-step09.md). The Step 08/07 paragraphs below record earlier completed database scopes.

Previous scope: **Step 08 executed and verified on Oracle; awaiting user verification.** Application history has 17 APPLIED/no pending migrations; actual catalog has 36 tables/394 columns/320 named constraints/67 explicit indexes. The full isolated suite passed 40 integrity cases and A-E concurrency, cleanup and runtime denials after documented verifier/harness corrections. No application booking/payment service or Step 09. [Dated evidence and retained recovery](database/step08-verification.md).

Previous completed scope: **Step 07 executed and verified on Oracle; awaiting user verification.** The approved original 11-phase release is installed and catalog-verified; clean application apply/repeat, exact metadata/seeds, 33 disposable integrity cases, DDL-commit/concurrent locking, retained failure/repair and runtime denial checks passed. Full local checks passed 188 tests and builds. [Dated execution/recovery evidence and limits](database/step07-verification.md), [SQL inventory](database/implemented-schema.md) and [progress](planning/progress.md) distinguish original application history from retained test-only repair fixtures. No application authentication, booking or Step 08 work has started.

The workspace already uses `Docs/`. Keep that spelling in paths and links, including on case-sensitive Linux systems; it is the existing equivalent of the requested `docs/` directory. Original uploads remain in place. There is no `docs/source/` directory.

## Working baseline

| Document                                                           | Purpose                                                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| [MVP scope](planning/mvp-scope.md)                                 | First-release capabilities, actors, workflows and boundaries               |
| [Requirements traceability](planning/requirements-traceability.md) | Stable requirements, source sections, ownership and verification           |
| [Decision register](planning/decision-register.md)                 | Established direction, conflicts and unapproved recommendations            |
| [Development roadmap](planning/development-roadmap.md)             | Dependency-ordered steps and completion gates                              |
| [Definition of done](quality/definition-of-done.md)                | Evidence required to call work complete                                    |
| [Product quality bar](design/product-quality-bar.md)               | Concrete visual, responsive, accessibility and content standards           |
| [Progress and audit evidence](planning/progress.md)                | Repository inventory, checks, review checklist and next-step prerequisites |
| [Project working instructions](../CLAUDE.md)                       | Rules for subsequent implementation steps                                  |
| [Toolchain](architecture/toolchain.md)                             | Pinned versions, compatibility, module boundaries and ARM64 evidence       |
| [Local setup](development/local-setup.md)                          | Install, develop, build and stop the scaffold                              |

API guides: [conventions](api/conventions.md), [safe errors](api/errors.md), and [health/readiness](api/health-and-readiness.md).

## Source register

D-40 makes all SPORTIFY interface and system-authored content English-only. The [product and architecture amendment](planning/product-and-architecture-amendment.md) governs language requirements in the preserved PDF editions and the active implementation.

Step 03 guides: [environment configuration](development/environment-configuration.md), [testing and commands](development/testing.md), and [CI checks](quality/ci-checks.md).

The short source codes below are used with exact section numbers in the planning documents. They name supplied documents, not external verification of their claims.

| Code    | Source and location                                                                                                                                                                                                            | Reading evidence                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| PRD     | [Master product requirements](01-product-requirements-document.md.pdf)                                                                                                                                                         | All 51 pages read in this conversation                                        |
| MVP     | [MVP scope and business workflows](02-mvp-scope-business-workflows.md.pdf)                                                                                                                                                     | All 29 pages read                                                             |
| ARCH    | [Technical architecture](03-technical-architecture.md.pdf)                                                                                                                                                                     | All 53 pages read                                                             |
| SCHEMA  | [Oracle schema overview](04-oracle-database-schema.md.pdf)                                                                                                                                                                     | All 8 pages read                                                              |
| DB      | [Detailed database specification](SPORTIFY_Database_Design_Package_v1.0/SPORTIFY_Database_Schema_Specification.md)                                                                                                             | Full Markdown read                                                            |
| SQL-001 | [Bootstrap DDL and seeds](SPORTIFY_Database_Design_Package_v1.0/001_sportify_schema.sql)                                                                                                                                       | Full SQL read; 61 table definitions; not executed against Oracle              |
| SQL-002 | [Schema verification queries](SPORTIFY_Database_Design_Package_v1.0/002_verify_schema.sql)                                                                                                                                     | Full SQL read; not executed against Oracle                                    |
| API     | [API specification](SPORTIFY_API_Contract_Package_v1.0/SPORTIFY_API_Specification_v1.0.md) and [PDF edition](SPORTIFY_API_Contract_Package_v1.0/SPORTIFY_API_Specification_v1.0.pdf)                                           | Full Markdown and 21-page PDF reviewed                                        |
| OAS     | [OpenAPI contract](SPORTIFY_API_Contract_Package_v1.0/openapi.yaml)                                                                                                                                                            | All operations and components reviewed; 101 operations, 78 paths, 100 schemas |
| UX      | [UX research, flows and wireframes](SPORTIFY_UX_Design_Package_v1.0/SPORTIFY_UX_Research_User_Flows_Wireframes_v1.0.md) and [PDF edition](SPORTIFY_UX_Design_Package_v1.0/SPORTIFY_UX_Research_User_Flows_Wireframes_v1.0.pdf) | Full Markdown and 12-page PDF reviewed; 16 wireframes                         |

Database diagrams: [core](SPORTIFY_Database_Design_Package_v1.0/SPORTIFY_ERD_01_Core.mmd), [booking and payments](SPORTIFY_Database_Design_Package_v1.0/SPORTIFY_ERD_02_Booking_Payments.mmd), [platform and website](SPORTIFY_Database_Design_Package_v1.0/SPORTIFY_ERD_03_Platform_Website.mmd).

Separate user flows: [owner onboarding](SPORTIFY_UX_Design_Package_v1.0/user_flows/01_business_owner_onboarding.mmd), [guest booking](SPORTIFY_UX_Design_Package_v1.0/user_flows/02_customer_booking.mmd), [manual booking](SPORTIFY_UX_Design_Package_v1.0/user_flows/03_receptionist_manual_booking.mmd), [payment recording](SPORTIFY_UX_Design_Package_v1.0/user_flows/04_payment_recording.mmd), [cancellation](SPORTIFY_UX_Design_Package_v1.0/user_flows/05_booking_cancellation.mmd), [tenant/subscription administration](SPORTIFY_UX_Design_Package_v1.0/user_flows/06_super_admin_tenant_subscription.mmd).

All 21 uploaded files are present. The four required PDFs total 141 pages; all six PDFs total 174 pages. The UX package is now available and is no longer a missing reference. The UX personas and usability targets are hypotheses and proposed goals, not completed user research.

## Requirements precedence and decision status

1. Explicit user instructions and the confirmed Step 01 MVP baseline govern this work.
2. MVP determines first-release scope. PRD supplies product intent and the future roadmap; a broader PRD feature does not override an MVP exclusion.
3. ARCH and SCHEMA/DB supply implementation details. Disagreements between them must be recorded, not silently resolved.
4. API/OAS and UX provide integration and screen-level detail within that scope. Their inconsistencies remain open decisions. An API payload or wireframe alone does not authorize a scope change.
5. Source documents remain historical inputs. Record agreed amendments in the decision register and subsequently update affected contracts deliberately; do not overwrite uploads to hide differences.

Use these labels consistently:

| Label                | Meaning                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Source requirement   | Statement found in a named source section; it can still conflict with another source                                |
| Established baseline | Direction explicitly confirmed by the user's Step 01 request; listed as D-IDs                                       |
| Proposed resolution  | Recommendation for an open Q-ID; not approved and not a license to implement it                                     |
| Approved decision    | A later resolution with recorded user approval, date and affected requirements; no Q-ID has this status yet         |
| Implemented behavior | Working code with linked verification evidence; Step 02 covers foundation processes only, not business requirements |

The traceability file owns requirement IDs and implementation status; the decision register owns reconciliation; the roadmap owns step gates; progress owns audit evidence. Cross-reference these rather than maintaining competing copies of their status.

## Step 06 operations

- [Account/privilege matrix](database/account-and-privilege-model.md) and [SQLcl provisioning runbook](../database/provisioning/README.md).
- [Secure connectivity and exact official driver references](database/secure-connectivity.md).
- [Pool/session/transaction ownership and UTC precision](database/connection-pooling.md).
- [Explicit live verification and remaining gates](database/oracle-verification.md).

## Step 07 migration foundation

- [Migration/operator guide](database/migration-guide.md): single ledger, exact checksums, same-session locks, owner isolation and partial-DDL recovery.
- [Implemented SQL versus pending schema](database/implemented-schema.md) and [reference seeds](database/reference-seeds.md).
- [Explicit disposable Oracle runner subset](../database/tests/README.md) and [remaining live verification gates](database/oracle-verification.md).
