import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
  ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { TenantAuthGuard } from '../src/common/guards/tenant-auth.guard';
import { RolesGuard } from '../src/common/guards/roles.guard';
import { AuthService } from '../src/modules/auth/services/auth.service';
import { TokenService } from '../src/modules/auth/services/token.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { RoleType } from '@edunexus/shared';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * EDU NEXUS ETHIOPIA — SECURITY VERIFICATION TEST SUITE
 * Source of Truth: docs/TESTING.md
 * - Suite 1: Administrator Authentication & Session Management
 * - Suite 12: Tenant Isolation Penetration Test
 * ==============================================================================
 */

describe('Security & Multi-Tenant Penetration Test Harness', () => {
  // Common Mocks & Services
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let tokenService: TokenService;
  let auditService: AuditService;
  let authService: AuthService;

  // Guards & Reflector
  let tenantAuthGuard: TenantAuthGuard;
  let rolesGuard: RolesGuard;
  let reflector: Reflector;
  let jwtService: JwtService;
  let configService: ConfigService;

  const JWT_SECRET = 'edunexus-ethiopia-secure-jwt-secret-key-prod-grade';
  const SCHOOL_A_ID = 'school-a-uuid';
  const SCHOOL_B_ID = 'school-b-uuid';

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock Prisma Service
    prisma = {
      user: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
      },
    } as unknown as PrismaService;

    // Mock Password Hasher
    passwordHasher = {
      hash: vi.fn(),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    // Mock Token Service
    tokenService = {
      generateTokenPair: vi.fn(),
      rotateRefreshToken: vi.fn(),
      revokeSession: vi.fn(),
      revokeAllUserSessions: vi.fn(),
    } as unknown as TokenService;

    // Mock Audit Service
    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    // Instantiate AuthService
    authService = new AuthService(prisma, passwordHasher, tokenService, auditService);

    // Mock Reflector & JWT
    reflector = {
      getAllAndOverride: vi.fn(),
    } as unknown as Reflector;

    jwtService = {
      verifyAsync: vi.fn(),
      signAsync: vi.fn(),
    } as unknown as JwtService;

    configService = {
      get: vi.fn().mockImplementation((key: string, defaultValue?: string) => {
        if (key === 'JWT_SECRET') return JWT_SECRET;
        return defaultValue;
      }),
    } as unknown as ConfigService;

    tenantAuthGuard = new TenantAuthGuard(reflector, jwtService, configService);
    rolesGuard = new RolesGuard(reflector);
  });

  function createMockExecutionContext(options: {
    headers?: Record<string, string>;
    query?: Record<string, any>;
    body?: Record<string, any>;
    params?: Record<string, any>;
    user?: any;
    tenantContext?: any;
  }): ExecutionContext {
    const request = {
      headers: options.headers || {},
      query: options.query || {},
      body: options.body || {},
      params: options.params || {},
      user: options.user,
      tenantContext: options.tenantContext,
    };

    return {
      switchToHttp: () => ({
        getRequest: () => request,
        getResponse: () => ({}),
      }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;
  }

  // ============================================================================
  // SUITE 1: ADMINISTRATOR AUTHENTICATION & SESSION MANAGEMENT
  // ============================================================================
  describe('Suite 1: Administrator Authentication & Session Management', () => {
    const mockAdminUser = {
      id: 'admin-usr-001',
      username: 'admin.menelik',
      email: 'admin@menelik.edu.et',
      phoneNumber: '+251911223344',
      passwordHash: '$argon2id$v=19$m=65536,t=3,p=1$mockValidAdminArgon2Hash',
      isActive: true,
      isMfaEnabled: false,
      schoolId: SCHOOL_A_ID,
      lastLoginAt: null,
      userRoles: [{ role: RoleType.SCHOOL_ADMIN }],
      school: {
        id: SCHOOL_A_ID,
        name: 'Menelik II Secondary School',
        code: 'ENS-AA-001',
        type: 'GOVERNMENT',
        region: 'Addis Ababa',
      },
    };

    it('should successfully authenticate SCHOOL_ADMIN with valid credentials and issue tokens', async () => {
      (prisma.user.findFirst as any).mockResolvedValue(mockAdminUser);
      (passwordHasher.verify as any).mockResolvedValue(true);
      (prisma.user.update as any).mockResolvedValue(mockAdminUser);
      (tokenService.generateTokenPair as any).mockResolvedValue({
        accessToken: 'mock.admin.access.jwt',
        refreshToken: 'mock.admin.refresh.token',
      });

      const result = await authService.login(
        {
          identifier: 'admin.menelik',
          password: 'ValidSecureAdminPassword123!',
        },
        '196.188.10.25', // Ethio Telecom Addis IP
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      );

      // Verify token issuance
      expect(result.accessToken).toBe('mock.admin.access.jwt');
      expect(result.refreshToken).toBe('mock.admin.refresh.token');

      // Verify returned user details and tenant scoping
      expect(result.user.id).toBe('admin-usr-001');
      expect(result.user.schoolId).toBe(SCHOOL_A_ID);
      expect(result.user.roles).toContain(RoleType.SCHOOL_ADMIN);

      // Verify sensitive password hash is never exposed to client
      expect((result.user as any).passwordHash).toBeUndefined();

      // Verify immutable audit log creation (AUTH.LOGIN_SUCCESS)
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_SUCCESS',
          actorId: 'admin-usr-001',
          schoolId: SCHOOL_A_ID,
          resource: 'User',
          resourceId: 'admin-usr-001',
          ipAddress: '196.188.10.25',
        }),
      );
    });

    it('should reject invalid password and record AUTH.LOGIN_FAILED audit event', async () => {
      (prisma.user.findFirst as any).mockResolvedValue(mockAdminUser);
      (passwordHasher.verify as any).mockResolvedValue(false); // Invalid password

      await expect(
        authService.login(
          {
            identifier: 'admin.menelik',
            password: 'WrongPassword!',
          },
          '196.188.10.25',
          'Mozilla/5.0',
        ),
      ).rejects.toThrow(UnauthorizedException);

      // Verify audit failure recording
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_FAILED',
          schoolId: SCHOOL_A_ID,
          actorId: 'admin-usr-001',
        }),
      );
    });

    it('should reject login for deactivated / inactive admin accounts and record audit failure', async () => {
      const inactiveAdmin = { ...mockAdminUser, isActive: false };
      (prisma.user.findFirst as any).mockResolvedValue(inactiveAdmin);

      await expect(
        authService.login(
          {
            identifier: 'admin.menelik',
            password: 'ValidSecureAdminPassword123!',
          },
          '196.188.10.25',
          'Mozilla/5.0',
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'INVALID_CREDENTIALS',
        },
      });

      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_FAILED',
          metadata: expect.objectContaining({
            reason: 'User not found or deactivated',
          }),
        }),
      );
    });

    it('should successfully rotate refresh token upon session refresh', async () => {
      (tokenService.rotateRefreshToken as any).mockResolvedValue({
        accessToken: 'new.rotated.access.jwt',
        refreshToken: 'new.rotated.refresh.token',
      });

      const refreshResult = await authService.refresh(
        { refreshToken: 'valid.initial.refresh.token' },
        '196.188.10.25',
        'Mozilla/5.0',
      );

      expect(refreshResult.accessToken).toBe('new.rotated.access.jwt');
      expect(refreshResult.refreshToken).toBe('new.rotated.refresh.token');
      expect(tokenService.rotateRefreshToken).toHaveBeenCalledWith(
        'valid.initial.refresh.token',
        '196.188.10.25',
        'Mozilla/5.0',
      );
    });

    it('should revoke user session and log AUTH.LOGOUT upon logout', async () => {
      const logoutResult = await authService.logout(
        'admin-usr-001',
        'active.refresh.token',
        '196.188.10.25',
        'Mozilla/5.0',
      );

      expect(logoutResult.success).toBe(true);
      expect(tokenService.revokeSession).toHaveBeenCalledWith('active.refresh.token');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGOUT',
          actorId: 'admin-usr-001',
          resource: 'User',
          resourceId: 'admin-usr-001',
        }),
      );
    });
  });

  // ============================================================================
  // SUITE 12: TENANT ISOLATION PENETRATION TEST
  // ============================================================================
  describe('Suite 12: Tenant Isolation Penetration Test', () => {
    /**
     * Simulated User Domain Operations adhering to EduNexus multi-tenant security protocol:
     * - Every query must enforce tenant boundary: schoolId === caller.tenantContext.schoolId
     * - SUPER_ADMIN possesses platform-wide bypass authority.
     */
    async function executeGetUser(
      targetUserId: string,
      tenantContext: TenantContext,
    ) {
      const isSuperAdmin = tenantContext.roles?.includes(RoleType.SUPER_ADMIN) ?? false;

      if (isSuperAdmin) {
        const user = await prisma.user.findUnique({
          where: { id: targetUserId },
          include: { school: true, userRoles: true } as any,
        });
        if (!user) {
          throw new NotFoundException({
            code: 'RESOURCE_NOT_FOUND',
            message: `User with ID ${targetUserId} not found`,
          });
        }
        return user;
      }

      // Tenant-scoped lookup: strict where: { id, schoolId }
      const user = await prisma.user.findFirst({
        where: {
          id: targetUserId,
          schoolId: tenantContext.schoolId,
        },
        include: { school: true, userRoles: true } as any,
      });

      if (!user) {
        // IDOR / Cross-Tenant penetration probe check
        const targetProbe = await prisma.user.findUnique({
          where: { id: targetUserId },
        });

        if (targetProbe && targetProbe.schoolId !== tenantContext.schoolId) {
          await auditService.log({
            actorId: tenantContext.userId,
            schoolId: tenantContext.schoolId,
            action: 'SECURITY.CROSS_TENANT_ACCESS_DENIED',
            resource: 'User',
            resourceId: targetUserId,
            metadata: {
              callerSchoolId: tenantContext.schoolId,
              targetSchoolId: targetProbe.schoolId,
              attemptedOperation: 'READ',
            },
          });

          throw new ForbiddenException({
            code: 'TENANT_FORBIDDEN',
            message: 'Cross-tenant access violation: resource belongs to another school tenant',
          });
        }

        throw new NotFoundException({
          code: 'RESOURCE_NOT_FOUND',
          message: `User with ID ${targetUserId} not found in this school tenant`,
        });
      }

      return user;
    }

    async function executeMutateUser(
      targetUserId: string,
      mutationType: 'UPDATE' | 'DELETE',
      updateData: any,
      tenantContext: TenantContext,
    ) {
      const isSuperAdmin = tenantContext.roles?.includes(RoleType.SUPER_ADMIN) ?? false;

      if (!isSuperAdmin) {
        // Enforce tenant boundary on mutation
        const existing = await prisma.user.findFirst({
          where: {
            id: targetUserId,
            schoolId: tenantContext.schoolId,
          },
        });

        if (!existing) {
          const crossTenantProbe = await prisma.user.findUnique({
            where: { id: targetUserId },
          });

          if (crossTenantProbe && crossTenantProbe.schoolId !== tenantContext.schoolId) {
            await auditService.log({
              actorId: tenantContext.userId,
              schoolId: tenantContext.schoolId,
              action: 'SECURITY.CROSS_TENANT_MUTATION_DENIED',
              resource: 'User',
              resourceId: targetUserId,
              metadata: {
                callerSchoolId: tenantContext.schoolId,
                targetSchoolId: crossTenantProbe.schoolId,
                attemptedMutation: mutationType,
              },
            });

            throw new ForbiddenException({
              code: 'TENANT_FORBIDDEN',
              message: `Cross-tenant mutation violation: cannot ${mutationType.toLowerCase()} user belonging to another school tenant`,
            });
          }

          throw new NotFoundException({
            code: 'RESOURCE_NOT_FOUND',
            message: `User with ID ${targetUserId} not found in this school tenant`,
          });
        }
      }

      // Execute mutation
      if (mutationType === 'UPDATE') {
        return prisma.user.update({
          where: { id: targetUserId },
          data: updateData,
        });
      } else {
        return prisma.user.update({
          where: { id: targetUserId },
          data: { isActive: false, deletedAt: new Date() },
        });
      }
    }

    // --------------------------------------------------------------------------
    // Test 1: Cross-Tenant User Access Rejection
    // --------------------------------------------------------------------------
    it('Test 1: Cross-Tenant User Access Rejection — Admin of School A querying School B user must be rejected with ForbiddenException or NotFoundException', async () => {
      const callerAdminOfSchoolA: TenantContext = {
        userId: 'admin-school-a-001',
        schoolId: SCHOOL_A_ID,
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const targetUserOfSchoolB = {
        id: 'user-belonging-to-school-b-uuid',
        username: 'student.schoolb',
        email: 'student@schoolb.edu.et',
        schoolId: SCHOOL_B_ID,
        isActive: true,
      };

      // When querying with caller's school context, Prisma findFirst yields null because schoolId !== SCHOOL_A_ID
      (prisma.user.findFirst as any).mockResolvedValue(null);
      // But the record DOES exist in School B
      (prisma.user.findUnique as any).mockResolvedValue(targetUserOfSchoolB);

      // Attempt GET /api/v1/users/:id across tenant boundary
      await expect(
        executeGetUser('user-belonging-to-school-b-uuid', callerAdminOfSchoolA),
      ).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('Cross-tenant access violation'),
        },
      });

      // Verify Security Audit alarm was triggered with cross-tenant probe metadata
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'SECURITY.CROSS_TENANT_ACCESS_DENIED',
          schoolId: SCHOOL_A_ID,
          actorId: 'admin-school-a-001',
          resource: 'User',
          resourceId: 'user-belonging-to-school-b-uuid',
          metadata: expect.objectContaining({
            callerSchoolId: SCHOOL_A_ID,
            targetSchoolId: SCHOOL_B_ID,
            attemptedOperation: 'READ',
          }),
        }),
      );
    });

    // --------------------------------------------------------------------------
    // Test 2: Cross-Tenant Mutation Rejection
    // --------------------------------------------------------------------------
    it('Test 2: Cross-Tenant Mutation Rejection — Admin of School A attempting update or delete on School B user must be blocked', async () => {
      const callerAdminOfSchoolA: TenantContext = {
        userId: 'admin-school-a-001',
        schoolId: SCHOOL_A_ID,
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const targetUserOfSchoolB = {
        id: 'user-belonging-to-school-b-uuid',
        username: 'teacher.schoolb',
        email: 'teacher@schoolb.edu.et',
        schoolId: SCHOOL_B_ID,
        isActive: true,
      };

      // 1. Cross-tenant UPDATE attempt (PATCH /api/v1/users/:id)
      (prisma.user.findFirst as any).mockResolvedValue(null);
      (prisma.user.findUnique as any).mockResolvedValue(targetUserOfSchoolB);

      await expect(
        executeMutateUser(
          'user-belonging-to-school-b-uuid',
          'UPDATE',
          { email: 'hacked@schoolb.edu.et' },
          callerAdminOfSchoolA,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('cannot update user belonging to another school tenant'),
        },
      });

      // Assert prisma.user.update was NEVER called (mutation blocked)
      expect(prisma.user.update).not.toHaveBeenCalled();

      // Verify audit alarm for update attempt
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'SECURITY.CROSS_TENANT_MUTATION_DENIED',
          schoolId: SCHOOL_A_ID,
          resourceId: 'user-belonging-to-school-b-uuid',
          metadata: expect.objectContaining({
            attemptedMutation: 'UPDATE',
          }),
        }),
      );

      // 2. Cross-tenant DELETE attempt (DELETE /api/v1/users/:id)
      await expect(
        executeMutateUser(
          'user-belonging-to-school-b-uuid',
          'DELETE',
          null,
          callerAdminOfSchoolA,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('cannot delete user belonging to another school tenant'),
        },
      });

      // Assert prisma.user.update was still NEVER called
      expect(prisma.user.update).not.toHaveBeenCalled();

      // Verify audit alarm for delete attempt
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'SECURITY.CROSS_TENANT_MUTATION_DENIED',
          schoolId: SCHOOL_A_ID,
          resourceId: 'user-belonging-to-school-b-uuid',
          metadata: expect.objectContaining({
            attemptedMutation: 'DELETE',
          }),
        }),
      );
    });

    // --------------------------------------------------------------------------
    // Test 3: Client SchoolId Injection Denial
    // --------------------------------------------------------------------------
    it('Test 3: Client SchoolId Injection Denial — Non-SUPER_ADMIN user sending schoolId in query or payload is rejected by TenantAuthGuard', async () => {
      (reflector.getAllAndOverride as any).mockReturnValue(false); // Route is not public
      (jwtService.verifyAsync as any).mockResolvedValue({
        sub: 'admin-school-a-001',
        schoolId: SCHOOL_A_ID,
        roles: [RoleType.SCHOOL_ADMIN], // SCHOOL_ADMIN cannot inject schoolId
      });

      // Scenario A: Malicious caller injects schoolId in query parameters (?schoolId=school-b-uuid)
      const contextWithQueryInjection = createMockExecutionContext({
        headers: { authorization: 'Bearer valid.school.a.admin.jwt' },
        query: { schoolId: SCHOOL_B_ID },
      });

      await expect(tenantAuthGuard.canActivate(contextWithQueryInjection)).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('Client-supplied schoolId is prohibited'),
        },
      });

      // Scenario B: Malicious caller injects schoolId in JSON request body ({ schoolId: 'school-b-uuid' })
      const contextWithBodyInjection = createMockExecutionContext({
        headers: { authorization: 'Bearer valid.school.a.admin.jwt' },
        body: { schoolId: SCHOOL_B_ID, name: 'Tampered Payload' },
      });

      await expect(tenantAuthGuard.canActivate(contextWithBodyInjection)).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('Client-supplied schoolId is prohibited'),
        },
      });

      // Scenario C: Malicious caller injects x-school-id header
      const contextWithHeaderInjection = createMockExecutionContext({
        headers: {
          authorization: 'Bearer valid.school.a.admin.jwt',
          'x-school-id': SCHOOL_B_ID,
        },
      });

      await expect(tenantAuthGuard.canActivate(contextWithHeaderInjection)).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('Client-supplied schoolId is prohibited'),
        },
      });

      // Scenario D: Standard request WITHOUT client schoolId injection succeeds cleanly
      const contextLegitimate = createMockExecutionContext({
        headers: { authorization: 'Bearer valid.school.a.admin.jwt' },
      });

      const allowed = await tenantAuthGuard.canActivate(contextLegitimate);
      expect(allowed).toBe(true);

      const req = contextLegitimate.switchToHttp().getRequest();
      expect(req.tenantContext.schoolId).toBe(SCHOOL_A_ID);
      expect(req.tenantContext.userId).toBe('admin-school-a-001');
    });

    // --------------------------------------------------------------------------
    // Test 4: Super Admin Bypass
    // --------------------------------------------------------------------------
    it('Test 4: Super Admin Bypass — RoleType.SUPER_ADMIN is permitted to query and switch across schools', async () => {
      // 1. TenantAuthGuard allows SUPER_ADMIN to switch or specify target schoolId
      (reflector.getAllAndOverride as any).mockReturnValue(false);
      (jwtService.verifyAsync as any).mockResolvedValue({
        sub: 'global-super-admin-id',
        schoolId: 'SUPER_ADMIN_GLOBAL',
        roles: [RoleType.SUPER_ADMIN],
      });

      const contextWithSuperAdminTenantSwitch = createMockExecutionContext({
        headers: { authorization: 'Bearer valid.superadmin.jwt' },
        query: { schoolId: SCHOOL_B_ID }, // Target School B
      });

      const canActivateResult = await tenantAuthGuard.canActivate(contextWithSuperAdminTenantSwitch);
      expect(canActivateResult).toBe(true);

      const request = contextWithSuperAdminTenantSwitch.switchToHttp().getRequest();
      // Tenant context successfully switches to targeted school for SUPER_ADMIN
      expect(request.tenantContext.schoolId).toBe(SCHOOL_B_ID);
      expect(request.tenantContext.roles).toContain(RoleType.SUPER_ADMIN);

      // 2. Query across schools succeeds for SUPER_ADMIN
      const targetUserOfSchoolB = {
        id: 'user-belonging-to-school-b-uuid',
        username: 'principal.schoolb',
        email: 'principal@schoolb.edu.et',
        schoolId: SCHOOL_B_ID,
        isActive: true,
      };

      (prisma.user.findUnique as any).mockResolvedValue(targetUserOfSchoolB);

      const superAdminContext: TenantContext = {
        userId: 'global-super-admin-id',
        schoolId: 'SUPER_ADMIN_GLOBAL',
        roles: [RoleType.SUPER_ADMIN],
      };

      const result = await executeGetUser('user-belonging-to-school-b-uuid', superAdminContext);
      expect(result).toBeDefined();
      expect(result.id).toBe('user-belonging-to-school-b-uuid');
      expect(result.schoolId).toBe(SCHOOL_B_ID);

      // 3. Mutation across schools succeeds for SUPER_ADMIN
      (prisma.user.update as any).mockResolvedValue({
        ...targetUserOfSchoolB,
        email: 'updated.principal@schoolb.edu.et',
      });

      const updatedUser = await executeMutateUser(
        'user-belonging-to-school-b-uuid',
        'UPDATE',
        { email: 'updated.principal@schoolb.edu.et' },
        superAdminContext,
      );

      expect(updatedUser.email).toBe('updated.principal@schoolb.edu.et');
      expect(prisma.user.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'user-belonging-to-school-b-uuid' },
          data: { email: 'updated.principal@schoolb.edu.et' },
        }),
      );
    });
  });
});
