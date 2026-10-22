import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCampusDto {
  @ApiProperty({
    example: 'Main Preparatory Campus',
    description: 'Name of the campus / facility branch',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'Churchill Avenue, Arada Sub-City, Addis Ababa',
    description: 'Physical address of the campus',
  })
  @IsString()
  @IsNotEmpty()
  address!: string;

  @ApiPropertyOptional({
    example: true,
    default: false,
    description: 'Designates this campus as the primary/main campus of the school',
  })
  @IsBoolean()
  @IsOptional()
  isMain?: boolean;
}
