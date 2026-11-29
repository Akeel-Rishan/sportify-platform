import type { Database } from '@sportify/database';
import { ApplicationError } from '../../common/errors/application-error.js';
import {
  requireTenantContext,
  tenantOwner,
  type MemberContext,
  type TenantOwner,
  type WebsiteContext,
} from '../tenancy/tenant-context.js';

export interface SubscriptionTerm {
  readonly SUBSCRIPTION_ID: string;
  readonly PLAN_ID: string;
  readonly SUBSCRIPTION_STATUS: string;
  readonly STARTS_AT: string;
  readonly ENDS_AT: string;
  readonly TRIAL_START: string | null;
  readonly TRIAL_END: string | null;
  readonly GRACE_END: string | null;
}

export type TermState =
  | 'missing'
  | 'conflicting'
  | 'invalid'
  | 'scheduled'
  | 'trial'
  | 'active'
  | 'grace'
  | 'past-due'
  | 'expired'
  | 'suspended';
export type SubscriptionOperation =
  | 'new-public-booking'
  | 'staff-operational-write'
  | 'historical-read'
  | 'onboarding'
  | 'renewal-recovery';
type Scope = MemberContext | WebsiteContext;

// Fixed-width UTC text preserves Oracle microseconds and gives exact ordering.
const timestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{6}$/;
function within(now: string, start: string, end: string): boolean {
  return start <= now && now < end;
}

export function evaluateTerm(
  terms: readonly SubscriptionTerm[],
  now: string,
  hasHistory: boolean,
): TermState {
  if (!timestamp.test(now)) return 'invalid';
  if (terms.length === 0) return hasHistory ? 'expired' : 'missing';
  if (terms.length > 1) return 'conflicting';
  const term = terms[0]!;
  const {
    STARTS_AT: start,
    ENDS_AT: end,
    TRIAL_START: trialStart,
    TRIAL_END: trialEnd,
    GRACE_END: graceEnd,
  } = term;
  if (!timestamp.test(start) || !timestamp.test(end) || start >= end) return 'invalid';
  switch (term.SUBSCRIPTION_STATUS) {
    case 'SUSPENDED':
      return 'suspended';
    case 'TRIAL':
      if (
        !trialStart ||
        !trialEnd ||
        !timestamp.test(trialStart) ||
        !timestamp.test(trialEnd) ||
        trialStart < start ||
        trialEnd > end ||
        trialStart >= trialEnd
      )
        return 'invalid';
      return within(now, trialStart, trialEnd)
        ? 'trial'
        : now < trialStart
          ? 'scheduled'
          : 'expired';
    case 'GRACE':
      if (!graceEnd || !timestamp.test(graceEnd) || graceEnd < end) return 'invalid';
      return within(now, end, graceEnd) ? 'grace' : now < end ? 'invalid' : 'expired';
    case 'ACTIVE':
      return within(now, start, end) ? 'active' : now < start ? 'scheduled' : 'expired';
    case 'PAST_DUE':
      return now < start ? 'scheduled' : now < end ? 'past-due' : 'expired';
    case 'SCHEDULED':
      return now < end ? 'scheduled' : 'expired';
    case 'CANCELLED':
    case 'EXPIRED':
      return 'expired';
    default:
      return 'invalid';
  }
}

export function subscriptionRestriction(
  operation: SubscriptionOperation,
  tenantStatus: string,
  state: TermState,
): string | null {
  if (operation === 'historical-read' || operation === 'renewal-recovery') return null;
  if (tenantStatus === 'SUSPENDED') return 'tenant-suspended';
  if (operation === 'onboarding')
    return tenantStatus === 'PENDING_ONBOARDING' ? null : 'onboarding-state';
  // Q-10 is still open for positive commercial admission, including grace,
  // staff writes and what qualifies an active or trial term for booking.
  return ['active', 'trial', 'grace'].includes(state) ? 'commercial-policy-pending' : state;
}

interface EntitlementRow {
  readonly IS_ENABLED: string;
  readonly VALUE_KIND: string;
  readonly LIMIT_VALUE: string | null;
  readonly LIMIT_UNIT: string | null;
}
export type Entitlement =
  | { readonly kind: 'boolean'; readonly enabled: boolean }
  | {
      readonly kind: 'limit';
      readonly enabled: boolean;
      readonly limit: string;
      readonly unit: string;
    };

export function entitlementValue(row: EntitlementRow): Entitlement | null {
  if (row.IS_ENABLED !== 'Y' && row.IS_ENABLED !== 'N') return null;
  const enabled = row.IS_ENABLED === 'Y';
  if (row.VALUE_KIND === 'BOOLEAN' && row.LIMIT_VALUE === null && row.LIMIT_UNIT === null)
    return { kind: 'boolean', enabled };
  if (
    row.VALUE_KIND !== 'LIMIT' ||
    row.LIMIT_VALUE === null ||
    !/^(0|[1-9][0-9]{0,11})$/.test(row.LIMIT_VALUE) ||
    !row.LIMIT_UNIT?.trim()
  )
    return null;
  return { kind: 'limit', enabled, limit: row.LIMIT_VALUE, unit: row.LIMIT_UNIT };
}

