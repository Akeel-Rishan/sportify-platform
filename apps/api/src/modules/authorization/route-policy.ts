import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { METHOD_METADATA } from '@nestjs/common/constants';
import { MetadataScanner } from '@nestjs/core';
import { ApplicationError } from '../../common/errors/application-error.js';
import { requestId, type ApiRequest } from '../../common/middleware/request-context.js';
import type { RequestLogger } from '../../common/logging/request-logger.js';
import { accountSession } from '../auth/account.module.js';
import { requestSurface } from '../tenancy/host-boundary.js';
import { requireSubscription, tenantPermissions, websiteScope } from '../tenancy/tenant.module.js';
import { routePolicy, type RoutePolicy } from './route-access.js';

const publicAuth = new Set([
  'GET /api/v1/auth/csrf',
  'HEAD /api/v1/auth/csrf',
  ...[
    'register',
    'verification/resend',
    'verify-email',
    'login',
    'logout',
    'forgot-password',
    'reset-password',
  ].map((route) => 'POST /api/v1/auth/' + route),
]);

export function assertRoutePolicies(
  controllers: Iterable<{ readonly prototype: unknown; readonly name: string }>,
): void {
  const scanner = new MetadataScanner();
  for (const controller of controllers) {
    const prototype = controller.prototype;
    if (typeof prototype !== 'object' || prototype === null) continue;
    for (const name of scanner.getAllMethodNames(prototype)) {
      const handler: unknown = Reflect.get(prototype, name);
      if (
        typeof handler === 'function' &&
        Reflect.hasMetadata(METHOD_METADATA, handler) &&
        !routePolicy(handler)
      )
        throw new Error(`Missing route access policy on ${controller.name}.${name}.`);
    }
  }
}

export class RoutePolicyInterceptor implements NestInterceptor {
  constructor(private readonly logger: RequestLogger) {}

  async intercept(execution: ExecutionContext, next: CallHandler) {
    const request = execution.switchToHttp().getRequest<ApiRequest>();
    const policy = routePolicy(execution.getHandler());
    try {
      await this.enforce(request, policy);
    } catch (error) {
      if (
        error instanceof ApplicationError &&
        (error.code === 'FORBIDDEN' || error.code === 'UNAUTHENTICATED')
      ) {
        this.logger.denied(requestId(request), policy?.kind ?? 'missing', error.code);
      }
      throw error;
    }
    return next.handle();
  }

  private async enforce(request: ApiRequest, policy: RoutePolicy | undefined): Promise<void> {
    const { namespace, surface } = requestSurface(request);
    const path = request.path.toLowerCase().replace(/\/$/, '');
    if (
      !policy ||
      (/^\/api\/v1\/admin(?:\/|$)/.test(path) && policy.kind !== 'platform') ||
      (namespace === 'tenant') !== (policy.kind === 'tenant') ||
      (namespace === 'website') !== (policy.kind === 'public-website')
    )
      throw new ApplicationError('FORBIDDEN');

    switch (policy.kind) {
      case 'infrastructure':
        if (!/^\/api\/v1\/(?:health|ready)\/?$/i.test(request.path))
          throw new ApplicationError('FORBIDDEN');
        return;
      case 'public-auth':
        if (
          (surface !== 'dashboard' && surface !== 'probe') ||
          !publicAuth.has(request.method + ' ' + path)
        )
          throw new ApplicationError('FORBIDDEN');
        return;
      case 'public-dashboard':
        if (surface !== 'dashboard' || /^\/api\/v1\/auth(?:\/|$)/i.test(request.path))
          throw new ApplicationError('FORBIDDEN');
        return;
      case 'account':
        if (surface !== 'dashboard' || !accountSession(request))
          throw new ApplicationError('UNAUTHENTICATED');
        return;
      case 'public-website':
        websiteScope(request);
        if (policy.subscription) await requireSubscription(request, policy.subscription);
        return;
      case 'tenant':
        await tenantPermissions(request).require(policy.access, policy.scope);
        if (policy.subscription) await requireSubscription(request, policy.subscription);
        return;
      case 'platform':
        // No platform HTTP authentication is currently registered.
        throw new ApplicationError('UNAUTHENTICATED');
      default:
        throw new Error('Unknown route access policy.');
    }
  }
}
