import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UnauthorizedException } from '@nestjs/common';
import { TokenService } from '../src/modules/auth/services/token.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { RoleType } from '@edunexus/shared';

describe('TokenService', () => {
  let tokenService: TokenService;
  let jwtService: JwtService;
  let configService: ConfigService;
  let prisma: PrismaService;

  beforeEach(() => {
    jwtService = {
      signAsync: vi.fn().mockResolvedValue('mocked.jwt.access-token'),
      verifyAsync: vi.fn(),
    } as unknown as JwtService;

    configService = {
      get: vi.fn().mockReturnValue('test-jwt-secret'),
    } as unknown as ConfigService;

    prisma = {
      session: {
        create: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
      },
      user: {
        findUnique: vi.fn(),
      },
    } as unknown as PrismaService;

    tokenService = new TokenService(jwtService, configService, prisma);
  });

  describe('generateTokenPair', () => {
    it('should generate an access token with 15m expiration and payload { sub, schoolId, roles }', async () => {
      const user = { id: 'usr-001', schoolId: 'sch-001' };
      const roles = [RoleType.TEACHER];

      (prisma.session.create as any).mockResolvedValue({ id: 'sess-001' });

      const result = await tokenService.generateTokenPair(user, roles, '127.0.0.1', 'Mozilla/5.0');

      expect(jwtService.signAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          sub: 'usr-001',
          schoolId: 'sch-001',
          roles: [RoleType.TEACHER],
        }),
        expect.objectContaining({
          secret: 'test-jwt-secret',
          expiresIn: '15m',
        }),
      );

      expect(result.accessToken).toBe('mocked.jwt.access-token');
      expect(result.refreshToken).toBeDefined();
      expect(result.refreshToken.length).toBeGreaterThan(40);

      expect(prisma.session.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: 'usr-001',
          refreshToken: tokenService.hashRefreshToken(result.refreshToken),
          userAgent: 'Mozilla/5.0',
          ipAddress: '127.0.0.1',
          isRevoked: false,
        }),
      });
    });

    it('should use SUPER_ADMIN_GLOBAL for global super admins with null schoolId', async () => {
      const user = { id: 'usr-super', schoolId: null };
      const roles = [RoleType.SUPER_ADMIN];

      (prisma.session.create as any).mockResolvedValue({ id: 'sess-002' });

      await tokenService.generateTokenPair(user, roles);

      expect(jwtService.signAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          schoolId: 'SUPER_ADMIN_GLOBAL',
          roles: [RoleType.SUPER_ADMIN],
        }),
        expect.anything(),
      );
    });
  });

  describe('rotateRefreshToken', () => {
    it('should rotate token, revoking the old session and returning a new pair', async () => {
      const rawToken = 'valid-active-refresh-token';
      const hashed = tokenService.hashRefreshToken(rawToken);

      const mockSession = {
        id: 'sess-001',
        userId: 'usr-001',
        refreshToken: hashed,
        isRevoked: false,
        expiresAt: new Date(Date.now() + 1000000),
        user: {
          id: 'usr-001',
          schoolId: 'sch-001',
          isActive: true,
          userRoles: [{ role: RoleType.TEACHER }],
        },
      };

      (prisma.session.findUnique as any).mockResolvedValue(mockSession);
      (prisma.session.update as any).mockResolvedValue({});
      (prisma.session.create as any).mockResolvedValue({ id: 'sess-002' });

      const newTokens = await tokenService.rotateRefreshToken(rawToken, '127.0.0.1', 'Mobile App');

      // Old session invalidated
      expect(prisma.session.update).toHaveBeenCalledWith({
        where: { id: 'sess-001' },
        data: { isRevoked: true },
      });

      // New pair returned
      expect(newTokens.accessToken).toBe('mocked.jwt.access-token');
      expect(newTokens.refreshToken).toBeDefined();
      expect(newTokens.refreshToken).not.toBe(rawToken);
    });

    it('should detect TOKEN REPLAY ATTACK: when an already-revoked token is used, revoke all user sessions and throw', async () => {
      const replayedToken = 'stolen-or-replayed-token';
      const hashed = tokenService.hashRefreshToken(replayedToken);

      const revokedSession = {
        id: 'sess-compromised',
        userId: 'usr-victim-001',
        refreshToken: hashed,
        isRevoked: true, // ALREADY REVOKED!
        expiresAt: new Date(Date.now() + 1000000),
      };

      (prisma.session.findUnique as any).mockResolvedValue(revokedSession);

      await expect(tokenService.rotateRefreshToken(replayedToken)).rejects.toThrow(
        /Security Alert: Refresh token reuse detected/,
      );

      // Entire session family invalidated
      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { userId: 'usr-victim-001' },
        data: { isRevoked: true },
      });
    });

    it('should reject non-existent refresh tokens', async () => {
      (prisma.session.findUnique as any).mockResolvedValue(null);

      await expect(tokenService.rotateRefreshToken('unknown-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should reject expired refresh tokens and revoke them', async () => {
      const expiredSession = {
        id: 'sess-expired',
        userId: 'usr-001',
        isRevoked: false,
        expiresAt: new Date(Date.now() - 10000), // In the past
      };

      (prisma.session.findUnique as any).mockResolvedValue(expiredSession);

      await expect(tokenService.rotateRefreshToken('expired-token')).rejects.toThrow(
        /Refresh token has expired/,
      );

      expect(prisma.session.update).toHaveBeenCalledWith({
        where: { id: 'sess-expired' },
        data: { isRevoked: true },
      });
    });
  });

  describe('logout & revokeSession', () => {
    it('should revoke a single session by refresh token', async () => {
      await tokenService.revokeSession('token-to-revoke');
      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { refreshToken: tokenService.hashRefreshToken('token-to-revoke') },
        data: { isRevoked: true },
      });
    });

    it('should revoke all user sessions', async () => {
      await tokenService.revokeAllUserSessions('usr-001');
      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { userId: 'usr-001' },
        data: { isRevoked: true },
      });
    });
  });
});
