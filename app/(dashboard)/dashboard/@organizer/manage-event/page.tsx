import CreateEventForm from "@/components/Event-Form/CreateEventForm";

export const instant = false;

const SAMPLE_ORGANIZER_EVENTS = [
  {
    id: "1",
    title: "Next.js Conf 2027",
    category: "Conference",
    date: "Jan 15, 2027",
    price: "$49",
    seats: "120 / 120",
    status: "upcoming",
  },
  {
    id: "2",
    title: "AI & Cloud Workshop",
    category: "Workshop",
    date: "Feb 10, 2027",
    price: "$30",
    seats: "45 / 50",
    status: "upcoming",
  },
];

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

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Create Event Form */}
        <div className="lg:col-span-5">
          <CreateEventForm />
        </div>

        {/* Right: Organizer Events Table */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
              <h3 className="text-base font-bold text-ink">My Events</h3>
              <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
                {SAMPLE_ORGANIZER_EVENTS.length} Events
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="table w-full text-sm text-ink">
                <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                  <tr>
                    <th>Event</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Price</th>
                    <th>Seats</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_ORGANIZER_EVENTS.map((ev) => (
                    <tr
                      key={ev.id}
                      className="border-b border-brand-soft/60 hover:bg-brand-soft/15"
                    >
                      <td className="font-semibold text-ink">{ev.title}</td>
                      <td>
                        <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-primary">
                          {ev.category}
                        </span>
                      </td>
                      <td className="text-ink/75">{ev.date}</td>
                      <td className="font-semibold text-brand-primary">
                        {ev.price}
                      </td>
                      <td className="text-ink/80">{ev.seats}</td>
                      <td>
                        <span className="rounded-full border border-brand-accent bg-white px-2.5 py-0.5 text-xs font-medium capitalize text-brand-primary">
                          {ev.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            className="btn btn-xs border-brand-accent bg-white text-ink hover:bg-brand-soft"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-xs border-none bg-red-600 text-white hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
