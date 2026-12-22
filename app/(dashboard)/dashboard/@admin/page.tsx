export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">Total Users</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">All Events</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">Total Payments</p>
          <p className="mt-2 text-2xl font-bold">$0</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-base font-semibold">Admin Dashboard (@admin)</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Manage users, update roles, block/unblock accounts, and monitor all platform payments here.
        </p>
      </div>
    </div>
  );
}
