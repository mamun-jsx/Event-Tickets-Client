import Link from "next/link";

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        href="/events"
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back to Events
      </Link>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Event ID: {id}
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Event Details Page
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Full event information, seat availability, and online ticket booking
          checkout will appear here once connected to the Express API.
        </p>
      </div>
    </section>
  );
}
