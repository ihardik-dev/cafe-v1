import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { UserRound } from 'lucide-react';
import { BasketDrawer } from '@/features/cart/BasketDrawer';
import { useAuthStore } from '@/features/auth/authStore';

export function Navbar() {
  const location = useLocation();
  const signedIn = useAuthStore((state) => state.isAuthenticated);
  const isAdmin = useAuthStore((state) => state.isAdmin);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={`kc-nav${location.pathname === '/' && !scrolled ? ' kc-nav-over-hero' : ''}`}>
      <a className="kc-skip" href="#main-content">Skip to content</a>
      <div className="kc-nav-inner">
        <Link className="kc-wordmark" to="/" aria-label="Kiln & Crema home">Kiln <em>&amp;</em> Crema</Link>
        <nav className="kc-nav-links" aria-label="Main navigation">
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/story">Story</NavLink>
          <NavLink to="/visit">Visit</NavLink>
        </nav>
        <div className="kc-nav-actions">
          <Link className="kc-nav-account" to={isAdmin ? '/admin' : signedIn ? '/profile' : '/login'}
            aria-label={isAdmin ? 'Admin dashboard' : signedIn ? 'Your account' : 'Log in'}>
            <UserRound size={19} aria-hidden="true" />
          </Link>
          <BasketDrawer />
        </div>
      </div>
    </header>
  );
}
