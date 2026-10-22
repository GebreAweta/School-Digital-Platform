import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
  IsOptional,
  IsArray,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VehicleStatus } from '@edunexus/database';

export class CreateVehicleDto {
  @ApiProperty({ example: '3-AA-A12345', description: 'Ethiopian vehicle plate number' })
  @IsString()
  @IsNotEmpty()
  plateNumber!: string;

  @ApiProperty({ example: 'Toyota Coaster 30-Seat Bus' })
  @IsString()
  @IsNotEmpty()
  model!: string;

  @ApiProperty({ example: 30, description: 'Seating capacity' })
  @IsNumber()
  @Min(1)
  @Max(100)
  capacity!: number;

  @ApiPropertyOptional({ enum: VehicleStatus, default: VehicleStatus.ACTIVE })
  @IsEnum(VehicleStatus)
  @IsOptional()
  status?: VehicleStatus = VehicleStatus.ACTIVE;
}

export class CreateDriverDto {
  @ApiProperty({ example: 'Tadesse Worku' })
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @ApiProperty({ example: '+251911223344' })
  @IsString()
  @IsNotEmpty()
  phone!: string;

  @ApiProperty({ example: 'ETH-DL-987654' })
  @IsString()
  @IsNotEmpty()
  licenseNumber!: string;

  @ApiPropertyOptional({ example: 'user-driver-uuid' })
  @IsString()
  @IsOptional()
  userId?: string;
}

export class CreateBusRouteDto {
  @ApiProperty({ example: 'Route 1: Megenagna - Bole - Menelik II School' })
  @IsString()
  @IsNotEmpty()
  routeName!: string;

  @ApiPropertyOptional({ example: 'Morning pickup starts at 6:45 AM from Megenagna Square' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: ['Megenagna Square', 'Bole Medhanialem', 'Olympia', 'School Gate'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  pickupPoints!: string[];

  @ApiPropertyOptional({ example: 'vehicle-uuid-1' })
  @IsString()
  @IsOptional()
  vehicleId?: string;

  @ApiPropertyOptional({ example: 'driver-uuid-1' })
  @IsString()
  @IsOptional()
  driverId?: string;
}

export class AssignStudentBusDto {
  @ApiProperty({ example: 'student-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @ApiProperty({ example: 'route-uuid-1' })
  @IsString()
  @IsNotEmpty()
  routeId!: string;

  @ApiProperty({ example: 'Bole Medhanialem' })
  @IsString()
  @IsNotEmpty()
  pickupPoint!: string;

  @ApiPropertyOptional({ example: 1500.0, description: 'Monthly transportation fee in ETB' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  feeAmount?: number;

  @ApiProperty({ example: 'acad-year-2017-uuid' })
  @IsString()
  @IsNotEmpty()
  academicYearId!: string;
}
