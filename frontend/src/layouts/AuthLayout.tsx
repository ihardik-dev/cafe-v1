import { PageOutlet } from '@/routes/PageOutlet';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/site';
import '@/pages/kiln.css';

export function AuthLayout() {
  return (
    <div className="kc-site flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link to="/" className="kc-text-link"><ArrowLeft size={16} aria-hidden="true" /> Back to {siteConfig.brandName}</Link>
        <div className="rounded-md border border-border-normal bg-surface-primary p-6 sm:p-8">
          <PageOutlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
