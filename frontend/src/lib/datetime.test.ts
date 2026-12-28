import { describe, expect, it } from 'vitest';
import {
  formatCafeTime,
  toReservationInputFormat,
  londonLocalToUtcDate,
  isFutureLondonTime,
} from './datetime';

describe('Europe/London datetime helpers', () => {
  it('formats a UTC instant into Europe/London timezone', () => {
    // 2027-07-15T14:00:00Z is 19:30 in Europe/London (BST)
    const utcString = '2027-07-15T18:30:00.000Z';
    const formatted = formatCafeTime(utcString, 'yyyy-MM-dd HH:mm');
    expect(formatted).toBe('2027-07-15 19:30');
  });

  it('generates the exact backend-compatible YYYY-MM-DDTHH:mm reservation format', () => {
    const d = new Date('2027-07-15T18:30:00.000Z');
    expect(toReservationInputFormat(d)).toBe('2027-07-15T19:30');
  });

  it('converts an Europe/London local string back to the correct UTC instant', () => {
    const utcDate = londonLocalToUtcDate('2027-07-15T19:30');
    expect(utcDate.toISOString()).toBe('2027-07-15T18:30:00.000Z');
  });

  it('correctly detects whether a date is in the future or past', () => {
    expect(isFutureLondonTime('2099-01-01T10:00')).toBe(true);
    expect(isFutureLondonTime('2020-01-01T10:00')).toBe(false);
  });
});
