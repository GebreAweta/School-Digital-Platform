import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsEnum,
  IsArray,
  ArrayNotEmpty,
  MinLength,
  MaxLength,
  Matches,
  IsBoolean,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoleType } from '@edunexus/shared';

export class CreateUserDto {
  @ApiProperty({
    example: 'almaz.k',
    description: 'Unique username (alphanumeric, lowercase recommended)',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9._-]+$/, {
    message: 'Username may only contain letters, numbers, dots, hyphens, and underscores',
  })
  username!: string;

  @ApiPropertyOptional({
    example: 'almaz.k@edunexus.et',
    description: 'User email address',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    example: '+251911334455',
    description: 'Ethiopian mobile phone number (+2519... or 09...)',
  })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile number (+2519... or 09...)',
  })
  phoneNumber?: string;

  @ApiProperty({
    example: 'SecurePassword123!',
    description: 'Initial plaintext password (minimum 8 characters, hashed with Argon2id)',
  })
  @IsString()
  @MinLength(8)
  @IsNotEmpty()
  password!: string;

  @ApiPropertyOptional({
    example: 'sch-001',
    description: 'School tenant ID (permitted only for SUPER_ADMIN; for others, ignored and inferred from token context)',
  })
  @IsString()
  @IsOptional()
  schoolId?: string;

  @ApiProperty({
    enum: RoleType,
    isArray: true,
    example: [RoleType.TEACHER],
    description: 'List of roles assigned to the user',
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(RoleType, { each: true })
  roles!: RoleType[];

  @ApiPropertyOptional({
    example: true,
    default: true,
    description: 'Initial account status',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
