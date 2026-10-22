import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PasswordHasherService } from './services/password-hasher.service';
import { TokenService } from './services/token.service';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { OwnershipGuard } from '../../common/guards/ownership.guard';

@Global()
@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET', 'edunexus-ethiopia-secure-jwt-secret-key-prod-grade'),
        signOptions: {
          expiresIn: '15m',
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    PasswordHasherService,
    TokenService,
    AuthService,
    TenantAuthGuard,
    RolesGuard,
    OwnershipGuard,
  ],
  exports: [
    PasswordHasherService,
    TokenService,
    AuthService,
    TenantAuthGuard,
    RolesGuard,
    OwnershipGuard,
    JwtModule,
  ],
})
export class AuthModule {}
