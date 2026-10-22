import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { RoleType } from '@edunexus/shared';
import * as crypto from 'crypto';

export interface TokenPayload {
  sub: string;
  schoolId: string;
  roles: RoleType[];
  jti?: string;
}

export interface GeneratedTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class TokenService {
  private readonly logger = new Logger(TokenService.name);
  private readonly jwtSecret: string;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.jwtSecret = this.configService.get<string>('JWT_SECRET', 'edunexus-ethiopia-secure-jwt-secret-key-prod-grade');
  }

  /**
   * Hashes a refresh token with SHA-256 before database lookup / persistence
   * to ensure tokens at rest cannot be harvested if database is dumped.
   */
  hashRefreshToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  /**
   * Generates a 15-minute access token and a 7-day refresh token,
   * persisting the hashed refresh token into the Session table.
   */
  async generateTokenPair(
    user: { id: string; schoolId?: string | null },
    roles: RoleType[],
    ipAddress?: string,
    userAgent?: string,
  ): Promise<GeneratedTokens> {
    const jti = crypto.randomUUID();
    const effectiveSchoolId = user.schoolId ?? 'SUPER_ADMIN_GLOBAL';

    const payload: TokenPayload = {
      sub: user.id,
      schoolId: effectiveSchoolId,
      roles,
      jti,
    };

    // Access token valid for 15 minutes
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.jwtSecret,
      expiresIn: '15m',
    });

    // Refresh token is 48 cryptographically secure random bytes
    const rawRefreshToken = crypto.randomBytes(48).toString('hex');
    const hashedRefreshToken = this.hashRefreshToken(rawRefreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshToken: hashedRefreshToken,
        userAgent: userAgent ?? null,
        ipAddress: ipAddress ?? null,
        expiresAt,
        isRevoked: false,
      },
    });

    return {
      accessToken,
      refreshToken: rawRefreshToken,
    };
  }

  /**
   * Rotates a refresh token family.
   * Defends against Token Replay Attacks:
   * If a presented token is already revoked, ALL sessions for this user family
   * are immediately invalidated.
   */
  async rotateRefreshToken(
    rawRefreshToken: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<GeneratedTokens> {
    if (!rawRefreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }

    const hashed = this.hashRefreshToken(rawRefreshToken);

    const session = await this.prisma.session.findUnique({
      where: { refreshToken: hashed },
      include: {
        user: {
          include: {
            userRoles: true,
          },
        },
      },
    });

    if (!session) {
      throw new UnauthorizedException('Invalid or unrecognized refresh token');
    }

    // TOKEN REPLAY ATTACK DETECTION:
    // If an already-revoked session token is reused, revoke the entire session family!
    if (session.isRevoked) {
      this.logger.error(
        `SECURITY ALERT: Replay attack detected for userId=${session.userId}. Revoking entire token family.`,
      );

      await this.prisma.session.updateMany({
        where: { userId: session.userId },
        data: { isRevoked: true },
      });

      throw new UnauthorizedException(
        'Security Alert: Refresh token reuse detected. All active sessions have been revoked for your security.',
      );
    }

    // Check expiration
    if (session.expiresAt < new Date()) {
      await this.prisma.session.update({
        where: { id: session.id },
        data: { isRevoked: true },
      });
      throw new UnauthorizedException('Refresh token has expired');
    }

    if (!session.user || !session.user.isActive) {
      throw new UnauthorizedException('User account is inactive or disabled');
    }

    // Invalidate the consumed refresh token (One-time usage / token rotation)
    await this.prisma.session.update({
      where: { id: session.id },
      data: { isRevoked: true },
    });

    const roles = session.user.userRoles.map((r) => r.role as RoleType);

    // Issue brand-new token pair
    return this.generateTokenPair(session.user, roles, ipAddress, userAgent);
  }

  /**
   * Revokes a single session by raw refresh token.
   */
  async revokeSession(rawRefreshToken: string): Promise<void> {
    if (!rawRefreshToken) return;

    const hashed = this.hashRefreshToken(rawRefreshToken);
    await this.prisma.session.updateMany({
      where: { refreshToken: hashed },
      data: { isRevoked: true },
    });
  }

  /**
   * Revokes all active sessions for a user.
   */
  async revokeAllUserSessions(userId: string): Promise<void> {
    await this.prisma.session.updateMany({
      where: { userId },
      data: { isRevoked: true },
    });
  }
}
