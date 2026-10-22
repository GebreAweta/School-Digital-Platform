import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AcademicStream } from '@edunexus/shared';

export enum AssistantLanguage {
  EN = 'en',
  AM = 'am',
}

export class AskStudentTutorDto {
  @ApiProperty({ example: 11, description: 'Grade level (9, 10, 11, 12)' })
  @IsNumber()
  @Min(9)
  @Max(12)
  gradeLevel!: number;

  @ApiPropertyOptional({
    enum: AcademicStream,
    example: AcademicStream.NATURAL_SCIENCE,
  })
  @IsEnum(AcademicStream)
  @IsOptional()
  stream?: AcademicStream;

  @ApiProperty({ example: 'Physics' })
  @IsString()
  @IsNotEmpty()
  subject!: string;

  @ApiPropertyOptional({ example: 'Vectors and 2D Kinematics' })
  @IsString()
  @IsOptional()
  topic?: string;

  @ApiProperty({
    example:
      'Can you explain why the horizontal velocity component remains constant in projectile motion if air resistance is neglected?',
  })
  @IsString()
  @IsNotEmpty()
  question!: string;

  @ApiPropertyOptional({
    enum: AssistantLanguage,
    default: AssistantLanguage.EN,
  })
  @IsEnum(AssistantLanguage)
  @IsOptional()
  language?: AssistantLanguage = AssistantLanguage.EN;
}

export class GenerateLessonPlanDto {
  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(9)
  @Max(12)
  gradeLevel!: number;

  @ApiProperty({ example: 'Biology' })
  @IsString()
  @IsNotEmpty()
  subject!: string;

  @ApiProperty({ example: 'Cellular Respiration and Photosynthesis' })
  @IsString()
  @IsNotEmpty()
  topic!: string;

  @ApiPropertyOptional({ example: 2, description: 'Duration in weeks' })
  @IsNumber()
  @Min(1)
  @Max(8)
  @IsOptional()
  durationWeeks?: number = 1;

  @ApiPropertyOptional({
    enum: AssistantLanguage,
    default: AssistantLanguage.EN,
  })
  @IsEnum(AssistantLanguage)
  @IsOptional()
  language?: AssistantLanguage = AssistantLanguage.EN;
}

export class SummarizeStudentProgressDto {
  @ApiProperty({ example: 'student-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiPropertyOptional({
    enum: AssistantLanguage,
    default: AssistantLanguage.EN,
  })
  @IsEnum(AssistantLanguage)
  @IsOptional()
  language?: AssistantLanguage = AssistantLanguage.EN;
}
