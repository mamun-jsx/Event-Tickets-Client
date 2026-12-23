"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useGetMyBookings } from "@/query/booking.query";
import type { BookingItem } from "@/types/booking.type";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80";

const MyTicketsList = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error, refetch } = useGetMyBookings();
  const bookings = data?.data || [];

  // Mutation to cancel a booking and restore event seats on the server
  const cancelMutation = useMutation({
    mutationFn: (bookingId: string) =>
      fetchClient.patch(`/bookings/${bookingId}/cancel`, {}),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });
      AppAlert.success(
        "Booking Cancelled",
        "Your booking has been cancelled and seats were restored."
      );
    },
    onError: (err: Error) => {
      AppAlert.error("Cancel Failed", err.message);
    },
  });

  const handleCancel = async (booking: BookingItem) => {
    const confirmed = await AppAlert.updateCancel(
      booking.event?.title || "this booking"
    );
    if (confirmed) {
      cancelMutation.mutate(booking._id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-ink">My Tickets</h2>
          <p className="text-sm text-ink/65">
            View all your booked tickets, event schedules, and payment status.
          </p>
        </div>

        <span className="rounded-full bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-primary">
          {bookings.length} Bookings
        </span>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-brand-soft bg-white">
          <span className="loading loading-spinner loading-md text-brand-primary" />
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-semibold text-red-700">
            {(error as Error)?.message || "Failed to load your tickets."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-xs mt-3 border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && bookings.length === 0 && (
        <div className="rounded-2xl border border-brand-soft bg-white p-10 text-center">
          <p className="text-base font-bold text-ink">No tickets booked yet</p>
          <p className="mt-1 text-sm text-ink/65">
            Explore upcoming events and book your first ticket!
          </p>
          <Link
            href="/events"
            className="btn btn-sm mt-4 border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Browse Events
          </Link>
        </div>
      )}

      {/* Booked Tickets Cards */}
      {!isLoading && !isError && bookings.length > 0 && (
        <div className="grid grid-cols-1 gap-4">
          {bookings.map((booking) => {
            const ev = booking.event;
            const eventDate = ev?.date
              ? new Date(ev.date).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })
              : "N/A";
            const bookedAt = new Date(booking.createdAt).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
                year: "numeric",
              }
            );
            const isCancelled = booking.bookingStatus === "cancelled";

            return (
              <div
                key={booking._id}
                className="flex flex-col gap-4 rounded-2xl border border-brand-soft bg-white p-4 shadow-sm transition-colors hover:border-brand-accent sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                {/* Event Image + Info */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-brand-soft/30 sm:w-36">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ev?.image || FALLBACK_IMAGE}
                      alt={ev?.title || "Event"}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {ev?.category && (
                        <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand-primary">
                          {ev.category}
                        </span>
                      )}
                      <span className="text-xs text-ink/60">
                        Booked on {bookedAt}
                      </span>
                    </div>

                    {ev?._id ? (
                      <Link
                        href={`/events/${ev._id}`}
                        className="block text-lg font-bold text-ink hover:text-brand-primary hover:underline"
                      >
                        {ev.title}
                      </Link>
                    ) : (
                      <p className="text-lg font-bold text-ink">
                        Event Unavailable
                      </p>
                    )}

                    <p className="text-xs text-ink/70">
                      {eventDate} • {ev?.location || "TBA"}
                    </p>
                  </div>
                </div>

                {/* Ticket, Payment & Cancel Action */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-soft pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-lg font-extrabold text-brand-primary">
                      ${booking.totalAmount}
                    </p>
                    <p className="text-xs font-medium text-ink/70">
                      {booking.quantity} Ticket(s)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        booking.paymentStatus === "paid"
                          ? "bg-brand-soft text-brand-primary"
                          : booking.paymentStatus === "refunded"
                          ? "bg-zinc-100 text-zinc-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {booking.paymentStatus}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        isCancelled
                          ? "bg-red-100 text-red-700"
                          : "border border-brand-accent bg-white text-ink"
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>

                    {!isCancelled && (
                      <button
                        type="button"
                        disabled={cancelMutation.isPending}
                        onClick={() => handleCancel(booking)}
                        className="btn btn-xs border-none bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyTicketsList;
