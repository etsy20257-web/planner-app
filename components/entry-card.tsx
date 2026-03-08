import { Copy, Pencil, Star, Trash2 } from 'lucide-react';
import { PlannerEntry } from '@/lib/types';
import { formatDateTime } from '@/lib/utils';

interface EntryCardProps {
  entry: PlannerEntry;
  onEdit: (entry: PlannerEntry) => void;
  onDelete: (id: string) => void;
  onDuplicate: (entry: PlannerEntry) => void;
  onFavorite: (id: string) => void;
}

export function EntryCard({ entry, onEdit, onDelete, onDuplicate, onFavorite }: EntryCardProps) {
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: entry.labelColor }} />
            <h3 className="text-lg font-semibold">{entry.title}</h3>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase text-primary">{entry.view}</span>
          </div>
          <p className="mt-2 text-sm text-muted">{entry.content || 'No content added yet.'}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary px-3 py-2" onClick={() => onFavorite(entry.id)} aria-label="favorite">
            <Star size={16} className={entry.isFavorite ? 'fill-current text-amber-500' : ''} />
          </button>
          <button className="btn-secondary px-3 py-2" onClick={() => onEdit(entry)} aria-label="edit">
            <Pencil size={16} />
          </button>
          <button className="btn-secondary px-3 py-2" onClick={() => onDuplicate(entry)} aria-label="duplicate">
            <Copy size={16} />
          </button>
          <button className="btn-secondary px-3 py-2" onClick={() => onDelete(entry.id)} aria-label="delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>Date: {entry.date}</span>
        {entry.time ? <span>• Time: {entry.time}</span> : null}
        {entry.reminder ? <span>• Reminder: {entry.reminder}</span> : null}
        <span>• Last edited: {formatDateTime(entry.updatedAt)}</span>
      </div>

      {entry.tags.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-secondary/10 px-3 py-1 text-xs text-secondary">
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
