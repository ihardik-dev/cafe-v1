import { PageOutlet } from '@/routes/PageOutlet';
import { useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HealthStatusBadge } from '@/components/dev/HealthStatusBadge';
import '@/pages/kiln.css';

export function PublicLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="kc-site flex min-h-screen flex-col">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className={`kc-main${isHome ? ' kc-main-home' : ''}`}
      >
        <PageOutlet />
      </main>
      <Footer />
      {import.meta.env.DEV && import.meta.env.VITE_SHOW_HEALTH_BADGE === 'true' && (
        <HealthStatusBadge />
      )}
    </div>
  );
}

export default PublicLayout;
