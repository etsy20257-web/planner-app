import { AppShell } from '@/components/app-shell';
import { PlannerCard } from '@/components/planner-card';
import { plannerCategories } from '@/lib/constants';

export default function PlannersPage() {
  return (
    <AppShell>
      <section className="space-y-6">
        <div className="card p-6">
          <h1 className="text-3xl font-bold">Planner categories</h1>
          <p className="mt-2 text-muted">Choose any planner and switch between daily, weekly, and monthly views.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {plannerCategories.map((category) => (
            <PlannerCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </AppShell>
  );
}
