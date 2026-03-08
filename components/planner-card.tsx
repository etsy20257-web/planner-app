import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PlannerCategory } from '@/lib/types';
import { iconMap } from './icon-map';

export function PlannerCard({ category }: { category: PlannerCategory }) {
  const Icon = iconMap[category.icon] ?? iconMap.Calendar;

  return (
    <Link href={`/planners/${category.slug}`} className="card group block overflow-hidden p-5 transition hover:-translate-y-1 hover:border-primary/50">
      <div className={`inline-flex rounded-2xl bg-gradient-to-r ${category.color} p-3 text-white`}>
        <Icon size={22} />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{category.title}</h3>
          <p className="mt-2 text-sm text-muted">{category.description}</p>
        </div>
        <ArrowRight className="mt-1 transition group-hover:translate-x-1" size={18} />
      </div>
      <div className="mt-4 flex gap-2 text-xs text-muted">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">Daily</span>
        <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary">Weekly</span>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">Monthly</span>
      </div>
    </Link>
  );
}
