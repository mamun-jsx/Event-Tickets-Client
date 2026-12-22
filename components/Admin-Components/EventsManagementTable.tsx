"use client";

import Link from "next/link";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Pagination from "@/components/Pagination";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useGetAllEvents } from "@/query/event.query";
import type { EventItem } from "@/types/event.type";

const CATEGORIES = [
  "",
  "Concert",
  "Conference",
  "Workshop",
  "Sports",
  "Festival",
  "Other",
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=300&q=80";

const EventsManagementTable = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState<
    "createdAt" | "date" | "price" | "availableSeats"
  >("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const limit = 8;
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error, refetch } = useGetAllEvents({
    search: search.trim() || undefined,
    category: category || undefined,
    sortBy,
    sortOrder,
    page,
    limit,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetchClient.delete(`/events/${id}`),
    onSuccess: async (_, deletedId) => {
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });
      await queryClient.invalidateQueries({ queryKey: ["event", deletedId] });
      AppAlert.success("Event Deleted", "The event has been removed.");
    },
    onError: (err: Error) => {
      AppAlert.error("Delete Failed", err.message);
    },
  });

  const handleDelete = async (ev: EventItem) => {
    const confirmed = await AppAlert.confirmDelete(ev.title);
    if (confirmed) {
      deleteMutation.mutate(ev._id);
    }
  };

  const events = data?.data || [];
  const pagination = data?.pagination;
  const totalEvents = pagination?.total ?? events.length;

  return (
    <div className="space-y-4">
      {/* Search, Category Filter & Sort Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-brand-soft bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          placeholder="Search event title or location..."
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
            setSortBy(
              e.target.value as
                | "createdAt"
                | "date"
                | "price"
                | "availableSeats"
            );
            setPage(1);
          }}
          className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
        >
          <option value="createdAt">Sort: Newest</option>
          <option value="date">Sort: Event Date</option>
          <option value="price">Sort: Price</option>
          <option value="availableSeats">Sort: Available Seats</option>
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

      {/* Events Table Card */}
      <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
          <h3 className="text-base font-bold text-ink">All Platform Events</h3>
          <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
            {totalEvents} Events
          </span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex h-48 items-center justify-center">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="p-6 text-center">
            <p className="text-sm font-semibold text-red-600">
              {(error as Error)?.message || "Failed to load events."}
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
        {!isLoading && !isError && events.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-ink">No events found</p>
            <p className="mt-1 text-xs text-ink/60">
              Try changing your search query or category filter.
            </p>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && events.length > 0 && (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm text-ink">
              <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                <tr>
                  <th>Event</th>
                  <th>Organizer</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Price &amp; Seats</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {events.map((ev) => {
                  const formattedDate = new Date(ev.date).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  );

                  const organizerName =
                    typeof ev.organizer === "object" && ev.organizer !== null
                      ? ev.organizer.fullName
                      : "Organizer";
                  const organizerEmail =
                    typeof ev.organizer === "object" && ev.organizer !== null
                      ? ev.organizer.email
                      : "";

                  return (
                    <tr
                      key={ev._id}
                      className="border-b border-brand-soft/60 transition-colors last:border-b-0 hover:bg-brand-soft/20"
                    >
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="avatar">
                            <div className="mask mask-squircle h-11 w-11 bg-brand-soft/30">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={ev.image || FALLBACK_IMAGE}
                                alt={ev.title}
                              />
                            </div>
                          </div>
                          <div>
                            <Link
                              href={`/events/${ev._id}`}
                              className="font-bold text-ink transition-colors hover:text-brand-primary hover:underline"
                            >
                              {ev.title}
                            </Link>
                            <div className="text-xs text-ink/60">
                              {ev.location}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5">
                        <div className="font-medium text-ink">
                          {organizerName}
                        </div>
                        {organizerEmail && (
                          <div className="text-xs text-ink/60">
                            {organizerEmail}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5">
                        <span className="rounded-md bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-primary">
                          {ev.category}
                        </span>
                      </td>

                      <td className="py-3.5 text-ink/80">{formattedDate}</td>

                      <td className="py-3.5">
                        <div className="font-bold text-brand-primary">
                          ${ev.price}
                        </div>
                        <div className="text-xs text-ink/65">
                          {ev.availableSeats} / {ev.totalSeats} seats
                        </div>
                      </td>

                      <td className="py-3.5">
                        <span className="rounded-full border border-brand-accent bg-white px-2.5 py-0.5 text-xs font-medium capitalize text-brand-primary">
                          {ev.status}
                        </span>
                      </td>

                      <td className="py-3.5 text-right">
                        <div className="inline-flex gap-1.5">
                          <Link
                            href={`/events/${ev._id}`}
                            className="btn btn-xs border-brand-accent bg-white text-ink hover:bg-brand-soft"
                          >
                            Details
                          </Link>
                          <button
                            type="button"
                            disabled={deleteMutation.isPending}
                            onClick={() => handleDelete(ev)}
                            className="btn btn-xs border-none bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination at the bottom */}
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

export default EventsManagementTable;
