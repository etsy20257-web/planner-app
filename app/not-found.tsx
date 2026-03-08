import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="card max-w-lg p-10 text-center">
        <h1 className="text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted">The page you are looking for does not exist or may have been moved.</p>
        <Link href="/dashboard" className="btn-primary mt-6 inline-flex">Go to dashboard</Link>
      </div>
    </main>
  );
}
