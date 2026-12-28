import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Spinner } from '@/components/ui/Spinner';

function PageFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[50vh] items-center justify-center p-8"
    >
      <Spinner size="lg" />
    </div>
  );
}

export function PageOutlet() {
  const { pathname } = useLocation();

  return (
    <Suspense fallback={<PageFallback />}>
      <div className={pathname === '/' ? undefined : 'route-enter'} key={pathname}>
        <Outlet />
      </div>
    </Suspense>
  );
}
