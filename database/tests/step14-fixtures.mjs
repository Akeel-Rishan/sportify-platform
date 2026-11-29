import assert from 'node:assert/strict';
import permissions from '../../apps/api/dist/modules/authorization/permissions.js';

const alpha = 'S13-alpha';
const beta = 'S13-beta';
const tenants = [alpha, beta];
const owner = 'BUSINESS_OWNER';
const reader = 'S14-RECEPTIONIST';
const writer = 'S14-MANAGER';
const inactive = 'S14-INACTIVE';
const extra = 'S14-UNASSIGNED';
const member = 'member@step13.example.test';
const tenant = 'JOIN TENANTS t ON t.TENANT_ID=f.TENANT_ID';
const user = 'JOIN USERS u ON u.USER_ID=f.USER_ID';
const business = 'JOIN BUSINESSES b ON b.TENANT_ID=f.TENANT_ID AND b.BUSINESS_ID=f.BUSINESS_ID';
const location = 'JOIN LOCATIONS l ON l.TENANT_ID=f.TENANT_ID AND l.LOCATION_ID=f.LOCATION_ID';
const membership =
  'JOIN TENANT_USERS m ON m.TENANT_ID=f.TENANT_ID AND m.MEMBERSHIP_ID=f.MEMBERSHIP_ID JOIN USERS u ON u.USER_ID=m.USER_ID';
const role = 'JOIN ROLES r ON r.TENANT_ID=f.TENANT_ID AND r.ROLE_ID=f.ROLE_ID';
const time = (column) => `TO_CHAR(f.${column},'YYYY-MM-DD HH24:MI:SS')`;

