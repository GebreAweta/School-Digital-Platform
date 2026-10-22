import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../src/modules/auth/services/auth.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { TokenService } from '../src/modules/auth/services/token.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { RoleType } from '@edunexus/shared';

describe('AuthService', () => {
  let authService: AuthService;
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let tokenService: TokenService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      user: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
      },
    } as unknown as PrismaService;

    passwordHasher = {
      hash: vi.fn(),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    tokenService = {
      generateTokenPair: vi.fn(),
      rotateRefreshToken: vi.fn(),
      revokeSession: vi.fn(),
      revokeAllUserSessions: vi.fn(),
    } as unknown as TokenService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    authService = new AuthService(prisma, passwordHasher, tokenService, auditService);
  });

  describe('login', () => {
    it('should successfully log in, return token pair and sanitized user, and emit AUTH.LOGIN_SUCCESS audit log', async () => {
      const mockUser = {
        id: 'usr-1',
        username: 'solomon.t',
        email: 'solomon@edunexus.et',
        phoneNumber: '+251911223344',
        passwordHash: '$argon2id$v=19$m=65536,t=3,p=1$mockHash',
        isActive: true,
        isMfaEnabled: false,
        schoolId: 'sch-001',
        lastLoginAt: null,
        userRoles: [{ role: RoleType.TEACHER }],
        school: {
          id: 'sch-001',
          name: 'Menelik II School',
          code: 'ENS-AA-001',
          type: 'GOVERNMENT',
          region: 'Addis Ababa',
        },
      };

      (prisma.user.findFirst as any).mockResolvedValue(mockUser);
      (passwordHasher.verify as any).mockResolvedValue(true);
      (prisma.user.update as any).mockResolvedValue(mockUser);
      (tokenService.generateTokenPair as any).mockResolvedValue({
        accessToken: 'valid.access.token',
        refreshToken: 'valid.refresh.token',
      });

      const response = await authService.login(
        { identifier: 'solomon.t', password: 'ValidPassword123' },
        '192.168.1.100',
        'Mozilla/5.0',
      );

      expect(response.accessToken).toBe('valid.access.token');
      expect(response.refreshToken).toBe('valid.refresh.token');
      expect(response.user.id).toBe('usr-1');
      expect(response.user.roles).toEqual([RoleType.TEACHER]);
      expect((response.user as any).passwordHash).toBeUndefined(); // Never exposed

      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_SUCCESS',
          schoolId: 'sch-001',
          actorId: 'usr-1',
        }),
      );
    });

    it('should reject invalid password and log AUTH.LOGIN_FAILED audit event', async () => {
      const mockUser = {
        id: 'usr-2',
        username: 'almaz.k',
        phoneNumber: '+251922334455',
        passwordHash: '$argon2id$v=19$mockHash',
        isActive: true,
        schoolId: 'sch-001',
        userRoles: [{ role: RoleType.PARENT }],
      };

      (prisma.user.findFirst as any).mockResolvedValue(mockUser);
      (passwordHasher.verify as any).mockResolvedValue(false);

      await expect(
        authService.login({ identifier: 'almaz.k', password: 'WrongPassword!' }, '10.0.0.1', 'curl/7.68.0'),
      ).rejects.toThrow(UnauthorizedException);

      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_FAILED',
          resource: 'User',
          actorId: 'usr-2',
        }),
      );
    });

    it('should reject deactivated or non-existent user and log AUTH.LOGIN_FAILED', async () => {
      (prisma.user.findFirst as any).mockResolvedValue(null);

      await expect(
        authService.login({ identifier: 'nonexistent', password: 'SomePassword123' }),
      ).rejects.toThrow(UnauthorizedException);

      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGIN_FAILED',
        }),
      );
    });
  });

  describe('refresh', () => {
    it('should forward rotation to TokenService', async () => {
      (tokenService.rotateRefreshToken as any).mockResolvedValue({
        accessToken: 'new.access.token',
        refreshToken: 'new.refresh.token',
      });

      const result = await authService.refresh({ refreshToken: 'active-refresh-token' }, '1.2.3.4');
      expect(result.accessToken).toBe('new.access.token');
      expect(tokenService.rotateRefreshToken).toHaveBeenCalledWith('active-refresh-token', '1.2.3.4', undefined);
    });
  });

  describe('logout', () => {
    it('should revoke session and log AUTH.LOGOUT', async () => {
      const res = await authService.logout('usr-1', 'refresh-tok', '1.2.3.4', 'Mozilla/5.0');
      expect(res.success).toBe(true);
      expect(tokenService.revokeSession).toHaveBeenCalledWith('refresh-tok');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'AUTH.LOGOUT',
          actorId: 'usr-1',
        }),
      );
    });
  });

  describe('getMe', () => {
    it('should return user summary without passwordHash or sensitive secrets', async () => {
      const mockUser = {
        id: 'usr-profile',
        username: 'bekele.m',
        email: 'bekele@school.edu.et',
        phoneNumber: '+251933445566',
        passwordHash: '$argon2id$secret',
        mfaSecret: 'SENSITIVE_TOTP_KEY',
        schoolId: 'sch-002',
        isActive: true,
        isMfaEnabled: true,
        lastLoginAt: new Date(),
        userRoles: [{ role: RoleType.PRINCIPAL }],
        school: {
          id: 'sch-002',
          name: 'Bole Preparatory School',
          code: 'ENS-AA-002',
          type: 'PUBLIC',
          region: 'Addis Ababa',
        },
      };

      (prisma.user.findUnique as any).mockResolvedValue(mockUser);

      const me = await authService.getMe('usr-profile');
      expect(me.id).toBe('usr-profile');
      expect(me.roles).toEqual([RoleType.PRINCIPAL]);
      expect((me as any).passwordHash).toBeUndefined();
      expect((me as any).mfaSecret).toBeUndefined();
    });
  });
});
