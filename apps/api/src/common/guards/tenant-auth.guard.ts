import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { IS_PUBLIC_KEY } from '../constants/security.constants';
import { AuthenticatedUser } from '../interfaces/authenticated-user.interface';
import { TenantContext } from '../interfaces/tenant-context.interface';
import { RoleType } from '@edunexus/shared';

@Injectable()
export class TenantAuthGuard implements CanActivate {
  private readonly jwtSecret: string;

  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    this.jwtSecret = this.configService.get<string>('JWT_SECRET', 'edunexus-ethiopia-secure-jwt-secret-key-prod-grade');
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. Check if route is marked as @Public()
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers?.authorization || request.headers?.Authorization;

    if (!authHeader || typeof authHeader !== 'string') {
      throw new UnauthorizedException({
        code: 'UNAUTHORIZED',
        message: 'Missing Authorization header',
      });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException({
        code: 'UNAUTHORIZED',
        message: 'Malformed Bearer token in Authorization header',
      });
    }

    // 2. Cryptographic signature and expiration verification
    let payload: { sub: string; schoolId: string; roles: RoleType[]; jti?: string };
    try {
      payload = await this.jwtService.verifyAsync(token, {
        secret: this.jwtSecret,
      });
    } catch (error: any) {
      if (error?.name === 'TokenExpiredError') {
        throw new UnauthorizedException({
          code: 'AUTH_TOKEN_EXPIRED',
          message: 'Access token has expired, refresh required',
        });
      }
      throw new UnauthorizedException({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid or forged authentication token',
      });
    }

    const userId = payload.sub;
    let schoolId = payload.schoolId;
    const roles: RoleType[] = Array.isArray(payload.roles) ? payload.roles : [];

    // 3. Multi-Tenant Isolation Enforcement:
    // Strictly rejects any client-supplied schoolId in query or body unless user role is SUPER_ADMIN
    const clientQuerySchoolId = request.query?.schoolId;
    const clientBodySchoolId = request.body?.schoolId;
    const clientHeaderSchoolId = request.headers?.['x-school-id'];

    const hasClientSuppliedTenant =
      Boolean(clientQuerySchoolId) || Boolean(clientBodySchoolId) || Boolean(clientHeaderSchoolId);
    const isSuperAdmin = roles.includes(RoleType.SUPER_ADMIN);

    if (hasClientSuppliedTenant && !isSuperAdmin) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Client-supplied schoolId is prohibited. Tenant context is derived strictly from authentication token.',
      });
    }

    // SUPER_ADMIN can optionally override tenant context to operate on a target school
    if (isSuperAdmin && hasClientSuppliedTenant) {
      schoolId = (clientQuerySchoolId || clientBodySchoolId || clientHeaderSchoolId) as string;
    }

    // 4. Inject Verified User and Tenant Context into Request Pipeline
    const authenticatedUser: AuthenticatedUser = {
      userId,
      sub: userId,
      schoolId,
      roles,
      jti: payload.jti,
    };

    const tenantContext: TenantContext = {
      schoolId,
      userId,
      roles,
    };

    request.user = authenticatedUser;
    request.tenantContext = tenantContext;

    return true;
  }
}
