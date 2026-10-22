import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsDateString,
  IsBoolean,
  IsOptional,
  IsEnum,
  IsArray,
  ValidateNested,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TermStatus } from '@edunexus/database';

export class CreateTermDto {
  @ApiProperty({
    example: 'Semester 1',
    description: 'Name of the academic term',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 1,
    description: 'Term sequence number (1 or 2 for Ethiopian secondary schools)',
  })
  @IsInt()
  @Min(1)
  @Max(4)
  termNumber!: number;

  @ApiProperty({
    example: '2024-09-11',
    description: 'Gregorian start date for the term (YYYY-MM-DD)',
  })
  @IsDateString()
  startDate!: string;

  @ApiProperty({
    example: '2025-01-24',
    description: 'Gregorian end date for the term (YYYY-MM-DD)',
  })
  @IsDateString()
  endDate!: string;

  @ApiPropertyOptional({
    enum: TermStatus,
    default: TermStatus.UPCOMING,
    description: 'Initial status of the term',
  })
  @IsEnum(TermStatus)
  @IsOptional()
  status?: TermStatus;
}

export class CreateAcademicYearDto {
  @ApiProperty({
    example: '2017 E.C. (2024-2025 G.C.)',
    description: 'Display name combining Ethiopian calendar year and Gregorian span',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 2017,
    description: 'Ethiopian calendar year (e.g., 2017 E.C.)',
  })
  @IsInt()
  @Min(1900)
  @Max(2200)
  ethiopianYear!: number;

  @ApiProperty({
    example: '2024-09-11',
    description: 'Gregorian start date of the academic year (Meskerem 1 equivalent)',
  })
  @IsDateString()
  gregorianStart!: string;

  @ApiProperty({
    example: '2025-07-07',
    description: 'Gregorian end date of the academic year (Sene 30 equivalent)',
  })
  @IsDateString()
  gregorianEnd!: string;

  @ApiPropertyOptional({
    example: true,
    default: false,
    description: 'Designates this academic year as currently active for registration & grading',
  })
  @IsBoolean()
  @IsOptional()
  isCurrent?: boolean;

  @ApiPropertyOptional({
    type: [CreateTermDto],
    description: 'Optional custom terms (if omitted, standard Semester 1 & Semester 2 are auto-generated)',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTermDto)
  @IsOptional()
  terms?: CreateTermDto[];
}
