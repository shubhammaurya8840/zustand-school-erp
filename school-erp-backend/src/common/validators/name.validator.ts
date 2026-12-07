import { BadRequestException } from '@nestjs/common';

/**
 * Valid person name pattern:
 * - Must start with a Unicode letter
 * - May contain letters, spaces, periods, apostrophes, and hyphens
 * - Strictly disallows digits (0-9) and symbols
 */
export const PERSON_NAME_REGEX = /^[\p{L}][\p{L} .'-]*$/u;

export const PERSON_NAME_ERROR_MESSAGE =
  'Name must contain only letters (numbers and special symbols are not allowed)';

export function sanitizeAndValidatePersonName(value: string, fieldLabel: string): string {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) {
    throw new BadRequestException(`${fieldLabel} is required.`);
  }
  if (/\d/.test(trimmed)) {
    throw new BadRequestException(`${fieldLabel} cannot contain numbers.`);
  }
  if (!PERSON_NAME_REGEX.test(trimmed)) {
    throw new BadRequestException(
      `${fieldLabel} must contain only alphabetic characters (no numbers or special characters).`,
    );
  }
  return trimmed;
}
