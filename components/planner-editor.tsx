'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Plus, Search } from 'lucide-react';
import { PlannerCategory, PlannerEntry, PlannerView } from '@/lib/types';
import { createId, exportEntriesToPdf } from '@/lib/utils';
import { storage } from '@/lib/storage';
import { EntryCard } from './entry-card';

const views: PlannerView[] = ['daily', 'weekly', 'monthly'];
const colors = ['#4f46e5', '#ec4899', '#0ea5e9', '#22c55e', '#f97316'];

export function PlannerEditor({ category }: { category: PlannerCategory }) {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);
  const [query, setQuery] = useState('');
  const [selectedView, setSelectedView] = useState<PlannerView>('daily');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('2026-01-01');
  const [time, setTime] = useState('09:00');
  const [reminder, setReminder] = useState('');
  const [tags, setTags] = useState('');
  const [labelColor, setLabelColor] = useState(colors[0]);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setEntries(storage.getEntries());
  }, []);

  useEffect(() => {
    const draftKey = `${category.slug}-${selectedView}`;
    const drafts = storage.getDraft();
    const saved = drafts[draftKey];
    if (saved) {
      setContent(saved);
    }
  }, [category.slug, selectedView]);

  useEffect(() => {
    const draftKey = `${category.slug}-${selectedView}`;
    const drafts = storage.getDraft();
    storage.setDraft({ ...drafts, [draftKey]: content });
  }, [category.slug, content, selectedView]);

  const filteredEntries = useMemo(() => {
    return entries
      .filter((entry) => entry.plannerSlug === category.slug)
      .filter((entry) => entry.view === selectedView)
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.content} ${entry.tags.join(' ')}`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      })
      .sort((a, b) => Number(new Date(b.updatedAt)) - Number(new Date(a.updatedAt)));
  }, [category.slug, entries, query, selectedView]);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setDate('2026-01-01');
    setTime('09:00');
    setReminder('');
    setTags('');
    setLabelColor(colors[0]);
    setEditingId(null);
  };

  const persistEntries = (nextEntries: PlannerEntry[]) => {
    setEntries(nextEntries);
    storage.setEntries(nextEntries);
  };

  const saveEntry = () => {
    const now = new Date().toISOString();
    const item: PlannerEntry = {
      id: editingId ?? createId(),
      plannerSlug: category.slug,
      title: title || `${category.title} entry`,
      content,
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      labelColor,
      isFavorite: false,
      view: selectedView,
      date,
      time,
      reminder,
      createdAt: now,
      updatedAt: now,
    };

    if (editingId) {
      const current = entries.find((entry) => entry.id === editingId);
      persistEntries(entries.map((entry) => (entry.id === editingId ? { ...item, isFavorite: current?.isFavorite ?? false, createdAt: current?.createdAt ?? now } : entry)));
    } else {
      persistEntries([item, ...entries]);
    }

    resetForm();
  };

  const editEntry = (entry: PlannerEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setContent(entry.content);
    setDate(entry.date);
    setTime(entry.time ?? '09:00');
    setReminder(entry.reminder ?? '');
    setTags(entry.tags.join(', '));
    setLabelColor(entry.labelColor);
    setSelectedView(entry.view);
  };

  const deleteEntry = (id: string) => {
    persistEntries(entries.filter((entry) => entry.id !== id));
  };

  const duplicateEntry = (entry: PlannerEntry) => {
    const now = new Date().toISOString();
    const clone = { ...entry, id: createId(), title: `${entry.title} (Copy)`, createdAt: now, updatedAt: now };
    persistEntries([clone, ...entries]);
  };

  const toggleFavorite = (id: string) => {
    persistEntries(entries.map((entry) => (entry.id === id ? { ...entry, isFavorite: !entry.isFavorite, updatedAt: new Date().toISOString() } : entry)));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <section className="card p-5">
        <div className="flex flex-wrap gap-2">
          {views.map((view) => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={selectedView === view ? 'btn-primary px-4 py-2 capitalize' : 'btn-secondary px-4 py-2 capitalize'}
            >
              {view}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="Entry title" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} className="input min-h-40 resize-y" placeholder="Write your planner notes here..." />

          <div className="grid gap-4 md:grid-cols-2">
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="input" min="2026-01-01" />
            <input value={time} onChange={(e) => setTime(e.target.value)} type="time" className="input" />
          </div>

          <input value={reminder} onChange={(e) => setReminder(e.target.value)} type="datetime-local" className="input" min="2026-01-01T00:00" />
          <input value={tags} onChange={(e) => setTags(e.target.value)} className="input" placeholder="Tags separated by commas" />

          <div>
            <p className="mb-2 text-sm text-muted">Color label</p>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setLabelColor(color)}
                  className="h-8 w-8 rounded-full border-2"
                  style={{ backgroundColor: color, borderColor: labelColor === color ? '#0f172a' : 'transparent' }}
                  aria-label={color}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={saveEntry} className="btn-primary flex-1 gap-2">
              <Plus size={16} />
              {editingId ? 'Update entry' : 'Save entry'}
            </button>
            <button onClick={resetForm} className="btn-secondary flex-1">Reset</button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="card p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} className="input pl-10" placeholder="Search entries" />
            </div>
            <button onClick={() => exportEntriesToPdf(filteredEntries, `${category.title}-${selectedView}`)} className="btn-secondary gap-2">
              <Download size={16} />
              Export this view as PDF
            </button>
          </div>
        </div>

        {filteredEntries.length ? (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={editEntry}
                onDelete={deleteEntry}
                onDuplicate={duplicateEntry}
                onFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <h3 className="text-xl font-semibold">No entries yet</h3>
            <p className="mt-2 text-muted">Create your first {selectedView} entry for {category.title}.</p>
          </div>
        )}
      </section>
    </div>
  );
}
