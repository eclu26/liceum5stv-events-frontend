import { FormControl } from '@angular/forms';
import { formatPhone, phoneValidator } from './phone';

describe('phone', () => {
  describe('phoneValidator', () => {
    it('принимает номер с кодом +7', () => {
      expect(phoneValidator(new FormControl('+7 (999) 123-45-67'))).toBeNull();
    });

    it('принимает номер с кодом 8', () => {
      expect(phoneValidator(new FormControl('8 999 123 45 67'))).toBeNull();
    });

    it('принимает локальный номер из 10 цифр', () => {
      expect(phoneValidator(new FormControl('9991234567'))).toBeNull();
    });

    it('не даёт пройти короткому номеру', () => {
      expect(phoneValidator(new FormControl('123'))).toEqual({ phone: true });
    });

    it('не даёт пройти номеру с буквами', () => {
      expect(phoneValidator(new FormControl('999abc1234567'))).toEqual({ phone: true });
    });

    it('не требует значения — за обязательность отвечает Validators.required', () => {
      expect(phoneValidator(new FormControl(''))).toBeNull();
    });
  });

  describe('formatPhone', () => {
    it('приводит номер с 8 к единому формату', () => {
      expect(formatPhone('8 999 123 45 67')).toBe('+7 (999) 123-45-67');
    });

    it('приводит номер с +7 к единому формату', () => {
      expect(formatPhone('+7 999 123 45 67')).toBe('+7 (999) 123-45-67');
    });

    it('приводит локальный номер к единому формату', () => {
      expect(formatPhone('9991234567')).toBe('+7 (999) 123-45-67');
    });

    it('оставляет некорректный номер без изменений', () => {
      expect(formatPhone('123')).toBe('123');
    });
  });
});
