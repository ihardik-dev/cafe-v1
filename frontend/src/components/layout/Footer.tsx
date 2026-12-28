import { Link } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/authStore';

export function Footer() {
  const signedIn = useAuthStore((state) => state.isAuthenticated);

  return (
    <footer className="kc-footer">
      <div className="kc-shell kc-footer-inner">
        <div>
          <Link className="kc-wordmark" to="/">Kiln <em>&amp;</em> Crema</Link>
          <p>Espresso bar &amp; bakery</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/menu">Menu</Link>
          <Link to="/story">Story</Link>
          <Link to="/visit">Visit</Link>
          <Link to={signedIn ? '/orders' : '/login'}>{signedIn ? 'Order history' : 'Log in'}</Link>
        </nav>
      </div>
    </footer>
  );
}
