export const instant = false;

export default function AdminManageEventsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Events</h2>
        <p className="text-sm text-ink/65">
          Review, monitor, update, or remove events across the platform.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
          <h3 className="text-base font-bold text-ink">Platform Events</h3>
          <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
            All Events
          </span>
        </div>

        <div className="p-8 text-center">
          <p className="text-sm font-semibold text-ink">
            All platform events table will be connected here
          </p>
          <p className="mt-1 text-xs text-ink/60">
            Admin can inspect seat counts, status, and manage any event.
          </p>
        </div>
      </div>
    </div>
  );
}
