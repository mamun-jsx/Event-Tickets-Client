"use client";

import Link from "next/link";
import UserProfileCard from "@/components/UserProfileCard";
import { useGetDashboardStats } from "@/query/dashboard.query";

const AdminOverview = () => {
  const { data, isLoading, isError, error, refetch } = useGetDashboardStats();
  const stats = data?.data;

  return (
    <div className="space-y-6">
      {/* Current User Info Card */}
      <UserProfileCard />

      {isLoading && (
        <div className="flex h-44 items-center justify-center rounded-2xl border border-brand-soft bg-white">
          <span className="loading loading-spinner loading-md text-brand-primary" />
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
          <p className="text-sm font-semibold text-red-700">
            {(error as Error)?.message || "Failed to load admin stats."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-xs mt-2 border-none bg-brand-primary text-white"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Users */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Users
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.totalUsers ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">
              Attendees: {stats?.totalAttendees ?? 0} • Organizers:{" "}
              {stats?.totalOrganizers ?? 0}
            </p>
          </div>

          {/* Organizers */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Organizers
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.totalOrganizers ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">Active event hosts</p>
          </div>

          {/* Events */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Events
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.totalEvents ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">Listed across platform</p>
          </div>

          {/* Tickets Sold */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Tickets Sold
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.ticketsSold ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">
              Confirmed &amp; paid bookings
            </p>
          </div>

          {/* Total Revenue */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Ticket Revenue
            </p>
            <p className="mt-2 text-3xl font-extrabold text-brand-primary">
              ${stats?.totalRevenue ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">Successful Stripe sales</p>
          </div>

          {/* Cancelled Payments */}
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-red-600">
              Cancelled Bookings &amp; Refunds
            </p>
            <p className="mt-2 text-3xl font-extrabold text-red-600">
              ${stats?.cancelledAmount ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/65">
              {stats?.cancelledBookings ?? 0} cancelled ({stats?.cancelledTickets ?? 0} tickets)
            </p>
          </div>
        </div>
      )}

      {/* Quick Admin Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-soft bg-brand-soft/25 p-6">
        <div>
          <h3 className="text-base font-bold text-ink">Admin Control Panel</h3>
          <p className="mt-1 text-sm text-ink/75">
            Manage users, organizers, events, and monitor all platform payments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard/manage-users"
            className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Manage Users
          </Link>
          <Link
            href="/dashboard/manage-events"
            className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft"
          >
            Manage Events
          </Link>
          <Link
            href="/dashboard/manage-payments"
            className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft"
          >
            All Payments
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
