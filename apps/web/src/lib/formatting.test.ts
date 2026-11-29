import { describe, expect, it } from 'vitest';
import {
  formatCurrency,
  formatDateTime,
  formatLocalDate,
  formatMinutes,
  formatNumber,
} from './formatting';

describe('English presentation with explicit business context', () => {
  it('preserves decimal and integer precision without floating-point conversion', () => {
    expect(formatNumber('9007199254740993.25', { minimumFractionDigits: 2 })).toBe(
      '9,007,199,254,740,993.25',
    );
    expect(formatNumber(9007199254740993n)).toBe('9,007,199,254,740,993');
    expect(formatCurrency('9007199254740993.25', 'USD')).toBe('$9,007,199,254,740,993.25');
    expect(() => formatNumber('2e16')).toThrow(RangeError);
  });

  it('uses the currency supplied by the caller', () => {
    expect(formatCurrency('1500.25', 'LKR')).toMatch(/LKR\s*1,500\.25/);
    expect(formatCurrency('1500.25', 'USD')).toBe('$1,500.25');
    expect(formatCurrency('1500', 'JPY')).toBe('¥1,500');
  });

  it('uses the supplied time zone for instants and preserves a calendar-only date', () => {
    const instant = new Date('2026-10-18T22:30:00Z');
    expect(formatDateTime(instant, 'Asia/Colombo')).toMatch(/Oct 19, 2026.*4:00/);
    expect(formatDateTime(instant, 'UTC')).toMatch(/Oct 18, 2026.*10:30/);
    expect(() => formatDateTime(instant, '')).toThrow(RangeError);
    expect(formatLocalDate('2026-10-18')).toBe('Oct 18, 2026');
    expect(() => formatLocalDate('2026-02-30')).toThrow(RangeError);
  });

  it('formats singular and plural durations in English', () => {
    expect(formatMinutes('1')).toBe('1 minute');
    expect(formatMinutes('2')).toBe('2 minutes');
  });
});
