import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="card overflow-hidden p-8 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles size={16} />
            Planner Hub Pro
          </div>
          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Build calm, clarity, and momentum with one elegant planner platform.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Manage life, work, health, fitness, goals, and notes in one clean dashboard with PDF export, social links, and responsive design.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary gap-2">
              Open dashboard
              <ArrowRight size={16} />
            </Link>
            <Link href="/login" className="btn-secondary gap-2">
              <ShieldCheck size={16} />
              Secure login
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {[
            'Daily focus boards',
            'Weekly overview cards',
            'Medical and health tracking',
            'PDF-ready planner exports',
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-border bg-primary/5 p-5">
              <p className="font-semibold">{item}</p>
              <p className="mt-2 text-sm text-muted">Beautifully organized for fast use on any screen.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
