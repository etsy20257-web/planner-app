export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-muted">{label}</p>
      <h3 className="mt-3 text-2xl font-bold">{value}</h3>
    </div>
  );
}
