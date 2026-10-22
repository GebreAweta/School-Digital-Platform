import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsInt,
  Min,
  Max,
  Matches,
  IsEmail,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ParentRelationshipType } from '@edunexus/database';

export class CreateParentDto {
  @ApiPropertyOptional({
    example: 'kebede.parent',
    description: 'Username for parent portal account (auto-generated if omitted)',
  })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({
    example: 'kebede.parent@gmail.com',
    description: 'Parent email address',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({
    example: '+251911445566',
    description: 'Parent primary Ethiopian mobile phone number',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Phone number must be a valid Ethiopian mobile format (+2519... or 09...)',
  })
  phoneNumber!: string;

  @ApiPropertyOptional({
    example: 'Parent@12345',
    description: 'Initial password (defaults to Parent@123 if omitted)',
  })
  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @ApiPropertyOptional({ example: 'Civil Engineer' })
  @IsString()
  @IsOptional()
  occupation?: string;

  @ApiPropertyOptional({ example: 'Ministry of Urban Development' })
  @IsString()
  @IsOptional()
  workplace?: string;

  @ApiPropertyOptional({ example: '+251922334455' })
  @IsString()
  @IsOptional()
  @Matches(/^(\+2519\d{8}|09\d{8})$/, {
    message: 'Alternate phone must be a valid Ethiopian mobile format',
  })
  alternatePhone?: string;

  @ApiPropertyOptional({ example: 'Yeka Sub-City, Woreda 04, House 129' })
  @IsString()
  @IsOptional()
  homeAddress?: string;

  @ApiPropertyOptional({
    example: 'stu-uuid-1',
    description: 'Optional initial student ID to link upon creation',
  })
  @IsString()
  @IsOptional()
  studentId?: string;

  @ApiPropertyOptional({
    enum: ParentRelationshipType,
    example: ParentRelationshipType.FATHER,
    description: 'Custody relation type (required if studentId is provided)',
  })
  @IsEnum(ParentRelationshipType)
  @IsOptional()
  relationship?: ParentRelationshipType;

  @ApiPropertyOptional({ example: true, default: false })
  @IsBoolean()
  @IsOptional()
  isPrimaryContact?: boolean;

  @ApiPropertyOptional({ example: true, default: true })
  @IsBoolean()
  @IsOptional()
  hasFinancialCustody?: boolean;
}

export class LinkStudentDto {
  @ApiProperty({
    example: 'stu-uuid-1',
    description: 'Target student ID to link with parent',
  })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({
    enum: ParentRelationshipType,
    example: ParentRelationshipType.MOTHER,
    description: 'Relationship type to student',
  })
  @IsEnum(ParentRelationshipType)
  @IsNotEmpty()
  relationship!: ParentRelationshipType;

  @ApiPropertyOptional({
    example: true,
    default: false,
    description: 'Designates this parent as primary contact for the student',
  })
  @IsBoolean()
  @IsOptional()
  isPrimaryContact?: boolean;

  @ApiPropertyOptional({
    example: true,
    default: true,
    description: 'Designates if parent has financial fee custody and invoice visibility',
  })
  @IsBoolean()
  @IsOptional()
  hasFinancialCustody?: boolean;
}

export class QueryParentsDto {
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
    example: 'Kebede',
    description: 'Search string for parent username, email, phone, or workplace',
  })
  @IsOptional()
  @IsString()
  search?: string;
}
