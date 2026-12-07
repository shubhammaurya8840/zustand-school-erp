/**
 * Frontend Validation Helpers — Zustand Public School ERP
 */

export const PERSON_NAME_REGEX = /^[\p{L}][\p{L} .'-]*$/u;

export interface NameSanitizeResult {
  cleaned: string;
  rejectedNumbers: boolean;
  rejectedSymbols: boolean;
}

/**
 * Strips numbers (0-9) and invalid symbols as the user types/pastes into a name field,
 * while preserving letters, spaces between words, periods, apostrophes, and hyphens.
 */
export function sanitizePersonNameInput(raw: string): NameSanitizeResult {
  const rejectedNumbers = /\d/.test(raw);
  const withoutNumbers = raw.replace(/\d+/g, '');
  const withoutInvalid = withoutNumbers.replace(/[^\p{L} .'-]/gu, '');
  const rejectedSymbols = withoutInvalid !== withoutNumbers;
  // Prevent leading whitespace or punctuation
  const cleaned = withoutInvalid.replace(/^[^\p{L}]+/u, '');

  return {
    cleaned,
    rejectedNumbers,
    rejectedSymbols,
  };
}

export function getNameRejectionMessage(
  fieldLabel: string,
  rejectedNumbers: boolean,
  rejectedSymbols: boolean,
): string | null {
  if (rejectedNumbers) {
    return `${fieldLabel} cannot contain numbers (0-9). Please enter letters only.`;
  }
  if (rejectedSymbols) {
    return `${fieldLabel} cannot contain special characters. Please enter letters only.`;
  }
  return null;
}

/**
 * Validates a complete name field on blur or form submission.
 * Returns null if valid, or a user-facing error message string.
 */
export function validatePersonName(value: string, fieldLabel: string): string | null {
  const trimmed = (value || '').trim();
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
