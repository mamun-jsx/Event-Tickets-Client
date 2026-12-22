export default function OrganizerDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">Published Events</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">Tickets Sold</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-500">Total Revenue</p>
          <p className="mt-2 text-2xl font-bold">$0</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-base font-semibold">Organizer Dashboard (@organizer)</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Create and manage your events, monitor seat availability, and check attendee bookings here.
        </p>
      </div>
    </div>
  );
}
