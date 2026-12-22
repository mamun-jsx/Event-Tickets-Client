"use client";

import Link from "next/link";
import EventCard from "@/components/EventCard";
import { useGetAllEvents } from "@/query/event.query";

const FeatureEvents = () => {
  // Fetch the latest 8 events from the backend
  const { data, isLoading, isError, error, refetch } = useGetAllEvents({
    sortBy: "createdAt",
    sortOrder: "desc",
    limit: 8,
  });

  const events = data?.data || [];

  return (
    <section className="mx-auto w-full max-w-6xl bg-white px-4 py-14 sm:px-6">
      {/* Top Area */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="badge badge-sm border-brand-accent bg-brand-soft font-semibold text-brand-primary">
            Featured
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Upcoming Events
          </h2>
          <p className="mt-1 max-w-xl text-sm text-ink/70">
            Explore the latest concerts, tech conferences, and workshops
            happening near you.
          </p>
        </div>

        <Link
          href="/events"
          className="btn btn-sm self-start border-brand-primary bg-white text-brand-primary hover:border-brand-primary hover:bg-brand-primary hover:text-white sm:self-auto"
        >
          View All →
        </Link>
      </div>

      {/* Bottom Area */}
      {isLoading && (
        <div className="flex h-48 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-brand-primary" />
        </div>
      )}

      {isError && (
        <div role="alert" className="alert border border-red-200 bg-red-50 text-red-700">
          <span>
            {(error as Error)?.message || "Failed to load upcoming events."}
          </span>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-xs border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && events.length === 0 && (
        <div className="card border border-brand-soft bg-brand-soft/20 p-10 text-center">
          <p className="text-sm font-semibold text-ink">
            No upcoming events available right now.
          </p>
        </div>
      )}

      {!isLoading && !isError && events.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeatureEvents;
