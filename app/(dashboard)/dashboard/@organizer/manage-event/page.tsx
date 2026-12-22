import CreateEventForm from "@/components/Event-Form/CreateEventForm";
import MyEventsTable from "@/components/Event-Form/MyEventsTable";

export const instant = false;

export default function ManageEventPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Events</h2>
        <p className="text-sm text-ink/65">
          Create a new event on the left and view or manage your events on the
          right.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Create Event Form */}
        <div className="lg:col-span-5">
          <CreateEventForm />
        </div>

        {/* Right: Logged-in Organizer Events Table */}
        <div className="h-full lg:col-span-7">
          <MyEventsTable />
        </div>
      </div>
    </div>
  );
}
