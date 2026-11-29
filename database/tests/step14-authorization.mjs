// Fixture-only verification helpers. The caller pins the disposable schema.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';

export async function assignRole(
  db,
  tenantId,
  membershipId,
  { code, system = 'N', active = 'Y', permissions },
) {
  await db.execute(
    `INSERT INTO ROLES (TENANT_ID,ROLE_CODE,ROLE_NAME,IS_SYSTEM_ROLE,IS_ACTIVE)
      VALUES (:tenantId,:roleCode,:roleCode,:isSystem,:isActive)`,
    { tenantId, roleCode: code, isSystem: system, isActive: active },
  );
  const roleId = (
    await db.rows('SELECT ROLE_ID FROM ROLES WHERE TENANT_ID=:tenantId AND ROLE_CODE=:roleCode', {
      tenantId,
      roleCode: code,
    })
  )[0].ROLE_ID;
  for (const permission of permissions) {
    const result = await db.execute(
      `INSERT INTO ROLE_PERMISSIONS (TENANT_ID,ROLE_ID,PERMISSION_ID)
        SELECT :tenantId,:roleId,PERMISSION_ID FROM PERMISSIONS WHERE PERMISSION_CODE=:permissionCode`,
      { tenantId, roleId, permissionCode: permission },
    );
    assert.equal(result.rowsAffected, 1);
  }
  await db.execute(
    'INSERT INTO USER_ROLES (TENANT_ID,MEMBERSHIP_ID,ROLE_ID) VALUES (:tenantId,:membershipId,:roleId)',
    { tenantId, membershipId, roleId },
  );
  return roleId;
}

async function checkBranchPagination({ db, session, alpha, otherLocation, read }) {
  // Place an authorized row after more than one full page of unauthorized
  // rows. Filtering the first tenant page after fetching would lose it.
  const blocked = Array.from({ length: 101 }, () => randomUUID());
  const blockedBinds = Object.fromEntries(blocked.map((id, index) => ['pageId' + index, id]));
  const rows = blocked
    .map((_, index) => `SELECT :pageId${index} AS PUBLIC_ID, ${index} AS POSITION_NO FROM DUAL`)
    .join(' UNION ALL ');
  const source = `FROM RESOURCES r JOIN LOCATIONS l
    ON l.TENANT_ID=r.TENANT_ID AND l.BUSINESS_ID=r.BUSINESS_ID`;
  const sourceScope =
    'r.TENANT_ID=:tenantId AND r.PUBLIC_ID=:parentResource AND l.PUBLIC_ID=:targetLocation';
  const columns =
    '(TENANT_ID,BUSINESS_ID,LOCATION_ID,SPORT_ID,RESOURCE_CODE,RESOURCE_NAME,RESOURCE_TYPE,CAPACITY,PUBLIC_ID)';
  const seed = { tenantId: alpha.tenantId, parentResource: alpha.resource };
  const inserted = await db.execute(
    `INSERT INTO RESOURCES ${columns}
      SELECT r.TENANT_ID,r.BUSINESS_ID,l.LOCATION_ID,r.SPORT_ID,'S14-PAGE-'||p.POSITION_NO,
        'Unassigned pagination sentinel','COURT',1,p.PUBLIC_ID
      ${source} CROSS JOIN (${rows}) p WHERE ${sourceScope}`,
    { ...seed, targetLocation: otherLocation, ...blockedBinds },
  );
  assert.equal(inserted.rowsAffected, blocked.length);
  const lastId = randomUUID();
  await db.execute(
    `INSERT INTO RESOURCES ${columns}
      SELECT r.TENANT_ID,r.BUSINESS_ID,l.LOCATION_ID,r.SPORT_ID,'S14-PAGE-LAST',
        'Assigned pagination fixture','COURT',6,:lastId
      ${source} WHERE ${sourceScope}`,
    { ...seed, targetLocation: alpha.location, lastId },
  );
  await session.commit();
  const [{ TOTAL }] = await db.rows(
    `SELECT COUNT(*) AS TOTAL FROM RESOURCES
      WHERE TENANT_ID=:tenantId AND RESOURCE_ID < (SELECT RESOURCE_ID FROM RESOURCES
        WHERE TENANT_ID=:tenantId AND PUBLIC_ID=:lastId)`,
    { tenantId: alpha.tenantId, lastId },
  );
  assert.ok(TOTAL >= blocked.length);
  const result = await read(alpha);
  assert.equal(result.status, 200);
  assert.deepEqual(
    result.payload.data.list.map((row) => row.PUBLIC_ID),
    [alpha.resource, lastId],
  );
  assert.deepEqual(result.payload.data.totals, { RESOURCE_COUNT: '2', TOTAL_CAPACITY: '10' });
  await db.execute(
    "DELETE FROM RESOURCES WHERE TENANT_ID=:tenantId AND RESOURCE_CODE LIKE 'S14-PAGE-%'",
    { tenantId: alpha.tenantId },
  );
  await session.commit();
}

