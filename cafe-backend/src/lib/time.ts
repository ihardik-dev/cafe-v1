import { AppError } from './errors.js';

export const ORDER_CANCELLATION_WINDOW_MS = 60_000;
export const RESERVATION_CANCELLATION_WINDOW_MS = 24 * 60 * 60 * 1_000;

const HOUR_MS = 60 * 60 * 1_000;
const londonTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** Resolve a café-local wall clock value, rejecting the skipped and repeated DST hours. */
export function londonLocalDateTimeToUtc(value: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
    throw new AppError(400, 'reservationDateTime must use YYYY-MM-DDTHH:mm in Europe/London');
  }

  const utc = new Date(`${value}:00Z`);
  if (Number.isNaN(utc.getTime()) || utc.toISOString().slice(0, 16) !== value) {
    throw new AppError(400, 'reservationDateTime is not a valid date and time');
  }

  const candidates = [utc, new Date(utc.getTime() - HOUR_MS)].filter((instant) => {
    const parts = Object.fromEntries(londonTime.formatToParts(instant).map(({ type, value }) => [type, value]));
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}` === value;
  });
  if (candidates.length !== 1) {
    throw new AppError(400, 'Choose a time outside the UK clock change.');
  }
  return candidates[0]!;
}

export function canCancelOrder(createdAt: Date, now: Date): boolean {
  const elapsed = now.getTime() - createdAt.getTime();
  return elapsed >= 0 && elapsed <= ORDER_CANCELLATION_WINDOW_MS;
}

export function canCancelReservation(reservationAt: Date, now: Date): boolean {
  return reservationAt.getTime() - now.getTime() >= RESERVATION_CANCELLATION_WINDOW_MS;
}
