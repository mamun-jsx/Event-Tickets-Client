export const instant = false;

export default function AttendeeDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">My Bookings</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Upcoming Events</p>
          <p className="mt-2 text-2xl font-bold text-ink">0</p>
        </div>
        <div className="rounded-xl border border-brand-soft bg-white p-5">
          <p className="text-xs font-semibold text-brand-primary">Total Spent</p>
          <p className="mt-2 text-2xl font-bold text-ink">$0</p>
        </div>
      </div>

      <div className="rounded-xl border border-brand-soft bg-brand-soft/25 p-6">
        <h2 className="text-base font-bold text-ink">
          Attendee Dashboard (@attendee)
        </h2>
        <p className="mt-1 text-sm text-ink/75">
          Your purchased tickets, booking history, and payment receipts will
          appear here.
        </p>
      </div>
    </div>
  );
}
