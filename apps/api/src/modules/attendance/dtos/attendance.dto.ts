import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsDateString,
  IsArray,
  ValidateNested,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AttendanceType, AttendanceStatus } from '@edunexus/database';

export class CreateAttendanceSessionDto {
  @ApiProperty({ example: 'sec-10a-uuid', description: 'ID of the classroom section' })
  @IsString()
  @IsNotEmpty()
  sectionId!: string;

  @ApiPropertyOptional({ enum: AttendanceType, default: AttendanceType.DAILY_SECTION })
  @IsEnum(AttendanceType)
  @IsOptional()
  type?: AttendanceType = AttendanceType.DAILY_SECTION;

  @ApiProperty({ example: '2026-10-22', description: 'Calendar date for roll-call (YYYY-MM-DD)' })
  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @ApiPropertyOptional({ example: 'Morning homeroom roll-call' })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class AttendanceRecordItemDto {
  @ApiProperty({ example: 'stu-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({ enum: AttendanceStatus, example: AttendanceStatus.PRESENT })
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @ApiPropertyOptional({ example: 15, description: 'Minutes arrived late if status is LATE' })
  @IsInt()
  @Min(0)
  @Max(240)
  @IsOptional()
  arrivalMinutesLate?: number;

  @ApiPropertyOptional({ example: 'Excused medical clinic visit' })
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class BulkAttendanceRecordsDto {
  @ApiProperty({ type: [AttendanceRecordItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttendanceRecordItemDto)
  records!: AttendanceRecordItemDto[];
}

export class QueryAttendanceDto {
  @ApiPropertyOptional({ example: 'sec-10a-uuid' })
  @IsString()
  @IsOptional()
  sectionId?: string;

  @ApiPropertyOptional({ example: '2026-10-01' })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ example: '2026-10-31' })
  @IsDateString()
  @IsOptional()
  endDate?: string;

  @ApiPropertyOptional({ enum: AttendanceType })
  @IsEnum(AttendanceType)
  @IsOptional()
  type?: AttendanceType;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({ default: 50 })
  @IsOptional()
  limit?: number;
}

export class RecordTeacherAttendanceDto {
  @ApiProperty({ example: 'teacher-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  teacherId!: string;

  @ApiProperty({ example: '2026-10-22' })
  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @ApiProperty({ enum: AttendanceStatus, example: AttendanceStatus.PRESENT })
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @ApiPropertyOptional({ example: '2026-10-22T08:15:00Z' })
  @IsDateString()
  @IsOptional()
  checkInAt?: string;

  @ApiPropertyOptional({ example: '2026-10-22T16:00:00Z' })
  @IsDateString()
  @IsOptional()
  checkOutAt?: string;

  @ApiPropertyOptional({ example: 'On-time arrival for morning assembly' })
  @IsString()
  @IsOptional()
  remarks?: string;
}
