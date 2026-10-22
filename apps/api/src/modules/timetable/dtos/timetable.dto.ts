import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsBoolean,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DayOfWeek } from '@edunexus/database';

export class CreatePeriodSlotDto {
  @ApiProperty({ example: 1, description: 'Period sequence number (1 to 8)' })
  @IsInt()
  @Min(1)
  @Max(12)
  periodNumber!: number;

  @ApiProperty({ example: '08:30', description: 'Start time in 24h HH:mm format' })
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'startTime must be formatted as 24h HH:mm (e.g. 08:30)',
  })
  startTime!: string;

  @ApiProperty({ example: '09:15', description: 'End time in 24h HH:mm format' })
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'endTime must be formatted as 24h HH:mm (e.g. 09:15)',
  })
  endTime!: string;

  @ApiPropertyOptional({ default: false, description: 'Designates morning recess or lunch break' })
  @IsBoolean()
  @IsOptional()
  isBreak?: boolean;
}

export class CreateRoomDto {
  @ApiProperty({ example: 'campus-uuid', description: 'Campus site hosting this room' })
  @IsString()
  @IsNotEmpty()
  campusId!: string;

  @ApiProperty({ example: 'Lab-01 / Physics Laboratory' })
  @IsString()
  @IsNotEmpty()
  roomNumber!: string;

  @ApiPropertyOptional({ default: 50, example: 50 })
  @IsInt()
  @Min(1)
  @IsOptional()
  capacity?: number = 50;

  @ApiPropertyOptional({ default: false })
  @IsBoolean()
  @IsOptional()
  isLaboratory?: boolean = false;
}

export class CreateTimetableEntryDto {
  @ApiProperty({ example: 'sec-10a-uuid' })
  @IsString()
  @IsNotEmpty()
  sectionId!: string;

  @ApiProperty({ example: 'subj-physics-uuid' })
  @IsString()
  @IsNotEmpty()
  subjectId!: string;

  @ApiProperty({ example: 'teacher-profile-uuid' })
  @IsString()
  @IsNotEmpty()
  teacherId!: string;

  @ApiProperty({ example: 'room-uuid' })
  @IsString()
  @IsNotEmpty()
  roomId!: string;

  @ApiProperty({ example: 'period-slot-uuid' })
  @IsString()
  @IsNotEmpty()
  periodSlotId!: string;

  @ApiProperty({ enum: DayOfWeek, example: DayOfWeek.MONDAY })
  @IsEnum(DayOfWeek)
  dayOfWeek!: DayOfWeek;
}
