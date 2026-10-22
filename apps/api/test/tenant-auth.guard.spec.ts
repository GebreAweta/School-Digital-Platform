import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UnauthorizedException, ForbiddenException, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { TenantAuthGuard } from '../src/common/guards/tenant-auth.guard';
import { RoleType } from '@edunexus/shared';

describe('TenantAuthGuard', () => {
  let guard: TenantAuthGuard;
  let reflector: Reflector;
  let jwtService: JwtService;
  let configService: ConfigService;

  beforeEach(() => {
    reflector = {
      getAllAndOverride: vi.fn(),
    } as unknown as Reflector;

    jwtService = {
      verifyAsync: vi.fn(),
    } as unknown as JwtService;

    configService = {
      get: vi.fn().mockReturnValue('test-jwt-secret'),
    } as unknown as ConfigService;

    guard = new TenantAuthGuard(reflector, jwtService, configService);
  });

  function createMockExecutionContext(headers: any = {}, query: any = {}, body: any = {}): ExecutionContext {
    const request = {
      headers,
      query,
      body,
      user: undefined,
      tenantContext: undefined,
    };

    return {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;
  }

  it('should allow access without token if route is decorated with @Public()', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(true);

    const context = createMockExecutionContext();
    const result = await guard.canActivate(context);

    expect(result).toBe(true);
    expect(jwtService.verifyAsync).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException if Authorization header is missing', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);

    const context = createMockExecutionContext({});
    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException if Authorization header is not Bearer token', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);

    const context = createMockExecutionContext({ authorization: 'Basic dXNlcjpwYXNz' });
    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException with AUTH_TOKEN_EXPIRED when JWT has expired', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);
    const expiredError = new Error('jwt expired');
    expiredError.name = 'TokenExpiredError';
    (jwtService.verifyAsync as any).mockRejectedValue(expiredError);

    const context = createMockExecutionContext({ authorization: 'Bearer expired.token.jwt' });

    await expect(guard.canActivate(context)).rejects.toMatchObject({
      response: {
        code: 'AUTH_TOKEN_EXPIRED',
      },
    });
  });

  it('should correctly authenticate valid token and populate user and tenantContext', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);
    (jwtService.verifyAsync as any).mockResolvedValue({
      sub: 'usr-123',
      schoolId: 'sch-eth-001',
      roles: [RoleType.TEACHER],
      jti: 'jwt-unique-id',
    });

    const context = createMockExecutionContext({ authorization: 'Bearer valid.jwt.token' });
    const result = await guard.canActivate(context);

    expect(result).toBe(true);
    const req = context.switchToHttp().getRequest();
    expect(req.user).toEqual({
      userId: 'usr-123',
      sub: 'usr-123',
      schoolId: 'sch-eth-001',
      roles: [RoleType.TEACHER],
      jti: 'jwt-unique-id',
    });
    expect(req.tenantContext).toEqual({
      schoolId: 'sch-eth-001',
      userId: 'usr-123',
      roles: [RoleType.TEACHER],
    });
  });

  it('SECURITY DIRECTIVE: strictly reject any client-supplied schoolId in query/body for non-SUPER_ADMIN users', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);
    (jwtService.verifyAsync as any).mockResolvedValue({
      sub: 'usr-teacher-1',
      schoolId: 'sch-legitimate-001',
      roles: [RoleType.TEACHER],
    });

    // Malicious caller attempting IDOR / tenant boundary bypass by injecting schoolId in query
    const contextWithQueryTamper = createMockExecutionContext(
      { authorization: 'Bearer valid.token' },
      { schoolId: 'sch-target-victim-002' },
      {},
    );

    await expect(guard.canActivate(contextWithQueryTamper)).rejects.toMatchObject({
      response: {
        code: 'TENANT_FORBIDDEN',
        message: expect.stringContaining('Client-supplied schoolId is prohibited'),
      },
    });

    // Malicious caller attempting IDOR / tenant boundary bypass by injecting schoolId in body
    const contextWithBodyTamper = createMockExecutionContext(
      { authorization: 'Bearer valid.token' },
      {},
      { schoolId: 'sch-target-victim-002' },
    );

    await expect(guard.canActivate(contextWithBodyTamper)).rejects.toMatchObject({
      response: {
        code: 'TENANT_FORBIDDEN',
      },
    });
  });

  it('SUPER_ADMIN exception: allow SUPER_ADMIN to switch or specify tenant context via query/body', async () => {
    (reflector.getAllAndOverride as any).mockReturnValue(false);
    (jwtService.verifyAsync as any).mockResolvedValue({
      sub: 'usr-superadmin',
      schoolId: 'SUPER_ADMIN_GLOBAL',
      roles: [RoleType.SUPER_ADMIN],
    });

    const context = createMockExecutionContext(
      { authorization: 'Bearer superadmin.token' },
      { schoolId: 'sch-target-005' },
    );

    const result = await guard.canActivate(context);
    expect(result).toBe(true);

    const req = context.switchToHttp().getRequest();
    expect(req.tenantContext.schoolId).toBe('sch-target-005');
  });
});
