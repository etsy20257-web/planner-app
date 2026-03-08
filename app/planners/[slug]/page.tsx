import { notFound } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { PlannerEditor } from '@/components/planner-editor';
import { plannerCategories } from '@/lib/constants';

export default async function PlannerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = plannerCategories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-primary">{category.title}</p>
          <h1 className="mt-2 text-3xl font-bold">Plan with daily, weekly, and monthly structure</h1>
          <p className="mt-2 max-w-2xl text-muted">{category.description} Add notes, deadlines, reminders, labels, favorites, and PDF exports in one clean workflow.</p>
        </section>
        <PlannerEditor category={category} />
      </div>
    </AppShell>
  );
}
