"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type { VerifyPaymentResponse } from "@/types/booking.type";

export default function PaymentSuccessClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") || "";
  const queryClient = useQueryClient();
  const hasTriggeredRef = useRef(false);

  // Verify Stripe session on the backend, confirm booking, and deduct seats
  const { mutate, data, isPending, isError, error } = useMutation({
    mutationFn: (id: string) =>
      fetchClient.post("/bookings/verify-payment", {
        sessionId: id,
      }) as Promise<VerifyPaymentResponse>,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      await queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });

  useEffect(() => {
    if (sessionId && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      mutate(sessionId);
    }
  }, [sessionId, mutate]);

  if (!sessionId) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h1 className="text-xl font-bold text-red-700">
          Missing Payment Session
        </h1>
        <p className="mt-2 text-sm text-red-600">
          No Stripe session ID was found in the URL.
        </p>
        <Link
          href="/events"
          className="btn btn-sm mt-5 border-none bg-brand-primary text-white hover:bg-brand-secondary"
        >
          Browse Events
        </Link>
      </div>
    );
  }

  if (isPending || (!data && !isError)) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-brand-soft bg-white p-10 text-center shadow-sm">
        <span className="loading loading-spinner loading-lg text-brand-primary" />
        <h1 className="mt-4 text-lg font-bold text-ink">
          Verifying Your Payment...
        </h1>
        <p className="mt-1 text-sm text-ink/65">
          Please wait while we confirm your booking and reserve your seats.
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h1 className="text-xl font-bold text-red-700">
          Payment Verification Failed
        </h1>
        <p className="mt-2 text-sm text-red-600">
          {(error as Error)?.message || "Could not verify your payment."}
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => mutate(sessionId)}
            className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Retry Verification
          </button>
          <Link
            href="/events"
            className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft"
          >
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const booking = data?.data;

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-brand-accent bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-3xl font-bold text-brand-primary">
        ✓
      </div>

      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
        Successfully Done Your Payment!
      </h1>
      <p className="mt-2 text-sm text-ink/75">
        Your ticket has been confirmed. Please check your tickets in your
        dashboard.
      </p>

      {booking && (
        <div className="mt-6 rounded-2xl border border-brand-soft bg-brand-soft/20 p-4 text-left text-sm text-ink">
          <p className="font-bold text-brand-primary">
            {booking.event?.title || "Event Ticket"}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-ink/80">
            <p>
              Quantity:{" "}
              <span className="font-semibold text-ink">{booking.quantity}</span>
            </p>
            <p>
              Total Paid:{" "}
              <span className="font-semibold text-brand-primary">
                ${booking.totalAmount}
              </span>
            </p>
            <p>
              Payment:{" "}
              <span className="font-semibold capitalize text-brand-primary">
                {booking.paymentStatus}
              </span>
            </p>
            <p>
              Status:{" "}
              <span className="font-semibold capitalize text-brand-primary">
                {booking.bookingStatus}
              </span>
            </p>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/dashboard/my-ticket"
          className="btn border-none bg-brand-primary px-6 text-white hover:bg-brand-secondary"
        >
          Please Check My Tickets →
        </Link>
        <Link
          href="/events"
          className="btn border-brand-accent bg-white px-6 text-ink hover:bg-brand-soft"
        >
          Browse More Events
        </Link>
      </div>
    </div>
  );
}
