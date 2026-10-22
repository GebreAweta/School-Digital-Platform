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
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AcademicStream, EnrollmentStatus } from '@edunexus/database';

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
