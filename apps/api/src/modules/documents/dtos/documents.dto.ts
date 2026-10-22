import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CertificateType } from '@edunexus/database';

export class IssueCertificateDto {
  @ApiProperty({ example: 'student-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({
    enum: CertificateType,
    example: CertificateType.COMPLETION,
  })
  @IsEnum(CertificateType)
  certificateType!: CertificateType;

  @ApiProperty({ example: 'Secondary School Completion Certificate (Grade 10)' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiPropertyOptional({
    example: 'Awarded for successful completion of the Ethiopian General Secondary Curriculum.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: {
      stream: 'GENERAL',
      gpa: 3.85,
      conduct: 'A',
      ethiopianYear: 2017,
    },
  })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}

export class VerifyCertificateDto {
  @ApiProperty({
    example: 'A7F3-9D2E-88BC-110F',
    description: 'Unique tamper-evident verification code found on the certificate or QR code',
  })
  @IsString()
  @IsNotEmpty()
  verificationCode!: string;
}
