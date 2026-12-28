import { parseISO } from 'date-fns';
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';

export const CAFE_TIMEZONE = 'Europe/London';

export function formatCafeTime(date: Date | string, formatPattern = 'd MMM yyyy, HH:mm z'): string {
  return formatInTimeZone(typeof date === 'string' ? parseISO(date) : date, CAFE_TIMEZONE, formatPattern);
}

export function toReservationInputFormat(date: Date): string {
  return formatCafeTime(date, "yyyy-MM-dd'T'HH:mm");
}

export function londonLocalToUtcDate(value: string): Date {
  return fromZonedTime(value, CAFE_TIMEZONE);
}

export function isFutureLondonTime(value: string): boolean {
  const date = londonLocalToUtcDate(value);
  return date.getTime() > Date.now() && toReservationInputFormat(date) === value;
}

export function formatReservationDisplay(value: string): string {
  const date = parseISO(value);
  return Number.isNaN(date.getTime()) ? value : formatCafeTime(date);
}
