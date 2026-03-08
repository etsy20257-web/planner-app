'use client';

import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { DEMO_PASSWORD } from '@/lib/constants';
import { storage } from '@/lib/storage';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (password !== DEMO_PASSWORD) {
      setError('Incorrect password. Use the demo password from the README.');
      return;
    }

    storage.setAuth({ isAuthenticated: true, rememberMe });
    router.push('/dashboard');
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/15 via-transparent to-secondary/15 px-4">
      <section className="card glass w-full max-w-md p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
          <LockKeyhole size={24} />
        </div>
        <h1 className="mt-6 text-center text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-center text-muted">Secure access for your personal planner dashboard.</p>

        <div className="mt-8 space-y-4">
          <div className="relative">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? 'text' : 'password'}
              className="input pr-12"
              placeholder="Enter password"
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
              onClick={() => setShowPassword((current) => !current)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <label className="flex items-center gap-3 text-sm text-muted">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
            Remember me on this device
          </label>

          {error ? <p className="text-sm text-red-500">{error}</p> : null}

          <button onClick={handleLogin} className="btn-primary w-full">Login</button>
        </div>

        <div className="mt-6 rounded-2xl bg-primary/5 p-4 text-sm text-muted">
          This starter uses a secure demo password pattern and local session storage, so it can be upgraded later with Supabase, Firebase, or NextAuth.
        </div>
      </section>
    </main>
  );
}
