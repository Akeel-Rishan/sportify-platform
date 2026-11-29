import { SetMetadata } from '@nestjs/common';
import { validateRequirement, type PermissionRequirement } from './permissions.js';
import type { SubscriptionOperation } from './subscription-access.js';

type SimplePolicy = 'infrastructure' | 'public-auth' | 'public-dashboard' | 'account' | 'platform';
export type RoutePolicy =
  | { readonly kind: SimplePolicy }
  | { readonly kind: 'public-website'; readonly subscription?: 'new-public-booking' }
  | {
      readonly kind: 'tenant';
      readonly scope: 'tenant' | 'branch';
      readonly access: PermissionRequirement;
      readonly subscription?: Exclude<SubscriptionOperation, 'new-public-booking'>;
    };
const policyKey = Symbol('sportify.route-policy');

export function RouteAccess(policy: RoutePolicy): MethodDecorator {
  if (policy.kind === 'tenant') {
    validateRequirement(policy.access);
    const access = Object.freeze({
      ...policy.access,
      codes: Object.freeze([...policy.access.codes]),
    });
    return SetMetadata(policyKey, Object.freeze({ ...policy, access }));
  }
  return SetMetadata(policyKey, Object.freeze({ ...policy }));
}

export function routePolicy(handler: object): RoutePolicy | undefined {
  return Reflect.getOwnMetadata(policyKey, handler) as RoutePolicy | undefined;
}