export async function checkRoles({ db, session, alpha, beta, scopes, mutationScope, repos, read }) {
  const context = scopes.get(alpha.id);
  const tenantId = alpha.tenantId;
  const membershipId = context.membershipId;
  const otherLocation = randomUUID();
  const otherResource = randomUUID();
  await db.execute("UPDATE TENANTS SET STATUS='ACTIVE' WHERE TENANT_ID=:tenantId", { tenantId });
  await db.execute(
    `INSERT INTO LOCATIONS (TENANT_ID,BUSINESS_ID,LOCATION_CODE,LOCATION_NAME,ADDRESS_LINE_1,CITY,PUBLIC_ID)
    SELECT TENANT_ID,BUSINESS_ID,'S14-UNASSIGNED','Unassigned branch sentinel','Fixture street','Fixture city',:id
      FROM LOCATIONS WHERE TENANT_ID=:tenantId AND PUBLIC_ID=:allowedLocation`,
    { tenantId, id: otherLocation, allowedLocation: alpha.location },
  );
  await db.execute(
    `INSERT INTO RESOURCES (TENANT_ID,BUSINESS_ID,LOCATION_ID,SPORT_ID,RESOURCE_CODE,RESOURCE_NAME,RESOURCE_TYPE,CAPACITY,PUBLIC_ID)
    SELECT r.TENANT_ID,r.BUSINESS_ID,l.LOCATION_ID,r.SPORT_ID,'S14-UNASSIGNED','Unassigned resource sentinel','COURT',999,:id
      FROM RESOURCES r JOIN LOCATIONS l ON l.TENANT_ID=r.TENANT_ID AND l.BUSINESS_ID=r.BUSINESS_ID
      WHERE r.TENANT_ID=:tenantId AND r.PUBLIC_ID=:parentResource AND l.PUBLIC_ID=:locationPublicId`,
    {
      tenantId,
      id: otherResource,
      parentResource: alpha.resource,
      locationPublicId: otherLocation,
    },
  );
  await session.commit();
  const owner = await read(alpha);
  assert.equal(owner.status, 200);
  assert.equal(owner.payload.data.totals.RESOURCE_COUNT, '2');
  await repos.permissions(context).require({ mode: 'all', codes: ['resource.read'] }, 'tenant');

  await db.execute(
    'DELETE FROM USER_ROLES WHERE TENANT_ID=:tenantId AND MEMBERSHIP_ID=:membershipId',
    { tenantId, membershipId },
  );
  const writerRole = await assignRole(db, tenantId, membershipId, {
    code: 'S14-MANAGER',
    permissions: ['resource.manage'],
  });
  const readerRole = await assignRole(db, tenantId, membershipId, {
    code: 'S14-RECEPTIONIST',
    permissions: ['resource.read'],
  });
  await assignRole(db, tenantId, membershipId, {
    code: 'S14-INACTIVE',
    active: 'N',
    permissions: ['report.read'],
  });
  await db.execute(
    `INSERT INTO STAFF_ASSIGNMENTS (TENANT_ID,MEMBERSHIP_ID,LOCATION_ID,PUBLIC_ID)
    SELECT l.TENANT_ID,:membershipId,l.LOCATION_ID,:id
      FROM LOCATIONS l WHERE l.TENANT_ID=:tenantId AND l.PUBLIC_ID=:locationPublicId`,
    { tenantId, membershipId, id: randomUUID(), locationPublicId: alpha.location },
  );
  await session.commit();
  const authorization = repos.permissions(context);
  const both = { mode: 'all', codes: ['resource.read', 'resource.manage'] };
  await authorization.require(both, 'branch');
  await assert.rejects(() => authorization.require(both, 'tenant'), { code: 'FORBIDDEN' });
  await authorization.require({ mode: 'any', codes: ['report.read', 'resource.read'] }, 'branch');
  await assert.rejects(
    () => authorization.require({ mode: 'all', codes: ['report.read', 'resource.read'] }, 'branch'),
    { code: 'FORBIDDEN' },
  );
  const staff = await read(alpha);
  assert.equal(staff.status, 200);
  assert.deepEqual(staff.payload.data.totals, { RESOURCE_COUNT: '1', TOTAL_CAPACITY: '4' });
  assert.deepEqual(
    staff.payload.data.list.map((row) => row.PUBLIC_ID),
    [alpha.resource],
  );
  await checkBranchPagination({ db, session, alpha, otherLocation, read });
  const resources = repos.resources(context);
  assert.equal(await resources.find(otherResource), null);
  assert.equal(await resources.find(alpha.resource, otherLocation), null);
  assert.equal(await resources.find(beta.resource), null);
  assert.ok(await resources.find(alpha.resource, alpha.location));
  await repos.transaction(mutationScope, async (access) => {
    assert.equal(await access.rename(otherResource, 'Forbidden'), false);
    assert.equal(await access.remove(otherResource), false);
    assert.equal(await access.deactivate([alpha.resource, otherResource]), false);
  });
  assert.equal((await resources.find(alpha.resource)).RESOURCE_STATUS, 'ACTIVE');

  await db.execute(
    "UPDATE STAFF_ASSIGNMENTS SET ASSIGNMENT_STATUS='ENDED',ENDED_AT_UTC=LOCALTIMESTAMP WHERE TENANT_ID=:tenantId AND MEMBERSHIP_ID=:membershipId",
    { tenantId, membershipId },
  );
  await session.commit();
  assert.deepEqual((await read(alpha)).payload.data.totals, {
    RESOURCE_COUNT: '0',
    TOTAL_CAPACITY: '0',
  });
  await db.execute(
    "UPDATE STAFF_ASSIGNMENTS SET ASSIGNMENT_STATUS='ACTIVE',ENDED_AT_UTC=NULL WHERE TENANT_ID=:tenantId AND MEMBERSHIP_ID=:membershipId",
    { tenantId, membershipId },
  );
  await session.commit();

  const entered = Promise.withResolvers();
  const resume = Promise.withResolvers();
  const timer = new AbortController();
  const deadline = wait(12000, undefined, { signal: timer.signal }).then(() => {
    throw new Error('Permission revocation barrier timed out.');
  });
  const change = repos.transaction(mutationScope, async (access) => {
    entered.resolve();
    await Promise.race([resume.promise, deadline]);
    return access.rename(alpha.resource, 'Forbidden after revocation');
  });
  // Wait for the real runtime transaction before revoking on the owner session.
  try {
    await Promise.race([
      entered.promise,
      change.then(() => {
        throw new Error('Transaction completed before barrier.');
      }),
      deadline,
    ]);
    await db.execute('DELETE FROM ROLE_PERMISSIONS WHERE TENANT_ID=:tenantId AND ROLE_ID=:roleId', {
      tenantId,
      roleId: writerRole,
    });
    await session.commit();
    resume.resolve();
    assert.equal(await change, false);
  } finally {
    resume.resolve();
    timer.abort();
    await change.catch(() => {});
  }
  assert.equal((await resources.find(alpha.resource)).RESOURCE_NAME, 'alpha court');
  await db.execute('DELETE FROM ROLE_PERMISSIONS WHERE TENANT_ID=:tenantId AND ROLE_ID=:roleId', {
    tenantId,
    roleId: readerRole,
  });
  await session.commit();
  assert.equal((await read(alpha)).status, 403);
  await assert.rejects(() => resources.list(), { code: 'FORBIDDEN' });

  // The same global account still holds the other tenant role.
  await db.execute("UPDATE TENANT_USERS SET MEMBERSHIP_STATUS='ACTIVE' WHERE TENANT_ID=:tenantId", {
    tenantId: beta.tenantId,
  });
  await session.commit();
  assert.equal((await read(beta)).status, 200);
  // Restore only the expected fixture permission for subsequent pool reuse.
  await db.execute(
    `INSERT INTO ROLE_PERMISSIONS (TENANT_ID,ROLE_ID,PERMISSION_ID)
    SELECT :tenantId,:roleId,PERMISSION_ID FROM PERMISSIONS WHERE PERMISSION_CODE='resource.read'`,
    { tenantId, roleId: readerRole },
  );
  await session.commit();
}

