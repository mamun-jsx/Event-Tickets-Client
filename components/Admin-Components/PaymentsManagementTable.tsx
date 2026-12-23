"use client";

import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/Pagination";
import { useGetAllBookings } from "@/query/booking.query";

const PaymentsManagementTable = () => {
  const [page, setPage] = useState(1);
  const [paymentStatus, setPaymentStatus] = useState("");
  const limit = 10;

  const { data, isLoading, isError, error, refetch } = useGetAllBookings(
    page,
    limit,
    paymentStatus
  );

  const bookings = data?.data || [];
  const pagination = data?.pagination;
  const totalBookings = pagination?.total ?? bookings.length;

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-brand-soft bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <label
            htmlFor="payment-status-filter"
            className="text-sm font-medium text-ink"
          >
            Payment Status:
          </label>
          <select
            id="payment-status-filter"
            value={paymentStatus}
            onChange={(e) => {
              setPaymentStatus(e.target.value);
              setPage(1);
            }}
            className="select select-sm border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
          >
            <option value="">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <span className="self-start rounded-full bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-primary sm:self-auto">
          {totalBookings} Total Transactions
        </span>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
          <h3 className="text-base font-bold text-ink">
            All Platform Payments &amp; Bookings
          </h3>
        </div>

        {isLoading && (
          <div className="flex h-48 items-center justify-center">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        )}

        {isError && (
          <div className="p-6 text-center">
            <p className="text-sm font-semibold text-red-600">
              {(error as Error)?.message || "Failed to load payments."}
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

        {!isLoading && !isError && bookings.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-ink">
              No payment records found
            </p>
            <p className="mt-1 text-xs text-ink/60">
              Transactions will appear here once attendees book tickets.
            </p>
          </div>
        )}

        {!isLoading && !isError && bookings.length > 0 && (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm text-ink">
              <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                <tr>
                  <th>Customer</th>
                  <th>Event</th>
                  <th>Tickets</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Booking</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => {
                  const customerName =
                    typeof b.user === "object" && b.user !== null
                      ? b.user.fullName
                      : "Attendee";
                  const customerEmail =
                    typeof b.user === "object" && b.user !== null
                      ? b.user.email
                      : "";
                  const createdDate = new Date(b.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  );

                  return (
                    <tr
                      key={b._id}
                      className="border-b border-brand-soft/60 last:border-b-0 hover:bg-brand-soft/20"
                    >
                      <td className="py-3.5">
                        <div className="font-bold text-ink">{customerName}</div>
                        {customerEmail && (
                          <div className="text-xs text-ink/60">
                            {customerEmail}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5">
                        {b.event?._id ? (
                          <Link
                            href={`/events/${b.event._id}`}
                            className="font-semibold text-ink hover:text-brand-primary hover:underline"
                          >
                            {b.event.title}
                          </Link>
                        ) : (
                          <span className="text-ink/60">Event Removed</span>
                        )}
                      </td>

                      <td className="py-3.5 font-medium text-ink">
                        {b.quantity}
                      </td>

                      <td className="py-3.5 font-bold text-brand-primary">
                        ${b.totalAmount}
                      </td>

                      <td className="py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                            b.paymentStatus === "paid"
                              ? "bg-brand-soft text-brand-primary"
                              : b.paymentStatus === "refunded"
                              ? "bg-zinc-100 text-zinc-700"
                              : b.paymentStatus === "failed"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {b.paymentStatus}
                        </span>
                      </td>

                      <td className="py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                            b.bookingStatus === "cancelled"
                              ? "bg-red-100 text-red-700"
                              : "border border-brand-accent bg-white text-ink"
                          }`}
                        >
                          {b.bookingStatus}
                        </span>
                      </td>

                      <td className="py-3.5 text-ink/75">{createdDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!isLoading && !isError && pagination && pagination.totalPages > 1 && (
        <div className="px-1">
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
};

export default PaymentsManagementTable;
