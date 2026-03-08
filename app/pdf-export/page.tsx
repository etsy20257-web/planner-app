'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { storage } from '@/lib/storage';
import { PlannerEntry } from '@/lib/types';
import { exportEntriesToPdf } from '@/lib/utils';

export default function PdfExportPage() {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);

  useEffect(() => {
    setEntries(storage.getEntries());
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <h1 className="text-3xl font-bold">PDF export center</h1>
          <p className="mt-2 text-muted">Download all entries or return to individual planners for filtered view exports.</p>
        </section>
        <section className="card p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Export all planner data</h2>
              <p className="mt-2 text-muted">Current saved entries: {entries.length}</p>
            </div>
            <button onClick={() => exportEntriesToPdf(entries, 'all-planner-entries')} className="btn-primary gap-2">
              <Download size={16} />
              Download full PDF
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
