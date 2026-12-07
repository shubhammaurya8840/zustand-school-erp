import { BadRequestException } from '@nestjs/common';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

/**
 * Valid person name pattern:
 * - Must start with a Unicode letter
 * - May contain letters, spaces, periods, apostrophes, and hyphens
 * - Strictly disallows digits (0-9) and symbols
 */
export const PERSON_NAME_REGEX = /^[\p{L}][\p{L} .'-]*$/u;

export const PERSON_NAME_ERROR_MESSAGE =
  'Name cannot contain numbers or special symbols (letters only)';

export function getPersonNameValidationError(value: unknown, fieldLabel: string): string | null {
  if (typeof value !== 'string') {
    return `${fieldLabel} must be text containing letters only.`;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return `${fieldLabel} is required.`;
  }
  if (/\d/.test(trimmed)) {
    return `${fieldLabel} cannot contain numbers (0-9). Please enter letters only.`;
  }
  if (!PERSON_NAME_REGEX.test(trimmed)) {
    return `${fieldLabel} must contain only letters (numbers and special symbols are not allowed).`;
  }
  return null;
}

export function IsPersonName(fieldLabel: string, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isPersonName',
      target: object.constructor,
      propertyName,
      constraints: [fieldLabel],
      options: validationOptions,
      validator: {
        validate(value: unknown) {
          return getPersonNameValidationError(value, fieldLabel) === null;
        },
        defaultMessage(args: ValidationArguments) {
          const [label] = args.constraints;
          return (
            getPersonNameValidationError(args.value, label) ||
            `${label} cannot contain numbers (0-9). Please enter letters only.`
          );
        },
      },
    });
  };
}

export function sanitizeAndValidatePersonName(value: string, fieldLabel: string): string {
  const err = getPersonNameValidationError(value, fieldLabel);
  if (err) {
    throw new BadRequestException(err);
  }
  return value.trim();
}
