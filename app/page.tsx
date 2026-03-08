import { AppShell } from '@/components/app-shell';
import { Hero } from '@/components/hero';
import { PlannerCard } from '@/components/planner-card';
import { StatCard } from '@/components/stat-card';
import { plannerCategories, quickStats } from '@/lib/constants';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Hero />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickStats.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </section>

        <section className="card p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Planner categories</h2>
              <p className="mt-2 text-muted">All planners include daily, weekly, and monthly views.</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {plannerCategories.map((category) => (
              <PlannerCard key={category.slug} category={category} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
