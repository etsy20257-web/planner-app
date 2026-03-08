'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileDown, Home, LayoutDashboard, LogOut, Moon, NotebookPen, Settings, Share2, UserCircle2 } from 'lucide-react';
import { storage } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { useTheme } from './theme-provider';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/notes', label: 'Notes', icon: NotebookPen },
  { href: '/social-links', label: 'Social Links', icon: Share2 },
  { href: '/profile', label: 'Profile', icon: UserCircle2 },
  { href: '/pdf-export', label: 'PDF Export', icon: FileDown },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    storage.setAuth({ isAuthenticated: false, rememberMe: false });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-transparent to-secondary/10">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 md:flex-row md:px-6">
        <aside className="glass card h-fit w-full p-4 md:sticky md:top-4 md:w-72">
          <div className="mb-6 rounded-3xl bg-gradient-to-r from-primary to-secondary p-5 text-white">
            <p className="text-sm uppercase tracking-[0.2em] text-white/75">Planner Hub</p>
            <h2 className="mt-2 text-2xl font-bold">Plan beautifully every day</h2>
            <p className="mt-2 text-sm text-white/80">Modern planning for life, work, health, and focus.</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 transition',
                    active ? 'bg-primary text-white' : 'text-foreground hover:bg-primary/5',
                  )}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3">
            <button onClick={toggleTheme} className="btn-secondary w-full gap-2">
              <Moon size={16} />
              {theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
            </button>
            <button onClick={handleLogout} className="btn-primary w-full gap-2">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
