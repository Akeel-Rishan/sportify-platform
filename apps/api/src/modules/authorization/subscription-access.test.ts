import { describe, expect, it } from 'vitest';
import {
  entitlementValue,
  evaluateTerm,
  subscriptionRestriction,
  type SubscriptionTerm,
} from './subscription-access.js';
import { validateRequirement } from './permissions.js';

const utc = (day: string) => `2026-11-${day}T00:00:00.000000`;
const base: SubscriptionTerm = {
  SUBSCRIPTION_ID: '11',
  PLAN_ID: '22',
  SUBSCRIPTION_STATUS: 'ACTIVE',
  STARTS_AT: utc('01'),
  ENDS_AT: utc('21'),
  TRIAL_START: null,
  TRIAL_END: null,
  GRACE_END: null,
};

describe('authorization policy', () => {
  it('fails closed on empty, duplicate, unknown or platform permission requirements', () => {
    expect(() => validateRequirement({ mode: 'all', codes: [] })).toThrow();
    expect(() =>
      validateRequirement({ mode: 'any', codes: ['resource.read', 'resource.read'] }),
    ).toThrow();
    expect(() =>
      validateRequirement({ mode: 'all', codes: ['platform.admin' as never] }),
    ).toThrow();
    expect(() =>
      validateRequirement({ mode: 'all', codes: ['subscription.manage' as never] }),
    ).toThrow();
  });
});

describe('subscription term access', () => {
  it('evaluates exact half-open UTC boundaries for terms and trials', () => {
    expect(evaluateTerm([base], utc('01'), false)).toBe('active');
    expect(evaluateTerm([base], '2026-11-20T23:59:59.999999', false)).toBe('active');
    expect(evaluateTerm([base], utc('21'), false)).toBe('expired');
    const trial = {
      ...base,
      SUBSCRIPTION_STATUS: 'TRIAL',
      TRIAL_START: utc('02'),
      TRIAL_END: utc('10'),
    };
    expect(evaluateTerm([trial], utc('01'), false)).toBe('scheduled');
    expect(evaluateTerm([trial], utc('02'), false)).toBe('trial');
    expect(evaluateTerm([trial], utc('10'), false)).toBe('expired');
    expect(evaluateTerm([{ ...trial, TRIAL_END: null }], utc('03'), false)).toBe('invalid');
  });

  it('distinguishes grace, malformed periods, suspended tenants and conflicting terms', () => {
    const grace = { ...base, SUBSCRIPTION_STATUS: 'GRACE', GRACE_END: utc('25') };
    expect(evaluateTerm([grace], utc('21'), false)).toBe('grace');
    expect(evaluateTerm([grace], utc('25'), false)).toBe('expired');
    expect(evaluateTerm([grace], utc('18'), false)).toBe('invalid');
    expect(evaluateTerm([{ ...base, SUBSCRIPTION_STATUS: 'PAST_DUE' }], utc('18'), false)).toBe(
      'past-due',
    );
    expect(evaluateTerm([{ ...base, SUBSCRIPTION_STATUS: 'SUSPENDED' }], utc('18'), false)).toBe(
      'suspended',
    );
    expect(evaluateTerm([base, grace], utc('18'), false)).toBe('conflicting');
    expect(evaluateTerm([], utc('18'), true)).toBe('expired');
    expect(evaluateTerm([], utc('18'), false)).toBe('missing');
    expect(subscriptionRestriction('new-public-booking', 'SUSPENDED', 'active')).toBe(
      'tenant-suspended',
    );
  });

  it('keeps the subscription layer out of approved recovery and historical access', () => {
    expect(subscriptionRestriction('historical-read', 'SUSPENDED', 'conflicting')).toBeNull();
    expect(subscriptionRestriction('renewal-recovery', 'ACTIVE', 'missing')).toBeNull();
    expect(subscriptionRestriction('onboarding', 'PENDING_ONBOARDING', 'missing')).toBeNull();
    expect(subscriptionRestriction('onboarding', 'ACTIVE', 'active')).toBe('onboarding-state');
    expect(subscriptionRestriction('new-public-booking', 'ACTIVE', 'grace')).toBe(
      'commercial-policy-pending',
    );
    expect(subscriptionRestriction('staff-operational-write', 'ACTIVE', 'active')).toBe(
      'commercial-policy-pending',
    );
  });

  it('fails closed on malformed terms and treats terminal terms as expired', () => {
    expect(evaluateTerm([base], '2026-11-20', false)).toBe('invalid');
    expect(evaluateTerm([{ ...base, STARTS_AT: base.ENDS_AT }], utc('03'), false)).toBe('invalid');
    expect(evaluateTerm([{ ...base, SUBSCRIPTION_STATUS: 'UNKNOWN' }], utc('03'), false)).toBe(
      'invalid',
    );
    for (const status of ['CANCELLED', 'EXPIRED']) {
      const state = evaluateTerm([{ ...base, SUBSCRIPTION_STATUS: status }], utc('03'), false);
      expect(state).toBe('expired');
      expect(subscriptionRestriction('staff-operational-write', 'ACTIVE', state)).toBe('expired');
    }
  });

  it('reads explicit boolean and numeric snapshots without inferring unlimited quotas', () => {
    expect(
      entitlementValue({
        IS_ENABLED: 'N',
        VALUE_KIND: 'BOOLEAN',
        LIMIT_VALUE: null,
        LIMIT_UNIT: null,
      }),
    ).toEqual({ kind: 'boolean', enabled: false });
    const finite = { IS_ENABLED: 'Y', VALUE_KIND: 'LIMIT', LIMIT_VALUE: '0', LIMIT_UNIT: 'branch' };
    expect(entitlementValue(finite)).toEqual({
      kind: 'limit',
      enabled: true,
      limit: '0',
      unit: 'branch',
    });
    expect(entitlementValue({ ...finite, LIMIT_VALUE: null })).toBeNull();
    expect(entitlementValue({ ...finite, LIMIT_VALUE: '-1' })).toBeNull();
    expect(entitlementValue({ ...finite, VALUE_KIND: 'UNLIMITED' })).toBeNull();
  });
});
