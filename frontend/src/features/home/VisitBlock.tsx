import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

export function VisitBlock() {
  const { address, openingHours, phone, email, googleMapsUrl } = siteConfig;
  return (
    <section className="kc-split-copy" aria-label="Visiting details">
      <dl className="kc-visit-details">
        <div><dt>Location</dt><dd>{address || 'Address to be announced'}</dd></div>
        <div><dt>Opening hours</dt><dd>{openingHours || 'Hours to be announced'}</dd></div>
        {(email || phone) && <div><dt>Contact</dt><dd>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {phone && <a href={`tel:${phone}`}>{phone}</a>}
        </dd></div>}
      </dl>
      <div className="kc-visit-actions">
        <Link className="kc-button" to="/reservations/new">Reserve a table <ArrowUpRight size={17} aria-hidden="true" /></Link>
        {address && googleMapsUrl && <a className="kc-text-link" href={googleMapsUrl}>Directions <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>
    </section>
  );
}
