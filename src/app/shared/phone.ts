import { AbstractControl, ValidationErrors } from '@angular/forms';

const ALLOWED_PHONE_CHARS = /^\+?[\d\s()-]+$/;
const NATIONAL_NUMBER_LENGTH = 10;

/**
 * Приводит номер к 10 цифрам без кода страны.
 * Поддерживает ввод с +7, 7 или 8, а также локальный номер из 10 цифр.
 */
function toNationalDigits(value: string): string | null {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return digits.slice(1);
  }

  if (digits.length === NATIONAL_NUMBER_LENGTH) {
    return digits;
  }

  return null;
}

/** Валидатор российского номера телефона в свободном формате ввода. */
export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();

  if (!value) {
    return null;
  }

  if (!ALLOWED_PHONE_CHARS.test(value) || !toNationalDigits(value)) {
    return { phone: true };
  }

  return null;
}

/** Приводит корректный номер к единому виду: +7 (999) 123-45-67. */
export function formatPhone(value: string): string {
  const national = toNationalDigits(value);

  if (!national) {
    return value.trim();
  }

  return `+7 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 8)}-${national.slice(8)}`;
}
