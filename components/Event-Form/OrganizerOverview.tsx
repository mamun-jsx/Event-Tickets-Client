"use client";

import Link from "next/link";
import UserProfileCard from "@/components/UserProfileCard";
import { useGetDashboardStats } from "@/query/dashboard.query";

const OrganizerOverview = () => {
  const { data, isLoading, isError, error, refetch } = useGetDashboardStats();
  const stats = data?.data;

  return (
    <div className="space-y-6">
      {/* Current User Info Card */}
      <UserProfileCard />

      {isLoading && (
        <div className="flex h-36 items-center justify-center rounded-2xl border border-brand-soft bg-white">
          <span className="loading loading-spinner loading-md text-brand-primary" />
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
          <p className="text-sm font-semibold text-red-700">
            {(error as Error)?.message || "Failed to load organizer stats."}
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Published Events
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.publishedEvents ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/60">Created by you</p>
          </div>

          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Tickets Sold
            </p>
            <p className="mt-2 text-3xl font-extrabold text-ink">
              {stats?.ticketsSold ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/60">Confirmed bookings</p>
          </div>

          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Total Revenue
            </p>
            <p className="mt-2 text-3xl font-extrabold text-brand-primary">
              ${stats?.totalRevenue ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/60">From confirmed tickets</p>
          </div>

          <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-brand-primary">
              Cancelled Tickets
            </p>
            <p className="mt-2 text-3xl font-extrabold text-red-600">
              {stats?.cancelledTickets ?? 0}
            </p>
            <p className="mt-1 text-xs text-ink/60">
              ${stats?.cancelledAmount ?? 0} cancelled value
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-soft bg-brand-soft/25 p-6">
        <div>
          <h3 className="text-base font-bold text-ink">
            Organizer Dashboard
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            Create new events, update schedules, and track your ticket sales.
          </p>
        </div>

        <Link
          href="/dashboard/manage-event"
          className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
        >
          Manage Events →
        </Link>
      </div>
    </div>
  );
};

export default OrganizerOverview;
