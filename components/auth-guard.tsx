'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { storage } from '@/lib/storage';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const auth = storage.getAuth();
    const isLoginPage = pathname === '/login';

    if (!auth.isAuthenticated && !isLoginPage) {
      router.replace('/login');
      return;
    }

    if (auth.isAuthenticated && isLoginPage) {
      router.replace('/dashboard');
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready && pathname !== '/login') {
    return <div className="flex min-h-screen items-center justify-center text-muted">Loading your planner...</div>;
  }

  return <>{children}</>;
}
