import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  Matches,
  IsBoolean,
  IsEnum,
  IsArray,
  ArrayNotEmpty,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoleType } from '@edunexus/shared';

export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'almaz.updated@edunexus.et',
    description: 'Updated email address',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    example: '+251911334499',
    description: 'Updated Ethiopian mobile number',
  })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile number (+2519... or 09...)',
  })
  phoneNumber?: string;

  @ApiPropertyOptional({
    example: 'NewSecurePassword123!',
    description: 'Updated password (hashed using Argon2id)',
  })
  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Active status of the user account',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class AssignRolesDto {
  @ApiProperty({
    enum: RoleType,
    isArray: true,
    example: [RoleType.TEACHER, RoleType.CLASS_TEACHER],
    description: 'List of roles to assign to the target user',
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(RoleType, { each: true })
  roles!: RoleType[];
}

export class QueryUsersDto {
  @ApiPropertyOptional({
    example: 1,
    default: 1,
    description: 'Page number for pagination',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    example: 20,
    default: 20,
    description: 'Items per page',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @ApiPropertyOptional({
    enum: RoleType,
    description: 'Filter users by assigned role',
  })
  @IsOptional()
  @IsEnum(RoleType)
  role?: RoleType;

  @ApiPropertyOptional({
    example: 'almaz',
    description: 'Search string for username, email, or phone number',
  })
  @IsOptional()
  @IsString()
  query?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Filter by active status',
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return undefined;
  })
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: 'sch-001',
    description: 'Optional tenant filter (allowed only for SUPER_ADMIN)',
  })
  @IsOptional()
  @IsString()
  schoolId?: string;
}
