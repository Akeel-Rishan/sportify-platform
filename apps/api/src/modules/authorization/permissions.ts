import type { SqlConnection } from '@sportify/database';
import { ApplicationError } from '../../common/errors/application-error.js';
import {
  requireTenantContext,
  tenantOwner,
  type MemberContext,
  type TenantOwner,
} from '../tenancy/tenant-context.js';

// The D-30 allowlist is also the current tenant action vocabulary. The
// reserved catalog code subscription.manage is outside tenant authorization.
export const ownerPermissions = Object.freeze([
  'business.read',
  'business.manage',
  'location.read',
  'location.manage',
  'resource.read',
  'resource.manage',
  'booking.read',
  'booking.create',
  'booking.cancel',
  'booking.manage',
  'payment.read',
  'payment.record',
  'payment.refund',
  'staff.manage',
  'report.read',
  'website.manage',
  'subscription.read',
  'customer.read',
  'customer.manage',
] as const);
export type Permission = (typeof ownerPermissions)[number];
export interface PermissionRequirement {
  readonly mode: 'all' | 'any';
  readonly codes: readonly Permission[];
}
export const resourceReadAccess = Object.freeze({
  mode: 'all',
  codes: Object.freeze(['resource.read'] as const),
}) satisfies PermissionRequirement;
export const resourceWriteAccess = Object.freeze({
  mode: 'all',
  codes: Object.freeze(['resource.manage'] as const),
}) satisfies PermissionRequirement;
const knownPermissions: ReadonlySet<string> = new Set(ownerPermissions);

export function validateRequirement(requirement: PermissionRequirement): void {
  if (
    !['all', 'any'].includes(requirement.mode) ||
    requirement.codes.length === 0 ||
    !requirement.codes.every((code) => knownPermissions.has(code)) ||
    new Set(requirement.codes).size !== requirement.codes.length
  )
    throw new Error('Invalid tenant permission policy.');
}

function permissionRows(owner: TenantOwner, writing: boolean): string {
  const allowedTenants = writing
    ? "'TRIAL','ACTIVE'"
    : "'PENDING_ONBOARDING','TRIAL','ACTIVE','SUSPENDED'";
  return `FROM ${owner}.TENANTS atn
    JOIN ${owner}.TENANT_USERS am ON am.TENANT_ID = atn.TENANT_ID
    JOIN ${owner}.USERS au ON au.USER_ID = am.USER_ID
    JOIN ${owner}.USER_ROLES ar ON ar.TENANT_ID = am.TENANT_ID AND ar.MEMBERSHIP_ID = am.MEMBERSHIP_ID
    JOIN ${owner}.ROLES rr ON rr.TENANT_ID = ar.TENANT_ID AND rr.ROLE_ID = ar.ROLE_ID
    JOIN ${owner}.ROLE_PERMISSIONS rp ON rp.TENANT_ID = rr.TENANT_ID AND rp.ROLE_ID = rr.ROLE_ID
    JOIN ${owner}.PERMISSIONS pp ON pp.PERMISSION_ID = rp.PERMISSION_ID
    WHERE atn.TENANT_ID = :tenantId AND atn.DELETED_AT_UTC IS NULL
      AND atn.STATUS IN (${allowedTenants})
      AND am.MEMBERSHIP_ID = :membershipId AND am.MEMBERSHIP_STATUS = 'ACTIVE'
      AND au.PUBLIC_ID = :accountPublicId AND au.ACCOUNT_STATUS = 'ACTIVE'
      AND au.EMAIL_VERIFIED_AT_UTC IS NOT NULL AND rr.IS_ACTIVE = 'Y'`;
}

const systemOwner = "rr.ROLE_CODE = 'BUSINESS_OWNER' AND rr.IS_SYSTEM_ROLE = 'Y'";
const branchColumns = {
  resource: 'r.LOCATION_ID',
  location: 'l.LOCATION_ID',
  candidate: 'candidate.LOCATION_ID',
} as const;

export class MembershipPermissions {
  private readonly owner: TenantOwner;
  readonly binds: Readonly<{ tenantId: string; membershipId: string; accountPublicId: string }>;

  constructor(
    private readonly sql: SqlConnection,
    owner: TenantOwner,
    context: MemberContext,
  ) {
    this.owner = tenantOwner(owner);
    const { tenantId, membershipId, accountPublicId } = requireTenantContext(
      context,
      'tenant-member',
      this.owner,
    );
    this.binds = Object.freeze({ tenantId, membershipId, accountPublicId });
  }

  async require(requirement: PermissionRequirement, scope: 'tenant' | 'branch'): Promise<void> {
    validateRequirement(requirement);
    if (scope !== 'tenant' && scope !== 'branch') throw new Error('Invalid permission scope.');
    const { rows } = await this.sql.execute<{ PERMISSION_CODE: string }>(
      `SELECT DISTINCT pp.PERMISSION_CODE ${permissionRows(this.owner, false)}
        ${scope === 'tenant' ? ' AND ' + systemOwner : ''}`,
      this.binds,
    );
    const granted = new Set(rows?.map((row) => row.PERMISSION_CODE));
    const permits = (code: Permission) => granted.has(code);
    const allowed =
      requirement.mode === 'all'
        ? requirement.codes.every(permits)
        : requirement.codes.some(permits);
    if (!allowed) throw new ApplicationError('FORBIDDEN');
  }

  // Every resource statement reapplies the action and location policy at the
  // point of use. An owner scope attaches to this grant, not to other roles.
  branchPredicate(target: keyof typeof branchColumns, write: boolean): string {
    return `EXISTS (SELECT 1 ${permissionRows(this.owner, write)}
      AND pp.PERMISSION_CODE = :requiredPermission
      AND ((${systemOwner}) OR EXISTS (
        SELECT 1 FROM ${this.owner}.STAFF_ASSIGNMENTS sa
        WHERE sa.TENANT_ID = am.TENANT_ID AND sa.MEMBERSHIP_ID = am.MEMBERSHIP_ID
          AND sa.LOCATION_ID = ${branchColumns[target]} AND sa.ASSIGNMENT_STATUS = 'ACTIVE'
          AND sa.ASSIGNED_AT_UTC <= LOCALTIMESTAMP AND sa.ENDED_AT_UTC IS NULL
      )))`;
  }
}
