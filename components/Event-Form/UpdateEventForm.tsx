"use client";

import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import type { EventItem } from "@/types/event.type";

const EVENT_CATEGORIES = [
  "Concert",
  "Conference",
  "Workshop",
  "Sports",
  "Festival",
  "Other",
] as const;

const EVENT_STATUSES = [
  "upcoming",
  "ongoing",
  "completed",
  "cancelled",
] as const;

interface UpdateEventFormProps {
  event: EventItem;
  onCancel: () => void;
}

type UpdateEventPayload = {
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  price: number;
  totalSeats: number;
  status: string;
  image: string;
};

// Format ISO date string into "YYYY-MM-DDTHH:mm" for <input type="datetime-local" />
const toDateTimeLocal = (isoDate: string) => {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

const UpdateEventForm = ({ event, onCancel }: UpdateEventFormProps) => {
  const queryClient = useQueryClient();

  // Pre-fill all inputs from the selected event
  const [title, setTitle] = useState(event.title || "");
  const [description, setDescription] = useState(event.description || "");
  const [category, setCategory] = useState<string>(
    event.category || "Conference"
  );
  const [location, setLocation] = useState(event.location || "");
  const [date, setDate] = useState(toDateTimeLocal(event.date));
  const [price, setPrice] = useState(String(event.price ?? ""));
  const [totalSeats, setTotalSeats] = useState(String(event.totalSeats ?? ""));
  const [status, setStatus] = useState<string>(event.status || "upcoming");
  const [image, setImage] = useState(event.image || "");

  // TanStack Query mutation to send PATCH /events/:id to the Express backend
  const { mutate, isPending } = useMutation({
    mutationFn: (payload: UpdateEventPayload) =>
      fetchClient.patch(`/events/${event._id}`, payload),
    onSuccess: async () => {
      // Refresh organizer table, public events list, and event details cache
      await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      await queryClient.invalidateQueries({ queryKey: ["event", event._id] });

      await AppAlert.success(
        "Event Updated",
        "Your event details have been updated."
      );
      onCancel();
    },
    onError: (error: Error) => {
      AppAlert.error("Update Failed", error.message);
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim().length < 3) {
      AppAlert.error("Invalid Title", "Title must be at least 3 characters.");
      return;
    }

    if (Number(totalSeats) < 1) {
      AppAlert.error("Invalid Seats", "Total seats must be at least 1.");
      return;
    }

    const updatedPayload: UpdateEventPayload = {
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      date: date ? new Date(date).toISOString() : "",
      price: Number(price),
      totalSeats: Number(totalSeats),
      status,
      image: image.trim(),
    };

    mutate(updatedPayload);
  };

  return (
    <section className="rounded-2xl border border-brand-accent bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
            Editing Mode
          </span>
          <h2 className="mt-1.5 text-lg font-bold text-ink">Update Event</h2>
          <p className="mt-0.5 text-xs text-ink/60">
            Modify the fields below and click Update Event.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="btn btn-xs border-brand-accent bg-white text-ink hover:bg-brand-soft"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Event Title */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="update-event-title"
            className="text-sm font-medium text-ink"
          >
            Event Title
          </label>
          <input
            id="update-event-title"
            type="text"
            required
            minLength={3}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="update-event-desc"
            className="text-sm font-medium text-ink"
          >
            Description
          </label>
          <textarea
            id="update-event-desc"
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
          />
        </div>

        {/* Category & Location */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-category"
              className="text-sm font-medium text-ink"
            >
              Category
            </label>
            <select
              id="update-event-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
            >
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-location"
              className="text-sm font-medium text-ink"
            >
              Location
            </label>
            <input
              id="update-event-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Date & Status */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-date"
              className="text-sm font-medium text-ink"
            >
              Date &amp; Time
            </label>
            <input
              id="update-event-date"
              type="datetime-local"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-status"
              className="text-sm font-medium text-ink"
            >
              Status
            </label>
            <select
              id="update-event-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="select w-full border-brand-accent bg-white capitalize text-ink focus:border-brand-primary focus:outline-none"
            >
              {EVENT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price & Total Seats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-price"
              className="text-sm font-medium text-ink"
            >
              Ticket Price ($)
            </label>
            <input
              id="update-event-price"
              type="number"
              required
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="update-event-seats"
              className="text-sm font-medium text-ink"
            >
              Total Seats
            </label>
            <input
              id="update-event-seats"
              type="number"
              required
              min={1}
              value={totalSeats}
              onChange={(e) => setTotalSeats(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Image URL */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="update-event-image"
            className="text-sm font-medium text-ink"
          >
            Banner Image URL
          </label>
          <input
            id="update-event-image"
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div className="mt-2 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="btn flex-1 border-brand-accent bg-white text-ink hover:bg-brand-soft"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="btn flex-1 border-none bg-brand-primary text-white hover:bg-brand-secondary disabled:opacity-60"
          >
            {isPending ? "Updating..." : "Update Event"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default UpdateEventForm;
