export const instant = false;

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Total Users</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">All Events</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Total Payments</p>
          <p className="mt-2 text-2xl font-bold text-ink">$0</p>
        </div>
      </div>

      <div className="rounded-xl border border-brand-soft bg-brand-soft/25 p-6">
        <h2 className="text-base font-bold text-ink">
          Admin Dashboard (@admin)
        </h2>
        <p className="mt-1 text-sm text-ink/75">
          Manage users, update roles, block/unblock accounts, and monitor all
          platform payments here.
        </p>
      </div>
    </div>
  );
}
