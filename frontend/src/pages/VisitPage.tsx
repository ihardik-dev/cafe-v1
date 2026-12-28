import { siteConfig } from '@/config/site';
import { VisitBlock } from '@/features/home/VisitBlock';

export default function VisitPage() {
  return (
    <div className="kc-shell kc-editorial">
      <header className="kc-page-intro">
        <h1>Come <em>by.</em></h1>
        {!siteConfig.address && <p>Kiln &amp; Crema is a UK café concept. Reservations are for demonstration.</p>}
      </header>
      <div className="kc-split kc-visit-layout">
        <img src="/kiln/counter.webp" alt="A café counter with an espresso machine and timber shelving" />
        <VisitBlock />
      </div>
    </div>
  );
}
