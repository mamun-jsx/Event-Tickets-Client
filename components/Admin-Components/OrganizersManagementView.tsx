"use client";

import Link from "next/link";
import { useState } from "react";
import { useGetAllUsers } from "@/query/user.query";
import { useGetAllEvents } from "@/query/event.query";

const OrganizersManagementView = () => {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string>("");

  const {
    data: usersData,
    isLoading: isUsersLoading,
    isError: isUsersError,
    error: usersError,
    refetch: refetchUsers,
  } = useGetAllUsers();

  // Filter only users whose role is "organizer"
  const organizers = (usersData?.data || []).filter(
    (u) => u.role === "organizer"
  );

  const filteredOrganizers = organizers.filter((org) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      org.fullName.toLowerCase().includes(q) ||
      org.email.toLowerCase().includes(q) ||
      (org.phone || "").includes(search)
    );
  });

  // Default to the first filtered organizer if none is explicitly selected
  const activeOrganizer =
    filteredOrganizers.find((o) => o._id === selectedId) ||
    filteredOrganizers[0] ||
    null;

  // Fetch events belonging to the selected organizer
  const {
    data: eventsData,
    isLoading: isEventsLoading,
    isError: isEventsError,
  } = useGetAllEvents({
    organizer: activeOrganizer?._id || "__none__",
    limit: 50,
  });

  const organizerEvents = activeOrganizer ? eventsData?.data || [] : [];

  return (
    <div className="space-y-6">
      {/* Top Search & Count */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-brand-soft bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <input
          type="text"
          placeholder="Search organizer by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none sm:max-w-sm"
        />
        <span className="self-start rounded-full bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-primary sm:self-auto">
          {filteredOrganizers.length} Organizers
        </span>
      </div>

      {/* Loading Organizers */}
      {isUsersLoading && (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-brand-soft bg-white">
          <span className="loading loading-spinner loading-md text-brand-primary" />
        </div>
      )}

      {/* Error Loading Organizers */}
      {isUsersError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-semibold text-red-700">
            {(usersError as Error)?.message || "Failed to load organizers."}
          </p>
          <button
            type="button"
            onClick={() => refetchUsers()}
            className="btn btn-xs mt-3 border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty Organizers */}
      {!isUsersLoading && !isUsersError && filteredOrganizers.length === 0 && (
        <div className="rounded-2xl border border-brand-soft bg-white p-10 text-center">
          <p className="text-sm font-semibold text-ink">No organizers found</p>
          <p className="mt-1 text-xs text-ink/60">
            Promote an attendee to Organizer in Manage Users to see them here.
          </p>
        </div>
      )}

      {/* Responsive 2-Column Layout: Left = Organizers, Right = Organizer Info + Events */}
      {!isUsersLoading && !isUsersError && filteredOrganizers.length > 0 && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Organizers List */}
          <div className="space-y-3 lg:col-span-5">
            {filteredOrganizers.map((org) => {
              const isSelected = activeOrganizer?._id === org._id;
              return (
                <button
                  key={org._id}
                  type="button"
                  onClick={() => setSelectedId(org._id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-brand-primary bg-brand-soft/35 shadow-sm"
                      : "border-brand-soft bg-white hover:border-brand-accent hover:bg-brand-soft/15"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-ink">{org.fullName}</h3>
                      <p className="text-xs text-ink/65">{org.email}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        org.isBlocked
                          ? "bg-red-100 text-red-700"
                          : "bg-brand-soft text-brand-primary"
                      }`}
                    >
                      {org.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-brand-soft/70 pt-2.5 text-xs text-ink/70">
                    <span>Phone: {org.phone || "N/A"}</span>
                    <span className="font-semibold text-brand-primary">
                      {isSelected ? "Selected →" : "View Events →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Organizer Info + Their Events Details */}
          {activeOrganizer && (
            <div className="space-y-5 lg:col-span-7">
              {/* Organizer Details Card */}
              <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
                      Organizer Profile
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-ink">
                      {activeOrganizer.fullName}
                    </h3>
                    <p className="text-sm text-ink/70">
                      {activeOrganizer.email}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      activeOrganizer.isBlocked
                        ? "bg-red-100 text-red-700"
                        : "border border-brand-accent bg-white text-brand-primary"
                    }`}
                  >
                    {activeOrganizer.isBlocked ? "Blocked" : "Active Account"}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-brand-soft bg-brand-soft/20 p-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-ink/60">Phone</p>
                    <p className="font-semibold text-ink">
                      {activeOrganizer.phone || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ink/60">Joined</p>
                    <p className="font-semibold text-ink">
                      {new Date(activeOrganizer.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ink/60">Published Events</p>
                    <p className="font-bold text-brand-primary">
                      {organizerEvents.length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Organizer's Events Table */}
              <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
                  <h4 className="text-base font-bold text-ink">
                    Events by {activeOrganizer.fullName}
                  </h4>
                  <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
                    {organizerEvents.length} Events
                  </span>
                </div>

                {isEventsLoading && (
                  <div className="flex h-36 items-center justify-center">
                    <span className="loading loading-spinner loading-md text-brand-primary" />
                  </div>
                )}

                {isEventsError && (
                  <div className="p-6 text-center text-sm font-semibold text-red-600">
                    Failed to load organizer&apos;s events.
                  </div>
                )}

                {!isEventsLoading &&
                  !isEventsError &&
                  organizerEvents.length === 0 && (
                    <div className="p-8 text-center">
                      <p className="text-sm font-semibold text-ink">
                        No events published yet
                      </p>
                      <p className="mt-1 text-xs text-ink/60">
                        This organizer hasn&apos;t created any events.
                      </p>
                    </div>
                  )}

                {!isEventsLoading &&
                  !isEventsError &&
                  organizerEvents.length > 0 && (
                    <div className="overflow-x-auto">
                      <table className="table w-full text-sm text-ink">
                        <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                          <tr>
                            <th>Event</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Price</th>
                            <th>Seats</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {organizerEvents.map((ev) => (
                            <tr
                              key={ev._id}
                              className="border-b border-brand-soft/60 last:border-b-0 hover:bg-brand-soft/20"
                            >
                              <td className="py-3 font-semibold text-ink">
                                <Link
                                  href={`/events/${ev._id}`}
                                  className="hover:text-brand-primary hover:underline"
                                >
                                  {ev.title}
                                </Link>
                                <div className="text-xs font-normal text-ink/60">
                                  {ev.location}
                                </div>
                              </td>
                              <td className="py-3">
                                <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-primary">
                                  {ev.category}
                                </span>
                              </td>
                              <td className="py-3 text-ink/75">
                                {new Date(ev.date).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </td>
                              <td className="py-3 font-bold text-brand-primary">
                                ${ev.price}
                              </td>
                              <td className="py-3 text-ink/80">
                                {ev.availableSeats} / {ev.totalSeats}
                              </td>
                              <td className="py-3">
                                <span className="rounded-full border border-brand-accent bg-white px-2.5 py-0.5 text-xs font-medium capitalize text-brand-primary">
                                  {ev.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OrganizersManagementView;
