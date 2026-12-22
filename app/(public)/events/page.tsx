import Link from "next/link";

const SAMPLE_EVENTS = [
  { id: "1", title: "Next.js Conf 2026", date: "Jan 15, 2027", price: "$49", seats: 120 },
  { id: "2", title: "Dhaka Music Fest", date: "Feb 02, 2027", price: "$25", seats: 85 },
  { id: "3", title: "AI & Cloud Summit", date: "Feb 20, 2027", price: "$60", seats: 40 },
];

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-6xl bg-white px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Upcoming Events
          </h1>
          <p className="mt-1 text-sm text-ink/70">
            Browse available events and book your seat.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_EVENTS.map((event) => (
          <div
            key={event.id}
            className="flex flex-col justify-between rounded-xl border border-brand-soft bg-white p-5 shadow-sm transition-colors hover:border-brand-accent"
          >
            <div>
              <span className="inline-block rounded-md bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
                {event.date}
              </span>
              <h2 className="mt-2.5 text-lg font-bold text-ink">{event.title}</h2>
              <p className="mt-2 text-sm text-ink/70">
                Available Seats:{" "}
                <span className="font-semibold text-ink">{event.seats}</span>
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-brand-soft pt-4">
              <span className="text-base font-bold text-brand-primary">
                {event.price}
              </span>
              <Link
                href={`/events/${event.id}`}
                className="rounded-lg bg-brand-primary px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-brand-secondary"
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
