export const instant = false;

export default function OrganizerDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Published Events</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Tickets Sold</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Total Revenue</p>
          <p className="mt-2 text-2xl font-bold text-ink">$0</p>
        </div>
      </div>

      <div className="rounded-xl border border-brand-soft bg-brand-soft/25 p-6">
        <h2 className="text-base font-bold text-ink">
          Organizer Dashboard (@organizer)
        </h2>
        <p className="mt-1 text-sm text-ink/75">
          Create and manage your events, monitor seat availability, and check
          attendee bookings here.
        </p>
      </div>
    </div>
  );
}
