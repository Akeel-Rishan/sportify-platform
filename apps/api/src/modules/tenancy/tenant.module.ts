import {
  Inject,
  Injectable,
  Module,
  type CanActivate,
  type DynamicModule,
  type ExecutionContext,
} from '@nestjs/common';
import type { Database } from '@sportify/database';
import type { ApiRequest } from '../../common/middleware/request-context.js';
import { ApplicationError } from '../../common/errors/application-error.js';
import { AccountService } from '../auth/account.service.js';
import { BrowserAuth } from '../auth/browser-security.js';
import {
  TenantResolver,
  type MemberContext,
  type TenantOwner,
  type WebsiteContext,
} from './tenant-context.js';
import { TenantRepositories } from './tenant-repositories.js';
import type { MembershipPermissions } from '../authorization/permissions.js';
import {
  SubscriptionAccess,
  type SubscriptionOperation,
} from '../authorization/subscription-access.js';

const websiteContexts = new WeakMap<ApiRequest, WebsiteContext>();
const memberContexts = new WeakMap<
  ApiRequest,
  { context: MemberContext; permissions: MembershipPermissions }
>();
const subscriptionChecks = new WeakMap<
  ApiRequest,
  (operation: SubscriptionOperation) => Promise<void>
>();

export function requireSubscription(
  request: ApiRequest,
  operation: SubscriptionOperation,
): Promise<void> {
  const check = subscriptionChecks.get(request);
  if (!check) throw new ApplicationError('FORBIDDEN');
  return check(operation);
}

export function websiteScope(request: ApiRequest): WebsiteContext {
  const context = websiteContexts.get(request);
  if (!context) throw new ApplicationError('FORBIDDEN');
  return context;
}

export function memberScope(request: ApiRequest): MemberContext {
  const member = memberContexts.get(request);
  if (!member) throw new ApplicationError('FORBIDDEN');
  return member.context;
}

export function tenantPermissions(request: ApiRequest): MembershipPermissions {
  const member = memberContexts.get(request);
  if (!member) throw new ApplicationError('FORBIDDEN');
  return member.permissions;
}

@Injectable()
export class WebsiteTenantGuard implements CanActivate {
  constructor(
    @Inject(TenantResolver) private readonly resolver: TenantResolver,
    @Inject(SubscriptionAccess) private readonly subscriptions: SubscriptionAccess,
  ) {}

  async canActivate(execution: ExecutionContext): Promise<boolean> {
    const request = execution.switchToHttp().getRequest<ApiRequest>();
    const context = await this.resolver.website(request);
    websiteContexts.set(request, context);
    subscriptionChecks.set(request, (operation) => this.subscriptions.require(context, operation));
    return true;
  }
}

@Injectable()
export class TenantMemberGuard implements CanActivate {
  constructor(
    @Inject(TenantResolver) private readonly resolver: TenantResolver,
    @Inject(TenantRepositories) private readonly repositories: TenantRepositories,
    @Inject(SubscriptionAccess) private readonly subscriptions: SubscriptionAccess,
  ) {}

  async canActivate(execution: ExecutionContext): Promise<boolean> {
    const request = execution.switchToHttp().getRequest<ApiRequest>();
    const context = await this.resolver.member(request);
    memberContexts.set(request, { context, permissions: this.repositories.permissions(context) });
    subscriptionChecks.set(request, (operation) => this.subscriptions.require(context, operation));
    return true;
  }
}

@Module({})
export class TenantModule {
  static register(
    database: Database,
    owner: TenantOwner,
    accountModule?: DynamicModule,
  ): DynamicModule {
    return {
      module: TenantModule,
      imports: accountModule ? [accountModule] : [],
      providers: [
        {
          provide: TenantResolver,
          inject: [
            { token: BrowserAuth, optional: true },
            { token: AccountService, optional: true },
          ],
          useFactory: (browser?: BrowserAuth, accounts?: AccountService) =>
            new TenantResolver(
              database,
              owner,
              browser && accounts ? { browser, accounts } : undefined,
            ),
        },
        { provide: TenantRepositories, useValue: new TenantRepositories(database, owner) },
        { provide: SubscriptionAccess, useValue: new SubscriptionAccess(database, owner) },
        WebsiteTenantGuard,
        TenantMemberGuard,
      ],
      exports: [
        TenantResolver,
        TenantRepositories,
        SubscriptionAccess,
        WebsiteTenantGuard,
        TenantMemberGuard,
      ],
    };
  }
}
