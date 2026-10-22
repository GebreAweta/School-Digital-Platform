import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsInt,
  Min,
  Max,
  Matches,
  IsEmail,
  MinLength,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTeacherDto {
  @ApiProperty({
    example: 'EMP/2017/0042',
    description: 'Unique institutional employee payroll/badge number',
  })
  @IsString()
  @IsNotEmpty()
  employeeNumber!: string;

  @ApiPropertyOptional({
    example: 'solomon.t',
    description: 'Teacher portal username (auto-generated if omitted)',
  })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({
    example: 'solomon.t@edunexus.et',
    description: 'Teacher institutional or personal email',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    example: '+251911334455',
    description: 'Teacher Ethiopian contact mobile number',
  })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  phoneNumber?: string;

  @ApiPropertyOptional({
    example: 'Teacher@12345',
    description: 'Initial password (defaults to Teacher@123 if omitted)',
  })
  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @ApiProperty({
    example: 'B.Ed. in Physics, Addis Ababa University',
    description: 'Highest academic qualification achieved',
  })
  @IsString()
  @IsNotEmpty()
  qualification!: string;

  @ApiProperty({
    example: 'Natural Sciences / Electromagnetism',
    description: 'Academic specialization or curriculum department',
  })
  @IsString()
  @IsNotEmpty()
  specialization!: string;

  @ApiProperty({
    example: '2020-09-11',
    description: 'Gregorian date when teacher joined the school (YYYY-MM-DD)',
  })
  @IsDateString()
  joiningDate!: string;

  @ApiPropertyOptional({
    type: [String],
    example: ['sub-phys-10-uuid'],
    description: 'Optional initial list of Subject IDs to assign to this teacher',
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  subjectIds?: string[];
}

export class AssignSubjectDto {
  @ApiProperty({
    example: 'sub-phys-10-uuid',
    description: 'Subject ID to assign to the teacher',
  })
  @IsString()
  @IsNotEmpty()
  subjectId!: string;
}

export class QueryTeachersDto {
  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({ example: 20, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @ApiPropertyOptional({
    example: 'Physics',
    description: 'Search string for employee number, username, email, qualification, or specialization',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'sub-uuid',
    description: 'Filter teachers assigned to teach this specific subject',
  })
  @IsOptional()
  @IsString()
  subjectId?: string;
}
