"use client";

import { useGetEventById } from "@/query/event.query";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80";

export default function EventDetailsClient({ id }: { id: string }) {
  const { data, isLoading, isError, error, refetch } = useGetEventById(id);

  if (isLoading) {
    return (
      <div className="mt-6 flex h-56 items-center justify-center rounded-2xl border border-brand-soft bg-white">
        <span className="loading loading-spinner loading-lg text-brand-primary" />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-700">
          {(error as Error)?.message || "Event not found."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="btn btn-sm mt-3 border-none bg-brand-primary text-white hover:bg-brand-secondary"
        >
          Retry
        </button>
      </div>
    );
  }

  const event = data.data;
  const formattedDate = new Date(event.date).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const organizerName =
    typeof event.organizer === "object" && event.organizer !== null
      ? event.organizer.fullName
      : "Event Organizer";

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
      <div className="h-64 w-full overflow-hidden bg-brand-soft/30 sm:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image || FALLBACK_IMAGE}
          alt={event.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
            {event.category}
          </span>
          <span className="rounded-full border border-brand-accent px-3 py-1 text-xs font-semibold capitalize text-ink">
            {event.status}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
          {event.title}
        </h1>

        <div className="mt-4 grid gap-3 rounded-xl border border-brand-soft bg-brand-soft/20 p-4 text-sm text-ink sm:grid-cols-2">
          <p>
            <span className="font-semibold text-brand-primary">Date:</span>{" "}
            {formattedDate}
          </p>
          <p>
            <span className="font-semibold text-brand-primary">Location:</span>{" "}
            {event.location}
          </p>
          <p>
            <span className="font-semibold text-brand-primary">Organizer:</span>{" "}
            {organizerName}
          </p>
          <p>
            <span className="font-semibold text-brand-primary">Seats:</span>{" "}
            {event.availableSeats} / {event.totalSeats} available
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-base font-bold text-ink">About This Event</h2>
          <p className="mt-2 whitespace-pre-line leading-7 text-ink/80">
            {event.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-soft pt-6">
          <div>
            <p className="text-xs font-medium text-ink/60">Ticket Price</p>
            <p className="text-2xl font-bold text-brand-primary">
              ${event.price}
            </p>
          </div>

          <button
            type="button"
            disabled={event.availableSeats < 1}
            className="btn border-none bg-brand-primary px-8 text-white hover:bg-brand-secondary disabled:opacity-50"
          >
            {event.availableSeats < 1 ? "Sold Out" : "Book Ticket"}
          </button>
        </div>
      </div>
    </div>
  );
}
