"use client";

import Link from "next/link";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Pagination from "@/components/Pagination";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useGetMyEvents } from "@/query/event.query";
import type { EventItem } from "@/types/event.type";

interface MyEventsTableProps {
  onEditEvent: (event: EventItem) => void;
  onDeletedEvent?: (deletedId: string) => void;
  editingEventId?: string | null;
}

const MyEventsTable = ({
  onEditEvent,
  onDeletedEvent,
  editingEventId,
}: MyEventsTableProps) => {
  const [page, setPage] = useState(1);
  const limit = 9;
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error, refetch } = useGetMyEvents(
    page,
    limit
  );

  // Mutation to delete an event (with ownership check on backend)
  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetchClient.delete(`/events/${id}`),
    onSuccess: async (_, deletedId) => {
      await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      await queryClient.invalidateQueries({ queryKey: ["event", deletedId] });

      onDeletedEvent?.(deletedId);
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
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
          <h3 className="text-base font-bold text-ink">My Events</h3>
          <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
            {totalEvents} Events
          </span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex h-44 items-center justify-center">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="p-6 text-center">
            <p className="text-sm font-semibold text-red-600">
              {(error as Error)?.message || "Failed to load your events."}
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
            <p className="text-sm font-semibold text-ink">
              No events created yet
            </p>
            <p className="mt-1 text-xs text-ink/60">
              Use the form on the left to publish your first event.
            </p>
          </div>
        )}

        {/* Events Table */}
        {!isLoading && !isError && events.length > 0 && (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm text-ink">
              <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                <tr>
                  <th>Event</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Price</th>
                  <th>Seats</th>
                  <th className="text-right">Actions</th>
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
                  const isEditing = editingEventId === ev._id;

                  return (
                    <tr
                      key={ev._id}
                      className={`border-b border-brand-soft/60 transition-colors last:border-b-0 ${
                        isEditing ? "bg-brand-soft/35" : "hover:bg-brand-soft/20"
                      }`}
                    >
                      <td className="py-3.5 font-semibold text-ink">
                        <Link
                          href={`/events/${ev._id}`}
                          className="transition-colors hover:text-brand-primary hover:underline"
                        >
                          {ev.title}
                        </Link>
                      </td>
                      <td className="py-3.5">
                        <span className="rounded-md bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-primary">
                          {ev.category}
                        </span>
                      </td>
                      <td className="py-3.5 text-ink/75">{formattedDate}</td>
                      <td className="py-3.5 font-semibold text-brand-primary">
                        ${ev.price}
                      </td>
                      <td className="py-3.5 text-ink/80">
                        {ev.availableSeats} / {ev.totalSeats}
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEditEvent(ev)}
                            className={`btn btn-xs ${
                              isEditing
                                ? "border-none bg-brand-primary text-white"
                                : "border-brand-accent bg-white text-ink hover:bg-brand-soft"
                            }`}
                          >
                            {isEditing ? "Editing" : "Edit"}
                          </button>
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

      {/* Reusable DaisyUI Pagination placed separately below the table card */}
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

export default MyEventsTable;
