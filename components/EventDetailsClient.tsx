"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useGetEventById } from "@/query/event.query";

// Default banner image if the event has no custom image URL
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80";

interface CheckoutResponse {
  success: boolean;
  message: string;
  data: {
    checkoutUrl: string;
    sessionId: string;
    bookingId: string;
  };
}

export default function EventDetailsClient({ id }: { id: string }) {
  const router = useRouter();
  // 1. Get currently logged-in user from global AuthContext
  const { user } = useAuth();
  // 2. Track how many tickets the user wants to buy
  const [quantity, setQuantity] = useState(1);

  // 3. Fetch single event details from GET /events/:id
  const { data, isLoading, isError, error, refetch } = useGetEventById(id);

  // 4. TanStack Query mutation to create a Stripe Checkout Session on the backend
  const checkoutMutation = useMutation({
    mutationFn: (payload: { eventId: string; quantity: number }) =>
      fetchClient.post("/bookings/checkout", payload) as Promise<CheckoutResponse>,
    onSuccess: (res) => {
      // Redirect user to Stripe's hosted payment page
      if (res?.data?.checkoutUrl) {
        window.location.href = res.data.checkoutUrl;
      }
    },
    onError: (err: Error) => {
      AppAlert.error("Checkout Failed", err.message);
    },
  });

  // 5. Loading state while event details are fetching
  if (isLoading) {
    return (
      <div className="mt-6 flex h-56 items-center justify-center rounded-2xl border border-brand-soft bg-white">
        <span className="loading loading-spinner loading-lg text-brand-primary" />
      </div>
    );
  }

  // 6. Error state if event failed to load or does not exist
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

  // 7. Extract event fields and format date & organizer name for display
  const event = data.data;
  const formattedDate = new Date(event.date).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const organizerName =
    typeof event.organizer === "object" && event.organizer !== null
      ? event.organizer.fullName
      : "Event Organizer";

  // 8. Check seat availability and calculate total ticket price
  const isSoldOut = event.availableSeats < 1 || event.status === "cancelled";
  const totalAmount = event.price * quantity;

  // 9. Handle "Book & Pay Now" click: require login, then start Stripe Checkout
  const handleBookNow = async () => {
    // Redirect unauthenticated users to login and return here afterwards
    if (!user) {
      await AppAlert.error(
        "Login Required",
        "Please login first to book tickets."
      );
      router.push(`/login?callbackUrl=/events/${event._id}`);
      return;
    }

    checkoutMutation.mutate({
      eventId: event._id,
      quantity,
    });
  };

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
      {/* Event Banner Image */}
      <div className="h-64 w-full overflow-hidden bg-brand-soft/30 sm:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image || FALLBACK_IMAGE}
          alt={event.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6 sm:p-8">
        {/* Category & Status Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
            {event.category}
          </span>
          <span className="rounded-full border border-brand-accent px-3 py-1 text-xs font-semibold capitalize text-ink">
            {event.status}
          </span>
        </div>

        {/* Event Title */}
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
          {event.title}
        </h1>

        {/* Event Key Info Grid (Date, Location, Organizer, Seats) */}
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

        {/* Event Description */}
        <div className="mt-6">
          <h2 className="text-base font-bold text-ink">About This Event</h2>
          <p className="mt-2 whitespace-pre-line leading-7 text-ink/80">
            {event.description}
          </p>
        </div>

        {/* Ticket Quantity Selector & Stripe Checkout Button */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-soft pt-6">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-medium text-ink/60">Ticket Price</p>
              <p className="text-2xl font-bold text-brand-primary">
                ${totalAmount}
              </p>
              <p className="text-xs text-ink/60">${event.price} per ticket</p>
            </div>

            {!isSoldOut && (
              <div>
                <p className="mb-1 text-xs font-medium text-ink/60">Quantity</p>
                <div className="join">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="btn btn-sm join-item border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="btn btn-sm join-item pointer-events-none border-brand-accent bg-white px-4 font-bold text-ink">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= event.availableSeats}
                    onClick={() =>
                      setQuantity((q) => Math.min(event.availableSeats, q + 1))
                    }
                    className="btn btn-sm join-item border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <button
              type="button"
              disabled={isSoldOut || checkoutMutation.isPending}
              onClick={handleBookNow}
              className="btn border-none bg-brand-primary px-8 text-white hover:bg-brand-secondary disabled:opacity-50"
            >
              {event.status === "cancelled"
                ? "Cancelled"
                : event.availableSeats < 1
                ? "Sold Out"
                : checkoutMutation.isPending
                ? "Redirecting to Stripe..."
                : "Book & Pay Now"}
            </button>
            {!isSoldOut && (
              <p className="text-[11px] text-ink/60">
                Test Card: <span className="font-mono font-semibold text-ink">4242 4242 4242 4242</span> • Exp: <span className="font-mono">12/28</span> • CVC: <span className="font-mono">123</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
