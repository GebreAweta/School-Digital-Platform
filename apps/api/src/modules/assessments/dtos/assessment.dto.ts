import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsDateString,
  IsArray,
  ValidateNested,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AssessmentType } from '@edunexus/database';

export class CreateAssessmentDto {
  @ApiProperty({ example: 'term-sem1-uuid' })
  @IsString()
  @IsNotEmpty()
  termId!: string;

  @ApiProperty({ example: 'subj-physics-uuid' })
  @IsString()
  @IsNotEmpty()
  subjectId!: string;

  @ApiProperty({ example: 'sec-10a-uuid' })
  @IsString()
  @IsNotEmpty()
  sectionId!: string;

  @ApiProperty({ example: "Homework #3 - Newton's Laws" })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ enum: AssessmentType, example: AssessmentType.HOMEWORK })
  @IsEnum(AssessmentType)
  type!: AssessmentType;

  @ApiProperty({ example: 20.0, description: 'Maximum score points possible' })
  @IsNumber()
  @Min(1)
  @Max(100)
  maxScore!: number;

  @ApiProperty({ example: 10.0, description: 'Weight percentage towards term total' })
  @IsNumber()
  @Min(0.1)
  @Max(100)
  weightPct!: number;

  @ApiPropertyOptional({ example: '2026-10-30T23:59:59Z' })
  @IsDateString()
  @IsOptional()
  dueDate?: string;
}

export class StudentMarkItemDto {
  @ApiProperty({ example: 'student-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({ example: 18.5, description: 'Score obtained by student (must be between 0 and maxScore)' })
  @IsNumber()
  @Min(0)
  scoreObtained!: number;

  @ApiPropertyOptional({ example: 'Excellent derivation of kinematic equations' })
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class EnterMarksDto {
  @ApiProperty({ type: [StudentMarkItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StudentMarkItemDto)
  marks!: StudentMarkItemDto[];
}

export class LockAssessmentDto {
  @ApiProperty({ example: true, description: 'Lock prevents any further marks modification' })
  @IsBoolean()
  isLocked!: boolean;
}

export class QueryAssessmentsDto {
  @ApiPropertyOptional({ example: 'sec-10a-uuid' })
  @IsString()
  @IsOptional()
  sectionId?: string;

  @ApiPropertyOptional({ example: 'subj-physics-uuid' })
  @IsString()
  @IsOptional()
  subjectId?: string;

  @ApiPropertyOptional({ example: 'term-sem1-uuid' })
  @IsString()
  @IsOptional()
  termId?: string;

  @ApiPropertyOptional({ enum: AssessmentType })
  @IsEnum(AssessmentType)
  @IsOptional()
  type?: AssessmentType;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  limit?: number;
}

export class GradeBandDto {
  @ApiProperty({ example: 'A+' })
  @IsString()
  @IsNotEmpty()
  grade!: string;

  @ApiProperty({ example: 'High Distinction' })
  @IsString()
  @IsNotEmpty()
  labelEn!: string;

  @ApiProperty({ example: 'እጅግ የላቀ' })
  @IsString()
  @IsNotEmpty()
  labelAm!: string;

  @ApiProperty({ example: 90 })
  @IsNumber()
  @Min(0)
  @Max(100)
  minScorePct!: number;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  @Max(100)
  maxScorePct!: number;

  @ApiProperty({ example: 4.0 })
  @IsNumber()
  @Min(0)
  @Max(5)
  gradePoint!: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isPassing!: boolean;
}

export class UpdateGradingScaleDto {
  @ApiPropertyOptional({ example: 'moe-standard-sec' })
  @IsString()
  @IsOptional()
  id?: string;

  @ApiPropertyOptional({ example: 'FDRE Ministry of Education Standard Secondary Scale' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ example: 50, description: 'Statutory minimum passing threshold percentage' })
  @IsNumber()
  @Min(0)
  @Max(100)
  passingThresholdPct!: number;

  @ApiProperty({ example: 85, description: 'Honor distinction threshold percentage' })
  @IsNumber()
  @Min(0)
  @Max(100)
  distinctionThresholdPct!: number;

  @ApiProperty({ example: 40, description: 'Continuous assessment contribution %' })
  @IsNumber()
  @Min(0)
  @Max(100)
  continuousAssessmentWeightPct!: number;

  @ApiProperty({ example: 60, description: 'Final examination contribution %' })
  @IsNumber()
  @Min(0)
  @Max(100)
  finalExamWeightPct!: number;

  @ApiPropertyOptional({ type: [GradeBandDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GradeBandDto)
  @IsOptional()
  bands?: GradeBandDto[];
}
