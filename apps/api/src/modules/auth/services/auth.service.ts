import {
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PasswordHasherService } from './password-hasher.service';
import { TokenService } from './token.service';
import { AuditService } from '../../audit/audit.service';
import { LoginDto } from '../dtos/login.dto';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { LoginResponseDto, RefreshResponseDto, UserSummaryDto } from '../dtos/auth-response.dto';
import { RoleType } from '@edunexus/shared';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly tokenService: TokenService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Authenticates a user by username or phone number and Argon2id password.
   * Emits AUTH.LOGIN_SUCCESS or AUTH.LOGIN_FAILED immutable audit logs.
   */
  async login(
    dto: LoginDto,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<LoginResponseDto> {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { username: dto.identifier },
          { phoneNumber: dto.identifier },
          { email: dto.identifier },
        ],
      },
      include: {
        userRoles: true,
        school: {
          select: {
            id: true,
            name: true,
            code: true,
            type: true,
            region: true,
          },
        },
      },
    });

    if (!user || !user.isActive) {
      await this.auditService.log({
        action: 'AUTH.LOGIN_FAILED',
        resource: 'User',
        ipAddress,
        userAgent,
        metadata: { identifier: dto.identifier, reason: 'User not found or deactivated' },
      });

      throw new UnauthorizedException({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid username/phone number or password',
      });
    }

    let isPasswordValid = false;
    try {
      isPasswordValid = await this.passwordHasher.verify(user.passwordHash, dto.password);
    } catch (error) {
      this.logger.warn(`Password verification error for user ${user.id}: ${(error as Error).message}`);
      isPasswordValid = false;
    }

    if (!isPasswordValid) {
      await this.auditService.log({
        schoolId: user.schoolId,
        actorId: user.id,
        action: 'AUTH.LOGIN_FAILED',
        resource: 'User',
        resourceId: user.id,
        ipAddress,
        userAgent,
        metadata: { identifier: dto.identifier, reason: 'Invalid password' },
      });

      throw new UnauthorizedException({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid username/phone number or password',
      });
    }

    // Update lastLoginAt timestamp
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const roles = user.userRoles.map((r) => r.role as RoleType);

    // Generate tokens and persist session
    const tokens = await this.tokenService.generateTokenPair(user, roles, ipAddress, userAgent);

    await this.auditService.log({
      schoolId: user.schoolId,
      actorId: user.id,
      action: 'AUTH.LOGIN_SUCCESS',
      resource: 'User',
      resourceId: user.id,
      ipAddress,
      userAgent,
      metadata: { roles },
    });

    const userSummary: UserSummaryDto = {
      id: user.id,
      username: user.username,
      email: user.email,
      phoneNumber: user.phoneNumber,
      schoolId: user.schoolId,
      roles,
      school: user.school,
      isMfaEnabled: user.isMfaEnabled,
      lastLoginAt: user.lastLoginAt,
    };

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: userSummary,
    };
  }

  /**
   * Rotates a refresh token family.
   */
  async refresh(
    dto: RefreshTokenDto,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<RefreshResponseDto> {
    return this.tokenService.rotateRefreshToken(dto.refreshToken, ipAddress, userAgent);
  }

  /**
   * Revokes an active session or all sessions for a user upon logout.
   */
  async logout(
    userId: string,
    refreshToken?: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<{ success: boolean; message: string }> {
    if (refreshToken) {
      await this.tokenService.revokeSession(refreshToken);
    } else {
      await this.tokenService.revokeAllUserSessions(userId);
    }

    await this.auditService.log({
      actorId: userId,
      action: 'AUTH.LOGOUT',
      resource: 'User',
      resourceId: userId,
      ipAddress,
      userAgent,
    });

    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  /**
   * Returns current user identity, roles, and tenant metadata.
   */
  async getMe(userId: string): Promise<UserSummaryDto> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        userRoles: true,
        school: {
          select: {
            id: true,
            name: true,
            code: true,
            type: true,
            region: true,
          },
        },
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User account not found or deactivated');
    }

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      phoneNumber: user.phoneNumber,
      schoolId: user.schoolId,
      roles: user.userRoles.map((r) => r.role as RoleType),
      school: user.school,
      isMfaEnabled: user.isMfaEnabled,
      lastLoginAt: user.lastLoginAt,
    };
  }
}
