import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RoleType } from '@edunexus/shared';
import { ROLES_KEY } from '../constants/security.constants';
import { AuthenticatedUser } from '../interfaces/authenticated-user.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<RoleType[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no roles specified, endpoint does not require specific role authorization
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as AuthenticatedUser | undefined;

    if (!user || !user.roles || !Array.isArray(user.roles)) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'User authentication context or roles missing',
      });
    }

    // SUPER_ADMIN has platform-wide superuser privileges across all routes
    if (user.roles.includes(RoleType.SUPER_ADMIN)) {
      return true;
    }

    const hasRequiredRole = requiredRoles.some((role) => user.roles.includes(role));

    if (!hasRequiredRole) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: `User lacks required role. Allowed: [${requiredRoles.join(', ')}], Current: [${user.roles.join(', ')}]`,
      });
    }

    return true;
  }
}
