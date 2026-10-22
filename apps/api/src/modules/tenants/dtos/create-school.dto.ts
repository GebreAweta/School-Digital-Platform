import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsEnum,
  IsInt,
  Min,
  Max,
  Matches,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SchoolType } from '@edunexus/database';

export class CreateSchoolDto {
  @ApiProperty({
    example: 'ENS-AA-001',
    description: 'Unique school code in Ethiopian registry format (uppercase)',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[A-Z0-9-]+$/, {
    message: 'School code must only contain uppercase letters, numbers, and hyphens',
  })
  code!: string;

  @ApiProperty({
    example: 'Menelik II Secondary School',
    description: 'Official school name in English',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    example: 'ዳግማዊ ምኒልክ 2ኛ ደረጃ ትምህርት ቤት',
    description: 'School name in Geez / Amharic Fidel',
  })
  @IsString()
  @IsOptional()
  nameAmharic?: string;

  @ApiPropertyOptional({
    enum: SchoolType,
    default: SchoolType.GOVERNMENT,
    description: 'Type of educational institution',
  })
  @IsEnum(SchoolType)
  @IsOptional()
  type?: SchoolType;

  @ApiProperty({
    example: 'admin@menelik.edu.et',
    description: 'Official school institutional email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    example: '+251911223344',
    description: 'Ethiopian primary contact phone number (+2519... or 09...)',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  phoneNumber!: string;

  @ApiProperty({
    example: 'Addis Ababa',
    description: 'Administrative regional state / chartered city',
  })
  @IsString()
  @IsNotEmpty()
  region!: string;

  @ApiProperty({
    example: 'Arada Sub-City',
    description: 'Sub-city or administrative administrative zone',
  })
  @IsString()
  @IsNotEmpty()
  subCityOrZone!: string;

  @ApiProperty({
    example: 'Woreda 03',
    description: 'Woreda designation',
  })
  @IsString()
  @IsNotEmpty()
  woreda!: string;

  @ApiPropertyOptional({
    example: 'Kebele 09',
    description: 'Kebele designation',
  })
  @IsString()
  @IsOptional()
  kebele?: string;

  @ApiPropertyOptional({
    example: 'https://storage.edunexus.et/logos/ens-aa-001.png',
    description: 'School crest or logo asset URL',
  })
  @IsString()
  @IsOptional()
  logoUrl?: string;

  @ApiPropertyOptional({
    example: 'Excellence in Education and Integrity',
    description: 'School motto',
  })
  @IsString()
  @IsOptional()
  motto?: string;

  @ApiPropertyOptional({
    example: 1941,
    description: 'Gregorian year when the school was established',
  })
  @IsInt()
  @Min(1800)
  @Max(2100)
  @IsOptional()
  establishedYear?: number;

  @ApiPropertyOptional({
    example: { gradingScale: 'standard', attendanceThresholdPercent: 80 },
    description: 'School-level tenant configuration dictionary',
  })
  @IsObject()
  @IsOptional()
  settings?: Record<string, unknown>;
}
