import Link from "next/link";

const SAMPLE_EVENTS = [
  { id: "1", title: "Next.js Conf 2026", date: "Jan 15, 2027", price: "$49", seats: 120 },
  { id: "2", title: "Dhaka Music Fest", date: "Feb 02, 2027", price: "$25", seats: 85 },
  { id: "3", title: "AI & Cloud Summit", date: "Feb 20, 2027", price: "$60", seats: 40 },
];

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Upcoming Events</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Browse available events and book your seat.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_EVENTS.map((event) => (
          <div
            key={event.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <span className="text-xs font-medium text-indigo-600">{event.date}</span>
              <h2 className="mt-1 text-lg font-semibold">{event.title}</h2>
              <p className="mt-2 text-sm text-zinc-500">
                Available Seats: {event.seats}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
              <span className="text-base font-bold">{event.price}</span>
              <Link
                href={`/events/${event.id}`}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
