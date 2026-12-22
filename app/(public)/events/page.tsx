"use client";

import { useState } from "react";
import EventCard from "@/components/EventCard";
import { useGetAllEvents } from "@/query/event.query";

const CATEGORIES = [
  "",
  "Concert",
  "Conference",
  "Workshop",
  "Sports",
  "Festival",
  "Other",
];

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState<"createdAt" | "price" | "date">("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, refetch } = useGetAllEvents({
    search: search.trim() || undefined,
    category: category || undefined,
    sortBy,
    sortOrder,
    page,
    limit: 9,
  });

  const events = data?.data || [];
  const pagination = data?.pagination;

  return (
    <section className="mx-auto max-w-6xl bg-white px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink">
          Upcoming Events
        </h1>
        <p className="mt-1 text-sm text-ink/70">
          Browse available events, filter by category, and book your seat.
        </p>
      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-brand-soft bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.filter(Boolean).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value as "createdAt" | "price" | "date");
            setPage(1);
          }}
          className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
        >
          <option value="createdAt">Sort: Newest</option>
          <option value="date">Sort: Event Date</option>
          <option value="price">Sort: Price</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value as "asc" | "desc");
            setPage(1);
          }}
          className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
        >
          <option value="desc">Order: Descending</option>
          <option value="asc">Order: Ascending</option>
        </select>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex h-56 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-brand-primary" />
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-semibold text-red-700">
            {(error as Error)?.message || "Failed to load events."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-sm mt-3 border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && events.length === 0 && (
        <div className="rounded-2xl border border-brand-soft bg-brand-soft/20 p-10 text-center">
          <h2 className="text-lg font-bold text-ink">No Events Found</h2>
          <p className="mt-1 text-sm text-ink/70">
            Try changing your search or category filter.
          </p>
        </div>
      )}

      {/* Events Grid */}
      {!isLoading && !isError && events.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm font-medium text-ink">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
