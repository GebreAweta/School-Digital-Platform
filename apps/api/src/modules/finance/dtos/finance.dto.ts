import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
  IsOptional,
  IsEnum,
  IsInt,
  IsDateString,
  IsUrl,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod } from '@edunexus/database';

export class CreateFeeScheduleDto {
  @ApiProperty({ example: 'ay-2017-uuid' })
  @IsString()
  @IsNotEmpty()
  academicYearId!: string;

  @ApiProperty({ example: 'Monthly Tuition - Grade 11 Natural Science' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 2500.0, description: 'Fee amount in Ethiopian Birr (ETB)' })
  @IsNumber()
  @Min(1)
  amount!: number;

  @ApiPropertyOptional({ example: 'MONTHLY', default: 'MONTHLY' })
  @IsString()
  @IsOptional()
  frequency?: string = 'MONTHLY';
}

export class GenerateMonthlyInvoicesDto {
  @ApiProperty({ example: 'ay-2017-uuid' })
  @IsString()
  @IsNotEmpty()
  academicYearId!: string;

  @ApiProperty({ example: 2, description: 'Ethiopian calendar month (1 to 13, e.g. 2 = Tikimt)' })
  @IsInt()
  @Min(1)
  @Max(13)
  ethiopianMonth!: number;

  @ApiProperty({ example: 'fee-sched-uuid' })
  @IsString()
  @IsNotEmpty()
  feeScheduleId!: string;

  @ApiProperty({ example: '2026-11-10T23:59:59Z', description: 'Due date for payment' })
  @IsDateString()
  @IsNotEmpty()
  dueDate!: string;
}

export class RecordCashPaymentDto {
  @ApiProperty({ example: 'inv-uuid' })
  @IsString()
  @IsNotEmpty()
  invoiceId!: string;

  @ApiProperty({ example: 2500.0, description: 'Amount collected in ETB' })
  @IsNumber()
  @Min(1)
  amount!: number;

  @ApiPropertyOptional({ example: 'In-person cash settlement at bursar office' })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class InitiateTelebirrPaymentDto {
  @ApiProperty({ example: 'inv-uuid' })
  @IsString()
  @IsNotEmpty()
  invoiceId!: string;

  @ApiPropertyOptional({ example: 'https://edunexus.et/payment/callback' })
  @IsUrl()
  @IsOptional()
  returnUrl?: string;
}
