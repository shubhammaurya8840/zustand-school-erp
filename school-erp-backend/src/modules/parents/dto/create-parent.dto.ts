import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, IsEmail, IsOptional } from 'class-validator';
import { IsPersonName } from '../../../common/validators/name.validator';

export class CreateParentDto {
  @ApiProperty({ example: 'Rajesh Sharma' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Father Name is required.' })
  @IsPersonName('Father Name')
  fatherName: string;

  @ApiPropertyOptional({ example: 'Sunita Sharma' })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsPersonName('Mother Name')
  motherName?: string;

  @ApiPropertyOptional({ example: 'Guardian Name' })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsPersonName('Guardian Name')
  guardianName?: string;

  @ApiProperty({ example: '+91 98765 12345' })
  @IsString()
  @IsNotEmpty()
  primaryPhone: string;

  @ApiPropertyOptional({ example: '+91 98765 54321' })
  @IsOptional()
  @IsString()
  alternatePhone?: string;

  @ApiProperty({ example: 'parent.sharma@example.com' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: 'Software Engineer' })
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiProperty({ example: 'Flat 402, Royal Palms, New Delhi' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: '+91 98765 99999' })
  @IsString()
  @IsNotEmpty()
  emergencyContact: string;

  @ApiPropertyOptional({ example: 'ParentPass2026!@' })
  @IsOptional()
  @IsString()
  temporaryPassword?: string;
}

