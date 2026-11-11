import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsBoolean,
  IsArray,
  ArrayNotEmpty,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AcademicStream, EnrollmentStatus, TermStatus } from '@edunexus/database';

export class CreateGradeLevelDto {
  @ApiProperty({
    example: 10,
    description: 'Grade level number (9, 10, 11, or 12 for Ethiopian secondary education)',
  })
  @IsInt()
  @Min(9)
  @Max(12)
  levelNumber!: number;

  @ApiProperty({
    example: 'Grade 10',
    description: 'Display name for the grade level',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    enum: AcademicStream,
    default: AcademicStream.GENERAL,
    description: 'Curriculum stream (GENERAL for 9-10; NATURAL_SCIENCE or SOCIAL_SCIENCE for 11-12)',
  })
  @IsEnum(AcademicStream)
  @IsOptional()
  stream?: AcademicStream;
}

export class CreateSectionDto {
  @ApiProperty({
    example: 'grd-level-uuid',
    description: 'GradeLevel ID this section belongs to',
  })
  @IsString()
  @IsNotEmpty()
  gradeLevelId!: string;

  @ApiProperty({
    example: 'cmp-main-uuid',
    description: 'Campus ID hosting this physical classroom section',
  })
  @IsString()
  @IsNotEmpty()
  campusId!: string;

  @ApiProperty({
    example: 'Section A',
    description: 'Section identifier name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    example: 50,
    default: 50,
    description: 'Maximum student seating capacity for this section',
  })
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  capacity?: number;

  @ApiPropertyOptional({
    example: 'tch-profile-uuid',
    description: 'TeacherProfile ID of homeroom teacher assigned pastoral care',
  })
  @IsString()
  @IsOptional()
  homeroomTeacherId?: string;
}

export class CreateSubjectDto {
  @ApiProperty({
    example: 'grd-level-uuid',
    description: 'GradeLevel ID offering this subject',
  })
  @IsString()
  @IsNotEmpty()
  gradeLevelId!: string;

  @ApiProperty({
    example: 'PHY-10',
    description: 'Unique curriculum subject code',
  })
  @IsString()
  @IsNotEmpty()
  code!: string;

  @ApiProperty({
    example: 'Physics',
    description: 'Subject title in English',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    example: 'ፊዚክስ',
    description: 'Subject title in Ge’ez Fidel / Amharic',
  })
  @IsString()
  @IsOptional()
  nameAmharic?: string;

  @ApiPropertyOptional({
    example: 4,
    default: 4,
    description: 'Number of teaching periods allocated per week',
  })
  @IsInt()
  @Min(1)
  @Max(15)
  @IsOptional()
  periodsPerWeek?: number;

  @ApiPropertyOptional({
    example: false,
    default: false,
    description: 'Whether subject is an elective or mandatory core',
  })
  @IsBoolean()
  @IsOptional()
  isElective?: boolean;
}

export class EnrollStudentDto {
  @ApiProperty({
    example: 'stu-profile-uuid',
    description: 'StudentProfile ID to enroll',
  })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({
    example: 'ay-2017-uuid',
    description: 'AcademicYear ID for this enrollment record',
  })
  @IsString()
  @IsNotEmpty()
  academicYearId!: string;

  @ApiProperty({
    example: 'sec-uuid',
    description: 'Target section ID in which the student is placed',
  })
  @IsString()
  @IsNotEmpty()
  sectionId!: string;

  @ApiPropertyOptional({
    example: 14,
    description: 'Classroom roster / seat roll number',
  })
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  rollNumber?: number;
}

export class BatchPromoteDto {
  @ApiProperty({
    type: [String],
    example: ['stu-1-uuid', 'stu-2-uuid'],
    description: 'List of student IDs to batch promote/enroll',
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  studentIds!: string[];

  @ApiProperty({
    example: 'ay-2018-uuid',
    description: 'Target academic year ID',
  })
  @IsString()
  @IsNotEmpty()
  targetAcademicYearId!: string;

  @ApiProperty({
    example: 'sec-11a-uuid',
    description: 'Target section ID in the next grade level',
  })
  @IsString()
  @IsNotEmpty()
  targetSectionId!: string;

  @ApiPropertyOptional({
    enum: EnrollmentStatus,
    default: EnrollmentStatus.ENROLLED,
    description: 'Enrollment status in target section',
  })
  @IsEnum(EnrollmentStatus)
  @IsOptional()
  status?: EnrollmentStatus;
}

export class CreateAcademicYearDto {
  @ApiProperty({
    example: '2018 E.C. (2025-2026 G.C.)',
    description: 'Display name for academic year',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 2018,
    description: 'Canonical Ethiopian calendar year number',
  })
  @IsInt()
  @Min(2000)
  @Max(2100)
  ethiopianYear!: number;

  @ApiProperty({
    example: '2025-09-11T00:00:00.000Z',
    description: 'Gregorian start timestamp (canonical UTC)',
  })
  @IsDateString()
  gregorianStart!: string;

  @ApiProperty({
    example: '2026-07-07T23:59:59.000Z',
    description: 'Gregorian end timestamp (canonical UTC)',
  })
  @IsDateString()
  gregorianEnd!: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether this academic year is set as the active tenant default',
  })
  @IsBoolean()
  @IsOptional()
  isCurrent?: boolean;
}

export class CreateTermDto {
  @ApiProperty({
    example: 'ay-2018-uuid',
    description: 'Academic year UUID to attach this term to',
  })
  @IsString()
  @IsNotEmpty()
  academicYearId!: string;

  @ApiProperty({
    example: 'Semester 1',
    description: 'Term display name (e.g., Semester 1 or ሰሚስተር 1)',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 1,
    description: 'Term sequence number (1 or 2 for semesters)',
  })
  @IsInt()
  @Min(1)
  @Max(4)
  termNumber!: number;

  @ApiProperty({
    example: '2025-09-11T00:00:00.000Z',
    description: 'Start date in canonical UTC Gregorian',
  })
  @IsDateString()
  startDate!: string;

  @ApiProperty({
    example: '2026-01-30T23:59:59.000Z',
    description: 'End date in canonical UTC Gregorian',
  })
  @IsDateString()
  endDate!: string;

  @ApiPropertyOptional({
    enum: TermStatus,
    default: TermStatus.UPCOMING,
    description: 'Current administrative operational status of term',
  })
  @IsEnum(TermStatus)
  @IsOptional()
  status?: TermStatus;
}

export class UpdateTermDto {
  @ApiPropertyOptional({ example: 'Semester 1' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: '2025-09-11T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ example: '2026-01-30T23:59:59.000Z' })
  @IsDateString()
  @IsOptional()
  endDate?: string;

  @ApiPropertyOptional({ enum: TermStatus })
  @IsEnum(TermStatus)
  @IsOptional()
  status?: TermStatus;
}