// Projections describe the completed synthetic workflow. Include the owning
// identities for child rows and compare the base-table count to catch rows a
// join could omit.
function evidence(proof) {
  const retained = proof === 'retained';
  const expiration = retained ? '2026-11-29 06:34:56' : undefined;
  return {
    TENANTS: [
      '',
      'f.TENANT_CODE,f.TENANT_NAME,f.STATUS,f.DELETED_AT_UTC',
      tenants.map((code) => [code, code, 'ACTIVE', null]),
    ],
    USERS: [
      '',
      'f.EMAIL,f.EMAIL_NORMALIZED,f.FULL_NAME,f.PASSWORD_HASH,f.ACCOUNT_STATUS',
      [[member, member, 'Synthetic Step 13 member', 'synthetic-no-login-hash', 'ACTIVE']],
    ],
    BUSINESSES: [
      tenant,
      't.TENANT_CODE,f.BUSINESS_SLUG,f.BUSINESS_NAME,f.LEGAL_NAME,f.BUSINESS_STATUS',
      tenants.map((code) => [
        code,
        code.toLowerCase(),
        code.slice(4) + ' venue',
        'private-business-sentinel',
        'ACTIVE',
      ]),
    ],
    BUSINESS_SPORTS: [
      `${tenant} ${business} JOIN (SELECT SPORT_ID,ROW_NUMBER() OVER (ORDER BY SPORT_ID) AS SPORT_POS FROM SPORTS) s ON s.SPORT_ID=f.SPORT_ID`,
      't.TENANT_CODE,b.BUSINESS_SLUG,s.SPORT_POS',
      tenants.map((code, index) => [code, code.toLowerCase(), index + 1]),
    ],
    LOCATIONS: [
      `${tenant} ${business}`,
      't.TENANT_CODE,b.BUSINESS_SLUG,f.LOCATION_CODE,f.LOCATION_NAME,f.ADDRESS_LINE_1,f.CITY',
      [
        ...tenants.map((code) => [
          code,
          code.toLowerCase(),
          'S13',
          code.slice(4) + ' location',
          'Private test address',
          'Fixture city',
        ]),
        [alpha, 's13-alpha', extra, 'Unassigned branch sentinel', 'Fixture street', 'Fixture city'],
      ],
    ],
    RESOURCES: [
      `${tenant} ${business} ${location}`,
      't.TENANT_CODE,b.BUSINESS_SLUG,l.LOCATION_CODE,f.RESOURCE_CODE,f.RESOURCE_NAME,f.RESOURCE_TYPE,f.RESOURCE_STATUS,f.CAPACITY',
      [
        [alpha, 's13-alpha', 'S13', 'S13-1', 'alpha court', 'COURT', 'ACTIVE', 4],
        [beta, 's13-beta', 'S13', 'S13-1', 'beta court', 'COURT', 'ACTIVE', 17],
        [alpha, 's13-alpha', extra, extra, 'Unassigned resource sentinel', 'COURT', 'ACTIVE', 999],
      ],
    ],
    WEBSITE_THEMES: ['', 'f.THEME_CODE,f.THEME_NAME', [['S13', 'Synthetic theme']]],
    WEBSITE_SETTINGS: [
      `${tenant} ${business} JOIN WEBSITE_THEMES w ON w.THEME_ID=f.THEME_ID`,
      't.TENANT_CODE,b.BUSINESS_SLUG,w.THEME_CODE,f.SUBDOMAIN_SLUG,f.PAGE_TITLE,f.WEBSITE_STATUS',
      tenants.map((code) => [
        code,
        code.toLowerCase(),
        'S13',
        code.toLowerCase(),
        code.slice(4) + ' homepage',
        code === alpha ? 'PUBLISHED' : 'UNPUBLISHED',
      ]),
    ],
    TENANT_USERS: [
      `${tenant} ${user}`,
      't.TENANT_CODE,u.EMAIL_NORMALIZED,f.MEMBERSHIP_STATUS,f.INVITED_BY_MEMBERSHIP_ID',
      tenants.map((code) => [code, member, 'ACTIVE', null]),
    ],
    AUTH_SESSIONS: [
      user,
      `u.EMAIL_NORMALIZED,f.AUDIENCE,f.ACTIVE_TENANT_ID,f.ACTIVE_MEMBERSHIP_ID,f.REVOKED_AT_UTC,${
        retained ? time('EXPIRES_AT_UTC') : 'f.TOKEN_HASH'
      }`,
      ['ADMIN', 'DASHBOARD'].map((audience) => [
        member,
        audience,
        null,
        null,
        null,
        retained ? expiration : proof.sessionDigests[audience.toLowerCase()],
      ]),
    ],
    AUTH_SOURCE_WINDOWS: [
      '',
      `f.ACTION_SCOPE,f.REQUEST_COUNT,${
        retained
          ? `CASE WHEN REGEXP_LIKE(f.SOURCE_HASH,'^[0-9a-f]{64}$','c') THEN 1 ELSE 0 END,${time('WINDOW_END_UTC')}`
          : 'f.SOURCE_HASH'
      }`,
      [retained ? ['SESSION', 14, 1, '2026-11-29 04:50:06'] : ['SESSION', 14, proof.sourceHash]],
    ],
    STAFF_ASSIGNMENTS: [
      `${tenant} ${membership} ${location}`,
      't.TENANT_CODE,u.EMAIL_NORMALIZED,l.LOCATION_CODE,f.ASSIGNMENT_STATUS,f.ENDED_AT_UTC',
      [[alpha, member, 'S13', 'ACTIVE', null]],
    ],
    ROLES: [
      tenant,
      't.TENANT_CODE,f.ROLE_CODE,f.ROLE_NAME,f.IS_SYSTEM_ROLE,f.IS_ACTIVE',
      [
        ...tenants.map((code) => [code, owner, owner, 'Y', 'Y']),
        ...[reader, writer, inactive].map((code) => [
          alpha,
          code,
          code,
          'N',
          code === inactive ? 'N' : 'Y',
        ]),
      ],
    ],
    ROLE_PERMISSIONS: [
      `${tenant} ${role} JOIN PERMISSIONS p ON p.PERMISSION_ID=f.PERMISSION_ID`,
      't.TENANT_CODE,r.ROLE_CODE,p.PERMISSION_CODE',
      [
        ...tenants.flatMap((code) =>
          permissions.ownerPermissions.map((action) => [code, owner, action]),
        ),
        [alpha, reader, 'resource.read'],
        [alpha, inactive, 'report.read'],
      ],
    ],
    USER_ROLES: [
      `${tenant} ${role} ${membership}`,
      't.TENANT_CODE,r.ROLE_CODE,u.EMAIL_NORMALIZED',
      [[beta, owner, member], ...[reader, writer, inactive].map((code) => [alpha, code, member])],
    ],
    SUBSCRIPTION_PLANS: [
      '',
      'f.PLAN_CODE,f.PLAN_NAME,f.PRICE_AMOUNT,f.CURRENCY_CODE,f.BILLING_INTERVAL,f.TRIAL_DAYS',
      [['S14-TEST', 'Edited synthetic plan', 1, 'LKR', 'MONTHLY', 0]],
    ],
    SUBSCRIPTIONS: [
      `${tenant} JOIN SUBSCRIPTION_PLANS p ON p.PLAN_ID=f.PLAN_ID`,
      `t.TENANT_CODE,p.PLAN_CODE,f.SUBSCRIPTION_STATUS,f.PLAN_NAME_SNAPSHOT,f.PRICE_AMOUNT_SNAPSHOT,f.CURRENCY_CODE,f.BILLING_INTERVAL_SNAPSHOT,
        ${time('STARTS_AT_UTC')},${time('ENDS_AT_UTC')},${time('GRACE_ENDS_AT_UTC')},f.TRIAL_STARTS_AT_UTC,f.TRIAL_ENDS_AT_UTC`,
      [
        [
          alpha,
          'S14-TEST',
          'SUSPENDED',
          'Frozen synthetic plan',
          1,
          'LKR',
          'MONTHLY',
          '2026-01-01 00:00:00',
          '2026-01-09 00:00:00',
          '2026-01-11 00:00:00',
          null,
          null,
        ],
      ],
    ],
    SUBSCRIPTION_FEATURE_SNAPSHOTS: [
      `${tenant} JOIN SUBSCRIPTIONS s ON s.TENANT_ID=f.TENANT_ID AND s.SUBSCRIPTION_ID=f.SUBSCRIPTION_ID
      JOIN SUBSCRIPTION_PLANS p ON p.PLAN_ID=s.PLAN_ID`,
      't.TENANT_CODE,p.PLAN_CODE,f.FEATURE_CODE,f.IS_ENABLED,f.VALUE_KIND,f.LIMIT_VALUE,f.LIMIT_UNIT',
      [[alpha, 'S14-TEST', 'fixture.limit', 'Y', 'LIMIT', 0, 'branch']],
    ],
  };
}

