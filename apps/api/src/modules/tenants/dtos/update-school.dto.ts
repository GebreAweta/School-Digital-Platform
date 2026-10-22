import {
  IsString,
  IsOptional,
  IsEnum,
  IsInt,
  Min,
  Max,
  Matches,
  IsObject,
  IsBoolean,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { SchoolType } from '@edunexus/database';

export class UpdateSchoolDto {
  @ApiPropertyOptional({
    example: 'Menelik II Secondary School',
    description: 'Updated school name in English',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    example: 'ዳግማዊ ምኒልክ 2ኛ ደረጃ ትምህርት ቤት',
    description: 'Updated school name in Geez / Amharic',
  })
  @IsString()
  @IsOptional()
  nameAmharic?: string;

  @ApiPropertyOptional({
    enum: SchoolType,
    description: 'Type of educational institution',
  })
  @IsEnum(SchoolType)
  @IsOptional()
  type?: SchoolType;

  @ApiPropertyOptional({
    example: '+251911223344',
    description: 'Updated Ethiopian phone number',
  })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  phoneNumber?: string;

  @ApiPropertyOptional({
    example: 'Addis Ababa',
    description: 'Administrative regional state / chartered city',
  })
  @IsString()
  @IsOptional()
  region?: string;

  @ApiPropertyOptional({
    example: 'Arada Sub-City',
    description: 'Sub-city or administrative administrative zone',
  })
  @IsString()
  @IsOptional()
  subCityOrZone?: string;

  @ApiPropertyOptional({
    example: 'Woreda 03',
    description: 'Woreda designation',
  })
  @IsString()
  @IsOptional()
  woreda?: string;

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
    example: true,
    description: 'Active status of the school tenant',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: { gradingScale: 'standard', attendanceThresholdPercent: 80 },
    description: 'Updated school tenant configuration dictionary',
  })
  @IsObject()
  @IsOptional()
  settings?: Record<string, unknown>;
}
