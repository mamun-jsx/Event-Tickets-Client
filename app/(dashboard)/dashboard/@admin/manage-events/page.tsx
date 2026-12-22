import EventsManagementTable from "@/components/Admin-Components/EventsManagementTable";

export const instant = false;

export default function AdminManageEventsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Events</h2>
        <p className="text-sm text-ink/65">
          Search, filter by category, sort, and inspect all events across the
          platform.
        </p>
      </div>

      <EventsManagementTable />
    </div>
  );
}
