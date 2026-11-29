# Step 14 authorization verification

**Verified, completed and owner-approved for the application and development Oracle scope.** On 29 November 2026 the Step 14 recovery and complete resume run both exited 0 on `SPORTIFY_STEP14_TEST_OWNER` in `fce953xa`. The isolated workflow ended with zero fixtures and zero temporary grants. The independent read-only application-owner check also passed. [Final owner approval](../planning/decision-register.md#d-39--step-14-final-owner-approval)

| Check                          | Result | Evidence                                                                                                                                                                                                                                                                                                          |
| ------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local quality                  | PASS   | 291 tests across 34 files and configured coverage thresholds passed after the recovery changes. Line coverage was 93.86% overall and 96.27% in authorization. Changed-file ESLint, API TypeScript checking and formatting passed. The earlier workspace production build and formatting baseline remain recorded. |
| HTTP and compiled API          | PASS   | 59 HTTP cases across five files passed. The earlier compiled smoke confirmed readiness, shutdown, disabled public auth flags and absence of proof routes. The recovery changes affect test code.                                                                                                                  |
| Oracle application baseline    | PASS   | The final read-only check of `SPORTIFY_SCHEMA_OWNER` on `fce953xa` verified all 28 applied checksums, zero pending migrations, the exact 50-table catalog and all reference seed values.                                                                                                                          |
| Oracle runtime privileges      | PASS   | After the rerun the API had the exact reviewed 11 application object and 76 column grants, and the worker had two application object grants. Each had only direct `CREATE SESSION`, zero direct roles and zero Step 14 disposable grants. Public registration and account flags remained disabled.                |
| Step 14 live Oracle assertions | PASS   | The resumed run exited 0 after verifying all 28 migrations, no-op replay, restricted grants, tenant and branch isolation, filtering, role evaluation, revocation, subscription terms, snapshots, recovery, pool closure and redaction.                                                                            |
| Step 14 recovery and cleanup   | PASS   | The recovery removed exactly 74 previously identified synthetic rows across 18 tables. The full resumed run ended with zero fixtures and zero temporary grants. The disposable ledger, catalog and reference seeds passed both postchecks.                                                                        |

Working tree based on `60f13df`. The diff audit found zero configured secrets and private files, zero proof controllers in the compiled API, and no changes to the 28-migration manifest or its 257 SQL and seed files. Public auth activation and the D-36 deployment gates retain their separate release checks.

- Local authorization tests cover method-policy completeness, public annotations at private namespaces, ALL/ANY, known codes, request revocation, direct service enforcement, and fixed UTC term and entitlement boundaries.
- The first live run used the API and shared packages rebuilt with the installed TypeScript compiler and existing build configurations after the documented `pnpm` invocation could not reach the package registry. The resume used the same application build.

## Live Oracle evidence

- The SQLcl verifier checked password authentication, open status, exact privileges, the 256 MB quota and the empty schema. The first run checked its protected identity and pinned grant manifest before applying all 28 migrations. The resume rechecked the catalog and its migration replay applied zero migrations.
- A shared account's concurrent tenant requests used distinct Oracle sessions. Each tenant's reads and aggregates stayed scoped. The authorized tenant-wide owner saw both locations. Staff roles combined across active roles for ALL/ANY checks, and the inactive role contributed no permission. Staff results across the 100-row query limit included the authorized row placed after 101 unassigned rows, with the exact filtered count and capacity.
- Cross-tenant and unauthorized branch/resource identifiers were rejected. Mixed-branch bulk mutation preserved the allowed row, and the rollback case preserved the original state. Membership, branch assignment and permission revocation affected subsequent checks. The revocation barrier committed permission removal on the owner connection before releasing the runtime DML, which matched no row and left the name intact.
- Oracle read-only subscription checks passed for missing, active, trial, expired, grace, suspended and conflicting states. A term's frozen entitlement retained its zero limit after the source plan changed. The overlap denied feature resolution, and recovery and historical access checks passed. Positive commercial admission remained closed.
- Restricted runtime checks, pool closure, session reuse across tenant scopes and redaction assertions passed. After the resume, the independent read checked all 47 non-reference tables and confirmed zero rows, zero object or column grants, 28 applied migrations, zero pending, 50 tables, eight sports and 20 permission seeds on the disposable owner.

## Read-only application-owner postcheck

- The Oracle connection verified the session user and current schema as `SPORTIFY_SCHEMA_OWNER` and the database unique name as `fce953xa`. The ledger has 28 `APPLIED` entries. Each checksum matches the checked-in manifest, with zero pending versions and zero repair markers.
- The actual catalog matched the established baseline of 50 tables, 575 table columns, 470 named constraints, 103 explicit indexes and four valid views. View query bodies matched the SQL artifacts. The dashboard view check option was enabled, and both mail views were read-only.
- All eight sport codes, names, resource labels, sort orders and active flags matched the seed SQL. All 20 permission codes and names matched. The manifest and all 257 SQL and seed artifacts matched the Git baseline.
- The owner-side grant inventory matched the exact approved 13 object and 76 column grants. Independent API and worker sessions confirmed the same grants, only `CREATE SESSION` in effective system privileges, no roles and zero Step 14 disposable grants. Public account and registration flags were disabled in the development API configuration.
- The final verification used read-only queries. The isolated suite result carries forward from the successful resume run.

## Engineering review

Authorization code coverage rose from 87.31% to 96.27% of lines and from 78.88% to 89.44% of branches. The resource repository reached 100% of lines and 73.91% of branches.

- **Permission and branch isolation.** Live Oracle checked the tenant-wide owner predicate, physical role joins, mismatched resource and location, filtering and mixed-branch atomicity. The regression rejects empty, duplicate and oversized bulk requests before resource SQL executes.
- **Subscription and snapshots.** Live Oracle executed the tenant-and-term snapshot query and checked ambiguous term denial. Local regressions check a missing snapshot, query outage, terminal and malformed term values, and website-scope rejection of recovery access.
- **Route defenses.** Local regressions cover account policy without request-bound session proof and malformed route policy. Individual defensive branches remain, including incorrect paths annotated as infrastructure and public auth or dashboard policies on an ineligible surface.

The implementation rechecks membership, role grants and branch access in each resource DML predicate. The two-session barrier verified that permission revocation committed before the runtime DML ran excluded the target, even though its transaction had already opened. The guarantee follows the statement's read snapshot. A statement whose authorization snapshot precedes revocation may finish. The test covers that specific revocation-before-DML interleaving.

## Reviewed grant manifest

The Step 14 manifest contains 24 statements to `SPORTIFY_API` on the disposable owner. They expand to 19 object and 19 column entries. Reads cover the exact resource, tenant, membership, role, assignment, subscription and session objects used by the suite. Resource changes, the source counter and dashboard session touch have the narrowly enumerated DML grants. The harness checks the SHA-256 of the canonical JSON grant list before migrations or fixture writes and verifies the exact live grant inventory on apply. The reviewed digest is `c43d74ee9721c8fd4e1b65e2ddcec87238a2e415ebe443bb93fbb61f0d06a80d`.

The disposable owner's exact grant comparison passed before both workflows. The first run revoked all temporary grants and its fixture deletion rolled back because cleanup placed `LOCATIONS` before `STAFF_ASSIGNMENTS`, contrary to the enabled `FK_STAFF_ASSIGNMENTS_LOCATION`. The separate read found 74 retained rows across 18 tables.

The corrected Step 14 cleanup verifies the order against all relevant Oracle foreign keys. It checks that dependent tables outside the fixture set are empty and verifies the null inviter link on the self-referencing membership rows. Recovery checked each retained row against the previous run's fixture identifiers, fields and relationships. That proof included the recorded session expirations and source-counter window. It locked the 18 fixture tables, repeated the inventory and deleted only the verified row identifiers in one transaction. The full rerun matched the corresponding session and source digests from the current test. Both paths verified the empty fixture baseline before committing.

## Oracle operator checkpoint

The only Step 14 write target is `SPORTIFY_STEP14_TEST_OWNER` on `fce953xa`. The one-time recovery option `--step14 --recover-retained-step14-fixtures` matched the specific retained inventory from the original run. Recovery passed, then the full suite passed with `--step14 --resume-after-install`.

The [SQLcl procedure](step13-verification.md#isolated-oracle-workflow), with `DISPOSABLE_STEP14_OWNER`, the [Step 14 provisioning script](../../database/provisioning/provision-step14-test-owner.sql), [verifier](../../database/provisioning/verify-step14-test-owner.sql) and [protected configuration](../../database/provisioning/step14-test-migrations.env.example), records the completed initial preparation. The following commands apply to a verified empty, authorized disposable owner.

```powershell
npx --yes pnpm@10.34.9 build
node --env-file="$env:USERPROFILE/.sportify-secrets/oracle-step14-tests.env" database/tests/oracle-step13.mjs --step14
```

Use `--step14 --resume-after-install` only after the existing 28-migration, empty-fixture and no-outgoing-schema-grants checks pass. Earlier test owners remain outside the Step 14 switches.

The owner accepted the verified Step 14 scope under D-39. All Step 14 acceptance checks are complete. Manager and Receptionist defaults, grace policy, commercial admission and quota values remain open under D-37. Public activation and deployment remain subject to D-36, including deployed ingress, TLS and cache isolation, and the prior authentication and email-delivery requirements.

## Manual review checklist

- Confirm a verified owner sees only its own tenant and a staff assignment narrows results and totals to its authorized branches.
- Try a wrong branch for an authorized resource and a batch combining allowed and unassigned branches. Confirm each has a non-disclosing result and the batch makes no changes.
- Remove a permission or assignment and repeat the request. Confirm the next check reflects the removal, including the revocation-before-DML proof.
- Check the trial and term boundaries and verify that subscription restrictions preserve existing account recovery.
