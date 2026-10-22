import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsDateString,
  IsBoolean,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BookCopyStatus, BorrowingStatus } from '@edunexus/database';

export class CreateBookDto {
  @ApiProperty({ example: 'Fundamentals of Physics (Grade 11 Ethiopian Curriculum)' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Ministry of Education & Hailu Tekle' })
  @IsString()
  @IsNotEmpty()
  author!: string;

  @ApiProperty({ example: 'Natural Science' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiPropertyOptional({ example: '978-99944-1-234-5' })
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiPropertyOptional({ example: 'Educational Materials Production & Distribution Enterprise' })
  @IsString()
  @IsOptional()
  publisher?: string;

  @ApiPropertyOptional({ example: 2016 })
  @IsNumber()
  @IsOptional()
  publicationYear?: number;

  @ApiPropertyOptional({ example: '530.1 MOE' })
  @IsString()
  @IsOptional()
  callNumber?: string;

  @ApiPropertyOptional({ example: '2nd Revised Edition' })
  @IsString()
  @IsOptional()
  edition?: string;

  @ApiPropertyOptional({ example: 5, default: 1 })
  @IsNumber()
  @Min(1)
  @Max(500)
  @IsOptional()
  totalCopies?: number;
}

export class UpdateBookDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  author?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  publisher?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  publicationYear?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  callNumber?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  edition?: string;
}

export class IssueBookDto {
  @ApiProperty({ example: 'copy-uuid-001', description: 'ID of the specific book copy' })
  @IsString()
  @IsNotEmpty()
  copyId!: string;

  @ApiProperty({ example: 'student-profile-uuid', description: 'StudentProfile ID of the borrower' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({ example: '2026-11-15T00:00:00.000Z', description: 'Due date for returning the copy' })
  @IsDateString()
  dueDate!: string;

  @ApiPropertyOptional({ example: 'Borrowed for Semester 1 Natural Science Project' })
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class ReturnBookDto {
  @ApiPropertyOptional({ example: 'GOOD', description: 'Condition of the returned copy' })
  @IsString()
  @IsOptional()
  condition?: string;

  @ApiPropertyOptional({ example: 25.0, description: 'Overdue or damage fine in ETB' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  fineAmount?: number;

  @ApiPropertyOptional({ example: true, description: 'Whether the fine was paid at the time of return' })
  @IsBoolean()
  @IsOptional()
  finePaid?: boolean;

  @ApiPropertyOptional({ example: 'Returned in good condition on time' })
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class BookQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 20;

  @ApiPropertyOptional({ description: 'Search title, author, or ISBN' })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ description: 'Filter by book category' })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ description: 'Filter only books with available copies > 0' })
  @Type(() => Boolean)
  @IsBoolean()
  @IsOptional()
  availableOnly?: boolean;
}
