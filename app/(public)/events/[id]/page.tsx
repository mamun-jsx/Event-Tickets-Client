import Link from "next/link";
import { Suspense } from "react";
import EventDetailsClient from "@/components/EventDetailsClient";

async function EventDetailsLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EventDetailsClient id={id} />;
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
          <div className="mt-6 flex h-56 items-center justify-center rounded-2xl border border-brand-soft bg-white">
            <span className="loading loading-spinner loading-lg text-brand-primary" />
          </div>
        }
      >
        <EventDetailsLoader params={params} />
      </Suspense>
    </section>
  );
}
