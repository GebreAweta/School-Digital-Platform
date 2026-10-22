import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ForbiddenException, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from '../src/common/guards/roles.guard';
import { RoleType } from '@edunexus/shared';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = {
      getAllAndOverride: vi.fn(),
    } as unknown as Reflector;

    guard = new RolesGuard(reflector);
  });

  function createMockExecutionContext(user?: any): ExecutionContext {
    return {
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;
  }

  it('should allow access if route has no @Roles() metadata', () => {
    (reflector.getAllAndOverride as any).mockReturnValue(undefined);

    const context = createMockExecutionContext({ roles: [RoleType.STUDENT] });
    expect(guard.canActivate(context)).toBe(true);
  });

  it('should throw ForbiddenException if user context is missing', () => {
    (reflector.getAllAndOverride as any).mockReturnValue([RoleType.PRINCIPAL]);

    const context = createMockExecutionContext(undefined);
    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });

  it('should allow access if user has one of the required roles', () => {
    (reflector.getAllAndOverride as any).mockReturnValue([RoleType.PRINCIPAL, RoleType.VICE_PRINCIPAL]);

    const context = createMockExecutionContext({ roles: [RoleType.VICE_PRINCIPAL, RoleType.TEACHER] });
    expect(guard.canActivate(context)).toBe(true);
  });

  it('should allow SUPER_ADMIN access to any role-restricted endpoint', () => {
    (reflector.getAllAndOverride as any).mockReturnValue([RoleType.ACCOUNTANT]);

    const context = createMockExecutionContext({ roles: [RoleType.SUPER_ADMIN] });
    expect(guard.canActivate(context)).toBe(true);
  });

  it('should throw ForbiddenException if user lacks all required roles', () => {
    (reflector.getAllAndOverride as any).mockReturnValue([RoleType.ACCOUNTANT, RoleType.SCHOOL_ADMIN]);

    const context = createMockExecutionContext({ roles: [RoleType.STUDENT] });
    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });
});
