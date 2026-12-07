import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsOptional, IsString, IsEmail, Matches } from 'class-validator';
import { PERSON_NAME_REGEX } from '../../../common/validators/name.validator';

export class UpdateParentDto {
  @ApiPropertyOptional({ example: 'Rajesh Sharma' })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Matches(PERSON_NAME_REGEX, {
    message: 'Father name must contain only letters (numbers and special symbols are not allowed)',
  })
  fatherName?: string;

  @ApiPropertyOptional({ example: 'Sunita Sharma' })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Matches(PERSON_NAME_REGEX, {
    message: 'Mother name must contain only letters (numbers and special symbols are not allowed)',
  })
  motherName?: string;

  @ApiPropertyOptional({ example: 'Guardian Name' })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Matches(PERSON_NAME_REGEX, {
    message: 'Guardian name must contain only letters (numbers and special symbols are not allowed)',
  })
  guardianName?: string;

  @ApiPropertyOptional({ example: '+91 98765 12345' })
  @IsOptional()
  @IsString()
  primaryPhone?: string;

  @ApiPropertyOptional({ example: '+91 98765 54321' })
  @IsOptional()
  @IsString()
  alternatePhone?: string;

  @ApiPropertyOptional({ example: 'parent.sharma@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'Software Engineer' })
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiPropertyOptional({ example: 'Flat 402, Royal Palms, New Delhi' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ example: '+91 98765 99999' })
  @IsOptional()
  @IsString()
  emergencyContact?: string;

  @ApiPropertyOptional({ example: 'ParentPass2026!@' })
  @IsOptional()
  @IsString()
  temporaryPassword?: string;
}