// Read-only, uncached service. A feature lookup uses the selected frozen term
// and never joins mutable plan entitlements or payment records.
export class SubscriptionAccess {
  private readonly owner: TenantOwner;
  constructor(
    private readonly db: Database,
    owner: TenantOwner,
    private readonly clock: () => Date = () => new Date(),
  ) {
    this.owner = tenantOwner(owner);
  }

  async state(scope: Scope) {
    const { tenantId } = requireTenantContext(scope, scope?.surface, this.owner);
    const now = this.clock().toISOString().replace(/Z$/, '000');
    const moment = 'TO_TIMESTAMP(:asOfUtc, \'YYYY-MM-DD"T"HH24:MI:SS.FF6\')';
    const format = '\'YYYY-MM-DD"T"HH24:MI:SS.FF6\'';
    const { rows } = await this.db.query<
      SubscriptionTerm & { TENANT_STATUS: string; HAS_HISTORY: string }
    >(
      `SELECT t.STATUS AS TENANT_STATUS, s.SUBSCRIPTION_ID, s.PLAN_ID, s.SUBSCRIPTION_STATUS,
        TO_CHAR(s.STARTS_AT_UTC, ${format}) AS STARTS_AT, TO_CHAR(s.ENDS_AT_UTC, ${format}) AS ENDS_AT,
        TO_CHAR(s.TRIAL_STARTS_AT_UTC, ${format}) AS TRIAL_START,
        TO_CHAR(s.TRIAL_ENDS_AT_UTC, ${format}) AS TRIAL_END,
        TO_CHAR(s.GRACE_ENDS_AT_UTC, ${format}) AS GRACE_END,
        CASE WHEN EXISTS (SELECT 1 FROM ${this.owner}.SUBSCRIPTIONS h WHERE h.TENANT_ID = t.TENANT_ID
          AND (h.ENDS_AT_UTC <= ${moment} OR h.SUBSCRIPTION_STATUS IN ('EXPIRED','CANCELLED')))
          THEN 'Y' ELSE 'N' END AS HAS_HISTORY
        FROM ${this.owner}.TENANTS t
        LEFT JOIN ${this.owner}.SUBSCRIPTIONS s ON s.TENANT_ID = t.TENANT_ID
          AND (s.SUBSCRIPTION_STATUS IN ('ACTIVE','TRIAL','GRACE','PAST_DUE','SUSPENDED')
            OR (s.SUBSCRIPTION_STATUS = 'SCHEDULED' AND
              s.STARTS_AT_UTC <= ${moment} AND s.ENDS_AT_UTC > ${moment}))
        WHERE t.TENANT_ID = :tenantId AND t.DELETED_AT_UTC IS NULL AND t.STATUS <> 'CLOSED'
        FETCH FIRST 2 ROWS ONLY`,
      { tenantId, asOfUtc: now },
    );
    const first = rows?.[0];
    if (!first) throw new ApplicationError('NOT_FOUND');
    const terms = rows.filter((row) => row.SUBSCRIPTION_ID !== null);
    const state = evaluateTerm(terms, now, first.HAS_HISTORY === 'Y');
    return {
      tenantStatus: first.TENANT_STATUS,
      state,
      term: terms.length === 1 ? terms[0] : undefined,
    };
  }

  async require(scope: Scope, operation: SubscriptionOperation): Promise<void> {
    requireTenantContext(scope, scope?.surface, this.owner);
    if (scope?.surface === 'tenant-website' && operation !== 'new-public-booking')
      throw new ApplicationError('FORBIDDEN');
    if (operation === 'historical-read' || operation === 'renewal-recovery') return;
    const { tenantStatus, state } = await this.state(scope);
    if (subscriptionRestriction(operation, tenantStatus, state) !== null)
      throw new ApplicationError('FORBIDDEN');
  }

  async feature(scope: MemberContext, code: string): Promise<Entitlement | null> {
    const { tenantId } = requireTenantContext(scope, 'tenant-member', this.owner);
    if (typeof code !== 'string' || code.length === 0 || code.length > 80)
      throw new ApplicationError('BAD_REQUEST');
    const { state, term } = await this.state(scope);
    if (!term || (state !== 'trial' && state !== 'active')) return null;
    const { rows } = await this.db.query<EntitlementRow>(
      `SELECT IS_ENABLED, VALUE_KIND, LIMIT_VALUE, LIMIT_UNIT
        FROM ${this.owner}.SUBSCRIPTION_FEATURE_SNAPSHOTS
        WHERE TENANT_ID = :tenantId AND SUBSCRIPTION_ID = :termId AND FEATURE_CODE = :featureCode`,
      { tenantId, termId: term.SUBSCRIPTION_ID, featureCode: code },
    );
    const row = rows?.[0];
    return row ? entitlementValue(row) : null;
  }
}
