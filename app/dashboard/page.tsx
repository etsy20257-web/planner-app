'use client';

import Link from 'next/link';
import { Activity, CalendarClock, Droplets, HeartPulse, MoonStar, Plus } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PlannerCard } from '@/components/planner-card';
import { plannerCategories } from '@/lib/constants';
import { storage } from '@/lib/storage';
import { useEffect, useMemo, useState } from 'react';
import { PlannerEntry } from '@/lib/types';
import { formatDateTime } from '@/lib/utils';

export default function DashboardPage() {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);

  useEffect(() => {
    setEntries(storage.getEntries());
  }, []);

  const recentEntries = useMemo(
    () => [...entries].sort((a, b) => Number(new Date(b.updatedAt)) - Number(new Date(a.updatedAt))).slice(0, 5),
    [entries],
  );

  const favorites = entries.filter((entry) => entry.isFavorite).length;

  const widgets = [
    { label: 'Recent entries', value: String(entries.length), icon: CalendarClock },
    { label: 'Favorite plans', value: String(favorites), icon: HeartPulse },
    { label: 'Water tracker', value: '6 / 8 cups', icon: Droplets },
    { label: 'Sleep tracker', value: '7.5 hours', icon: MoonStar },
    { label: 'Mood tracker', value: 'Focused', icon: Activity },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-primary">Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold">Your planning command center</h1>
              <p className="mt-2 max-w-2xl text-muted">Track work, health, habits, school, events, and personal routines from one premium dashboard.</p>
            </div>
            <Link href="/planners/daily-planner" className="btn-primary gap-2">
              <Plus size={16} />
              Quick add entry
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {widgets.map((widget) => {
            const Icon = widget.icon;
            return (
              <div key={widget.label} className="card p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted">{widget.label}</p>
                  <Icon size={18} className="text-primary" />
                </div>
                <h3 className="mt-4 text-2xl font-bold">{widget.value}</h3>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Categories</h2>
                <p className="mt-2 text-muted">Explore the most popular planner types in one place.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {plannerCategories.slice(0, 8).map((category) => (
                <PlannerCard key={category.slug} category={category} />
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold">Recently edited planners</h2>
            <p className="mt-2 text-muted">Jump back into your latest work and keep momentum high.</p>

            <div className="mt-6 space-y-4">
              {recentEntries.length ? (
                recentEntries.map((entry) => (
                  <Link key={entry.id} href={`/planners/${entry.plannerSlug}`} className="block rounded-3xl border border-border p-4 transition hover:border-primary/50 hover:bg-primary/5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{entry.title}</p>
                        <p className="mt-2 text-sm text-muted line-clamp-2">{entry.content}</p>
                      </div>
                      <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs capitalize text-secondary">{entry.view}</span>
                    </div>
                    <p className="mt-3 text-xs text-muted">Last edited {formatDateTime(entry.updatedAt)}</p>
                  </Link>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-border p-8 text-center text-muted">
                  No planner activity yet. Start with a daily, weekly, or monthly plan.
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
