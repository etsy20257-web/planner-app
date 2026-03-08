'use client';

import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { storage } from '@/lib/storage';
import { PlannerEntry } from '@/lib/types';

export default function SettingsPage() {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setEntries(storage.getEntries());
  }, []);

  const monthlySummary = useMemo(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    return entries.filter((entry) => {
      const date = new Date(entry.updatedAt);
      return date.getMonth() === month && date.getFullYear() === year;
    }).length;
  }, [entries]);

  const exportBackup = () => {
    const payload = {
      profile: storage.getProfile(),
      socials: storage.getSocials(),
      entries: storage.getEntries(),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'planner-hub-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const payload = JSON.parse(text);
    if (payload.profile) storage.setProfile(payload.profile);
    if (payload.socials) storage.setSocials(payload.socials);
    if (payload.entries) storage.setEntries(payload.entries);
    setEntries(storage.getEntries());
    setMessage('Backup imported successfully. Refresh other pages to see the latest data.');
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <h1 className="text-3xl font-bold">Settings & tools</h1>
          <p className="mt-2 text-muted">Manage backups, productivity summaries, and app preferences.</p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="card p-6">
            <p className="text-sm text-muted">Monthly productivity summary</p>
            <h2 className="mt-3 text-4xl font-bold">{monthlySummary}</h2>
            <p className="mt-2 text-muted">Entries updated this month.</p>
          </div>
          <div className="card p-6">
            <p className="text-sm text-muted">Printable templates</p>
            <h2 className="mt-3 text-4xl font-bold">Ready</h2>
            <p className="mt-2 text-muted">Use PDF export from any planner view for print-friendly pages.</p>
          </div>
          <div className="card p-6">
            <p className="text-sm text-muted">Notifications</p>
            <h2 className="mt-3 text-4xl font-bold">Future-ready</h2>
            <p className="mt-2 text-muted">The project is structured to allow reminder services later.</p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-2xl font-bold">Backup data</h2>
            <p className="mt-2 text-muted">Export your planners, profile, and socials into one file.</p>
            <button onClick={exportBackup} className="btn-primary mt-6 gap-2">
              <Download size={16} />
              Export backup
            </button>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold">Import data</h2>
            <p className="mt-2 text-muted">Restore a previously exported Planner Hub backup.</p>
            <label className="btn-secondary mt-6 inline-flex cursor-pointer gap-2">
              <Upload size={16} />
              Choose backup file
              <input type="file" accept="application/json" className="hidden" onChange={importBackup} />
            </label>
            {message ? <p className="mt-4 text-sm text-primary">{message}</p> : null}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
