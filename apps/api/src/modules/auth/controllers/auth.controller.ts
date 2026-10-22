import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../dtos/login.dto';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { LogoutDto } from '../dtos/logout.dto';
import { LoginResponseDto, RefreshResponseDto, UserSummaryDto } from '../dtos/auth-response.dto';
import { Public } from '../../../common/decorators/public.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../../common/guards/tenant-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /api/v1/auth/login
   * Public login endpoint accepting username, email, or phone number with Argon2id password.
   */
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
  ): Promise<LoginResponseDto> {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.authService.login(dto, ip, userAgent);
  }

  /**
   * POST /api/v1/auth/refresh
   * Public refresh endpoint for JWT token rotation.
   */
  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Body() dto: RefreshTokenDto,
    @Req() req: Request,
  ): Promise<RefreshResponseDto> {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.authService.refresh(dto, ip, userAgent);
  }

  /**
   * POST /api/v1/auth/logout
   * Authenticated logout endpoint to invalidate active session family.
   */
  @UseGuards(TenantAuthGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(
    @CurrentUser('userId') userId: string,
    @Body() dto: LogoutDto,
    @Req() req: Request,
  ): Promise<{ success: boolean; message: string }> {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.authService.logout(userId, dto?.refreshToken, ip, userAgent);
  }

  /**
   * GET /api/v1/auth/me
   * Authenticated profile lookup returning current user identity, active roles, and school tenant.
   */
  @UseGuards(TenantAuthGuard)
  @Get('me')
  async getMe(@CurrentUser('userId') userId: string): Promise<UserSummaryDto> {
    return this.authService.getMe(userId);
  }
}