export async function verifyCleanupDependencies(db, tables) {
  const order = new Map(tables.map((table, index) => [table, index]));
  const edges = await db.rows(
    `SELECT c.TABLE_NAME AS CHILD,p.TABLE_NAME AS PARENT,c.CONSTRAINT_NAME AS NAME,c.DELETE_RULE
       FROM USER_CONSTRAINTS c JOIN USER_CONSTRAINTS p ON p.CONSTRAINT_NAME=c.R_CONSTRAINT_NAME
      WHERE c.CONSTRAINT_TYPE='R'`,
  );
  for (const edge of edges) {
    if (!order.has(edge.PARENT)) continue;
    assert.equal(edge.DELETE_RULE, 'NO ACTION');
    if (!order.has(edge.CHILD)) {
      assert.match(edge.CHILD, /^[A-Z][A-Z0-9_]*$/);
      assert.equal(await db.count(edge.CHILD), 0, edge.NAME);
    } else if (edge.NAME === 'FK_TENANT_USERS_INVITER') {
      assert.equal(await db.count('TENANT_USERS WHERE INVITED_BY_MEMBERSHIP_ID IS NOT NULL'), 0);
    } else {
      assert.ok(order.get(edge.CHILD) < order.get(edge.PARENT), edge.NAME);
    }
  }
}

export async function readStep14Fixtures(db, tables, proof) {
  const expected = evidence(proof);
  assert.deepEqual([...tables].sort(), Object.keys(expected).sort());
  const inventory = new Map();
  for (const table of tables) {
    try {
      const [joins, projection, known] = expected[table];
      const rows = await db.rows(
        `SELECT ROWIDTOCHAR(f.ROWID) AS RID,${projection} FROM ${table} f ${joins}`,
      );
      const identified = rows.map(({ RID, ...data }) => ({ id: RID, values: Object.values(data) }));
      const sorted = (values) => values.map((row) => JSON.stringify(row)).sort();
      assert.deepEqual(sorted(identified.map(({ values }) => values)), sorted(known));
      assert.equal(await db.count(table), rows.length);
      inventory.set(table, identified.map(({ id }) => id).sort());
    } catch (error) {
      throw Object.assign(new Error('Step 14 fixture proof failed.', { cause: error }), {
        fixtureTable: table,
        errorNum: error?.errorNum,
      });
    }
  }
  return inventory;
}

export async function deleteStep14Fixtures(db, inventory) {
  for (const [table, ids] of inventory) {
    const binds = Object.fromEntries(ids.map((id, i) => ['rid' + i, id]));
    const matches = Object.keys(binds)
      .map((bind) => `CHARTOROWID(:${bind})`)
      .join(',');
    const result = await db.execute(`DELETE FROM ${table} WHERE ROWID IN (${matches})`, binds);
    assert.equal(result.rowsAffected, ids.length);
  }
}
