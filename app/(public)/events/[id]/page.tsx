import Link from "next/link";
import { Suspense } from "react";

async function EventDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mt-6 rounded-xl border border-brand-soft bg-white p-6 shadow-sm">
      <span className="inline-block rounded-md bg-brand-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary">
        Event ID: {id}
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
        Event Details Page
      </h1>
      <p className="mt-3 text-ink/75">
        Full event information, seat availability, and online ticket booking
        checkout will appear here once connected to the Express API.
      </p>
    </div>
  );
}

export default function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section className="mx-auto max-w-4xl bg-white px-4 py-12 sm:px-6">
      <Link
        href="/events"
        className="text-sm font-semibold text-brand-primary hover:text-brand-secondary"
      >
        ← Back to Events
      </Link>

      <Suspense
        fallback={
          <div className="mt-6 flex h-40 items-center justify-center rounded-xl border border-brand-soft bg-white">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        }
      >
        <EventDetailsContent params={params} />
      </Suspense>
    </section>
  );
}
