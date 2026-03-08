'use client';

import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { storage } from '@/lib/storage';
import { exportEntriesToPdf } from '@/lib/utils';
import { PlannerEntry } from '@/lib/types';

export default function NotesPage() {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);

  useEffect(() => {
    setEntries(storage.getEntries().filter((entry) => entry.plannerSlug === 'notes-notebook'));
  }, []);

  const favoriteNotes = useMemo(() => entries.filter((entry) => entry.isFavorite), [entries]);

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold">Notes & notebook</h1>
              <p className="mt-2 text-muted">Your personal note space with easy review and PDF export.</p>
            </div>
            <button onClick={() => exportEntriesToPdf(entries, 'notes-notebook')} className="btn-secondary">Export notes to PDF</button>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold">Total note entries</h2>
            <p className="mt-3 text-4xl font-bold">{entries.length}</p>
            <p className="mt-2 text-muted">Open the Notes / Notebook planner category to create and edit notes.</p>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-semibold">Favorite notes</h2>
            <p className="mt-3 text-4xl font-bold">{favoriteNotes.length}</p>
            <p className="mt-2 text-muted">Star important notes so they stay easy to find later.</p>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-2xl font-bold">Recent note previews</h2>
          <div className="mt-6 space-y-4">
            {entries.length ? (
              entries.slice(0, 8).map((entry) => (
                <div key={entry.id} className="rounded-3xl border border-border p-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: entry.labelColor }} />
                    <h3 className="font-semibold">{entry.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted">{entry.content}</p>
                </div>
              ))
            ) : (
              <p className="text-muted">No notes yet.</p>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