export async function checkSubscriptions({ db, session, tenant, scope, access }) {
  const tenantId = tenant.tenantId;
  assert.equal((await access.state(scope)).state, 'missing');
  await access.require(scope, 'renewal-recovery');
  await db.execute(`INSERT INTO SUBSCRIPTION_PLANS (PLAN_CODE,PLAN_NAME,PRICE_AMOUNT,CURRENCY_CODE,BILLING_INTERVAL,TRIAL_DAYS)
    VALUES ('S14-TEST','Synthetic plan',1,'LKR','MONTHLY',0)`);
  const planId = (
    await db.rows("SELECT PLAN_ID FROM SUBSCRIPTION_PLANS WHERE PLAN_CODE='S14-TEST'")
  )[0].PLAN_ID;
  const term = (status) =>
    db.execute(
      `INSERT INTO SUBSCRIPTIONS
      (TENANT_ID,PLAN_ID,SUBSCRIPTION_STATUS,STARTS_AT_UTC,ENDS_AT_UTC,PLAN_NAME_SNAPSHOT,
       PRICE_AMOUNT_SNAPSHOT,CURRENCY_CODE,BILLING_INTERVAL_SNAPSHOT)
    VALUES (:tenantId,:planId,:termStatus,TIMESTAMP '2026-01-01 00:00:00',TIMESTAMP '2026-02-01 00:00:00',
      'Frozen synthetic plan',1,'LKR','MONTHLY')`,
      { tenantId, planId, termStatus: status },
    );
  await term('ACTIVE');
  const termId = (
    await db.rows('SELECT SUBSCRIPTION_ID FROM SUBSCRIPTIONS WHERE TENANT_ID=:tenantId', {
      tenantId,
    })
  )[0].SUBSCRIPTION_ID;
  await db.execute(
    `INSERT INTO SUBSCRIPTION_FEATURE_SNAPSHOTS
    (TENANT_ID,SUBSCRIPTION_ID,FEATURE_CODE,IS_ENABLED,VALUE_KIND,LIMIT_VALUE,LIMIT_UNIT)
    VALUES (:tenantId,:termId,'fixture.limit','Y','LIMIT',0,'branch')`,
    { tenantId, termId },
  );
  await db.execute(
    "UPDATE SUBSCRIPTION_PLANS SET PLAN_NAME='Edited synthetic plan' WHERE PLAN_ID=:planId",
    { planId },
  );
  await session.commit();
  const result = await access.state(scope);
  assert.equal(result.state, 'active');
  assert.equal(result.term.PLAN_ID, String(planId));
  assert.deepEqual(await access.feature(scope, 'fixture.limit'), {
    kind: 'limit',
    enabled: true,
    limit: '0',
    unit: 'branch',
  });
  await assert.rejects(() => access.require(scope, 'staff-operational-write'), {
    code: 'FORBIDDEN',
  });
  await term('SCHEDULED');
  await session.commit();
  assert.equal((await access.state(scope)).state, 'conflicting');
  assert.equal(await access.feature(scope, 'fixture.limit'), null);
  await access.require(scope, 'historical-read');
  const statuses = await db.rows(
    'SELECT SUBSCRIPTION_STATUS FROM SUBSCRIPTIONS WHERE TENANT_ID=:tenantId ORDER BY SUBSCRIPTION_STATUS',
    { tenantId },
  );
  assert.deepEqual(
    statuses.map((row) => row.SUBSCRIPTION_STATUS),
    ['ACTIVE', 'SCHEDULED'],
  );
  await db.execute(
    "DELETE FROM SUBSCRIPTIONS WHERE TENANT_ID=:tenantId AND SUBSCRIPTION_STATUS='SCHEDULED'",
    { tenantId },
  );
  await db.execute(
    `UPDATE SUBSCRIPTIONS SET SUBSCRIPTION_STATUS='TRIAL',
    TRIAL_STARTS_AT_UTC=TIMESTAMP '2026-01-01 00:00:00',
    TRIAL_ENDS_AT_UTC=TIMESTAMP '2026-01-11 00:00:00' WHERE TENANT_ID=:tenantId`,
    { tenantId },
  );
  await session.commit();
  assert.equal((await access.state(scope)).state, 'trial');
  await db.execute(
    `UPDATE SUBSCRIPTIONS SET TRIAL_ENDS_AT_UTC=TIMESTAMP '2026-01-10 00:00:00'
    WHERE TENANT_ID=:tenantId`,
    { tenantId },
  );
  await session.commit();
  assert.equal((await access.state(scope)).state, 'expired');
  await db.execute(
    `UPDATE SUBSCRIPTIONS SET SUBSCRIPTION_STATUS='GRACE',
    TRIAL_STARTS_AT_UTC=NULL,TRIAL_ENDS_AT_UTC=NULL,
    ENDS_AT_UTC=TIMESTAMP '2026-01-09 00:00:00',GRACE_ENDS_AT_UTC=TIMESTAMP '2026-01-11 00:00:00'
    WHERE TENANT_ID=:tenantId`,
    { tenantId },
  );
  await session.commit();
  assert.equal((await access.state(scope)).state, 'grace');
  await db.execute(
    "UPDATE SUBSCRIPTIONS SET SUBSCRIPTION_STATUS='SUSPENDED' WHERE TENANT_ID=:tenantId",
    { tenantId },
  );
  await session.commit();
  assert.equal((await access.state(scope)).state, 'suspended');
  await access.require(scope, 'renewal-recovery');
}
