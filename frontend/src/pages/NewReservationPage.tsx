import { useState, type FormEvent } from 'react';
import { apiClient, AUTH_TOKEN_KEY } from '@/api/client';
import { Button } from '@/components/ui/Button';

type Booking = { id: string; reservationDateTime: string; guestCount: number };

const hours = Array.from({ length: 24 }, (_, hour) => String(hour).padStart(2, '0'));
const minutes = Array.from({ length: 60 }, (_, minute) => String(minute).padStart(2, '0'));

export function NewReservationPage() {
  const signedIn = Boolean(localStorage.getItem(AUTH_TOKEN_KEY));
  const [booking, setBooking] = useState<Booking>();
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function fillDemoDetails() {
    setGuestName('Jamie Taylor');
    setGuestEmail('jamie.taylor@example.com');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = new FormData(event.currentTarget);
    const date = form.get('reservationDate');
    const hour = form.get('reservationHour');
    const minute = form.get('reservationMinute');
    const details = {
      reservationDateTime: `${date}T${hour}:${minute}`,
      guestCount: Number(form.get('guestCount')),
    };
    setError('');
    setSubmitting(true);
    try {
      const { reservation } = await apiClient.post<unknown, { reservation: Booking }>(
        signedIn ? '/reservations' : '/reservations/guest',
        signedIn ? details : { ...details, guestName: form.get('guestName'), guestEmail: form.get('guestEmail') },
      );
      setBooking(reservation);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not reserve a table. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'mt-1 block w-full rounded-lg border border-border-normal bg-surface-primary p-2';

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <div className="rounded-2xl border border-border-normal bg-surface-primary p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Reserve a table</h1>
          {!signedIn && !booking && (
            <Button type="button" variant="secondary" size="md" onClick={fillDemoDetails} disabled={submitting}>
              Fill demo details
            </Button>
          )}
        </div>
        {booking ? (
          <div role="status" className="mt-4 space-y-2">
            <p className="font-semibold">Your table is confirmed.</p>
            <p>{new Date(booking.reservationDateTime).toLocaleString('en-GB', {
              timeZone: 'Europe/London', dateStyle: 'long', timeStyle: 'short',
            })} UK time · {booking.guestCount} guest{booking.guestCount === 1 ? '' : 's'}</p>
            <p className="break-all text-sm">Booking reference {booking.id}</p>
          </div>
        ) : (
          <form autoComplete="off" onSubmit={submit} className="mt-6 space-y-4">
            {!signedIn && (
              <>
                <label className="block">Name
                  <input
                    name="guestName"
                    value={guestName}
                    onChange={(event) => setGuestName(event.target.value)}
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </label>
                <label className="block">Email
                  <input
                    name="guestEmail"
                    type="email"
                    value={guestEmail}
                    onChange={(event) => setGuestEmail(event.target.value)}
                    maxLength={254}
                    required
                    className={inputClass}
                  />
                </label>
              </>
            )}
            <label className="block">Date
              <input name="reservationDate" type="date" required className={inputClass} />
            </label>
            <fieldset>
              <legend>Time (UK local time)</legend>
              <div className="mt-1 grid grid-cols-2 gap-3">
                <label className="text-sm">Hour
                  <select name="reservationHour" defaultValue="" required className={inputClass}>
                    <option value="" disabled>Select hour</option>
                    {hours.map((hour) => <option key={hour} value={hour}>{hour}</option>)}
                  </select>
                </label>
                <label className="text-sm">Minute
                  <select name="reservationMinute" defaultValue="00" required className={inputClass}>
                    {minutes.map((minute) => <option key={minute} value={minute}>{minute}</option>)}
                  </select>
                </label>
              </div>
            </fieldset>
            <label className="block">Party size
              <input name="guestCount" type="number" min={1} max={6} defaultValue={2} required className={inputClass} />
            </label>
            {error && <p role="alert">{error}</p>}
            <Button type="submit" variant="primary" size="md" disabled={submitting}>
              {submitting ? 'Booking…' : 'Confirm reservation'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default NewReservationPage;
