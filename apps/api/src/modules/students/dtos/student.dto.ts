import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsDateString,
  IsInt,
  Min,
  Max,
  Matches,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Gender } from '@edunexus/database';

export class CreateStudentDto {
  @ApiProperty({
    example: 'ADM/2017/0042',
    description: 'Unique school admission number',
  })
  @IsString()
  @IsNotEmpty()
  admissionNumber!: string;

  @ApiPropertyOptional({
    example: 'ETH-MOE-984210',
    description: 'Ethiopian Ministry of Education National Student ID',
  })
  @IsString()
  @IsOptional()
  nationalStudentId?: string;

  @ApiProperty({
    example: 'Abebe',
    description: 'Student given first name in English',
  })
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @ApiProperty({
    example: 'Kebede',
    description: "Student father's name in English",
  })
  @IsString()
  @IsNotEmpty()
  fatherName!: string;

  @ApiProperty({
    example: 'Tesfaye',
    description: "Student grandfather's name in English",
  })
  @IsString()
  @IsNotEmpty()
  grandfatherName!: string;

  @ApiPropertyOptional({
    example: 'አበበ',
    description: 'Student first name in Ge’ez Fidel',
  })
  @IsString()
  @IsOptional()
  firstNameAmharic?: string;

  @ApiPropertyOptional({
    example: 'ከበደ',
    description: "Student father's name in Ge’ez Fidel",
  })
  @IsString()
  @IsOptional()
  fatherNameAmharic?: string;

  @ApiPropertyOptional({
    example: 'ተስፋዬ',
    description: "Student grandfather's name in Ge’ez Fidel",
  })
  @IsString()
  @IsOptional()
  grandfatherNameAmharic?: string;

  @ApiProperty({
    enum: Gender,
    example: Gender.MALE,
    description: 'Gender of student',
  })
  @IsEnum(Gender)
  gender!: Gender;

  @ApiProperty({
    example: '2008-05-14',
    description: 'Date of birth (Gregorian format: YYYY-MM-DD)',
  })
  @IsDateString()
  dateOfBirth!: string;

  @ApiPropertyOptional({
    example: '2000-09-06',
    description: 'Ethiopian calendar birth date representation',
  })
  @IsString()
  @IsOptional()
  ethiopianBirthDate?: string;

  @ApiPropertyOptional({
    example: 'https://storage.edunexus.et/students/photo.jpg',
    description: 'Student passport-size photo URL',
  })
  @IsString()
  @IsOptional()
  photoUrl?: string;

  @ApiPropertyOptional({
    example: 'O+',
    description: 'Blood group',
  })
  @IsString()
  @IsOptional()
  bloodGroup?: string;

  @ApiProperty({
    example: 'Kebede Tesfaye',
    description: 'Primary emergency contact person name',
  })
  @IsString()
  @IsNotEmpty()
  emergencyContactName!: string;

  @ApiProperty({
    example: '+251911223344',
    description: 'Primary emergency contact telephone number',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  emergencyContactPhone!: string;

  @ApiPropertyOptional({
    example: 'Asthma - requires inhaler during physical education',
    description: 'Confidential medical conditions (PII masked for unauthorized roles)',
  })
  @IsString()
  @IsOptional()
  medicalConditions?: string;

  @ApiPropertyOptional({
    example: 'abebe.kebede',
    description: 'User login username (auto-generated if omitted)',
  })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({
    example: 'abebe.student@edunexus.et',
    description: 'Student personal or school-provided email',
  })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    example: 'DefaultPassword123!',
    description: 'Initial plaintext password (defaults to Student@123 if omitted)',
  })
  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @ApiPropertyOptional({
    example: 'sec-10a-uuid',
    description: 'Optional initial section ID for immediate enrollment',
  })
  @IsString()
  @IsOptional()
  sectionId?: string;

  @ApiPropertyOptional({
    example: 'ay-2017-uuid',
    description: 'Optional academic year ID for immediate enrollment (required if sectionId provided)',
  })
  @IsString()
  @IsOptional()
  academicYearId?: string;
}

export class UpdateStudentDto {
  @ApiPropertyOptional({ example: 'Abebe' })
  @IsString()
  @IsOptional()
  firstName?: string;

  @ApiPropertyOptional({ example: 'Kebede' })
  @IsString()
  @IsOptional()
  fatherName?: string;

  @ApiPropertyOptional({ example: 'Tesfaye' })
  @IsString()
  @IsOptional()
  grandfatherName?: string;

  @ApiPropertyOptional({ example: 'አበበ' })
  @IsString()
  @IsOptional()
  firstNameAmharic?: string;

  @ApiPropertyOptional({ example: 'ከበደ' })
  @IsString()
  @IsOptional()
  fatherNameAmharic?: string;

  @ApiPropertyOptional({ example: 'ተስፋዬ' })
  @IsString()
  @IsOptional()
  grandfatherNameAmharic?: string;

  @ApiPropertyOptional({ enum: Gender })
  @IsEnum(Gender)
  @IsOptional()
  gender?: Gender;

  @ApiPropertyOptional({ example: '2008-05-14' })
  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @ApiPropertyOptional({ example: '2000-09-06' })
  @IsString()
  @IsOptional()
  ethiopianBirthDate?: string;

  @ApiPropertyOptional({ example: 'https://storage.edunexus.et/students/photo-updated.jpg' })
  @IsString()
  @IsOptional()
  photoUrl?: string;

  @ApiPropertyOptional({ example: 'A+' })
  @IsString()
  @IsOptional()
  bloodGroup?: string;

  @ApiPropertyOptional({ example: 'Tiruwork Mengistu' })
  @IsString()
  @IsOptional()
  emergencyContactName?: string;

  @ApiPropertyOptional({ example: '+251911889900' })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  emergencyContactPhone?: string;

  @ApiPropertyOptional({ example: 'Seasonal allergies' })
  @IsString()
  @IsOptional()
  medicalConditions?: string;

  @ApiPropertyOptional({ example: 'ETH-MOE-984210' })
  @IsString()
  @IsOptional()
  nationalStudentId?: string;
}

export class QueryStudentsDto {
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
    example: 'Abebe',
    description: 'Search string matching name (English/Amharic) or admission number',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'ADM/2017/0042',
    description: 'Exact admission number filter',
  })
  @IsOptional()
  @IsString()
  admissionNumber?: string;

  @ApiPropertyOptional({
    example: 'grd-uuid',
    description: 'Filter students currently enrolled in this grade level',
  })
  @IsOptional()
  @IsString()
  gradeLevelId?: string;

  @ApiPropertyOptional({
    example: 'sec-uuid',
    description: 'Filter students currently enrolled in this section',
  })
  @IsOptional()
  @IsString()
  sectionId?: string;
}
