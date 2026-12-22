"use client";

import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";

// Allowed categories matching the backend Event Mongoose schema enum
const EVENT_CATEGORIES = [
  "Concert",
  "Conference",
  "Workshop",
  "Sports",
  "Festival",
  "Other",
] as const;

type CreateEventPayload = {
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  price: number;
  totalSeats: number;
  image: string;
  organizer: string;
};

const CreateEventForm = () => {
  // Get the currently logged-in user from global AuthContext
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Store the logged-in user's MongoDB _id to link them as the event organizer
  const organizerId = user?._id || "";

  // Form input states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("Conference");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");
  const [totalSeats, setTotalSeats] = useState("");
  const [image, setImage] = useState("");

  // Reset all form inputs back to initial values after a successful submit
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("Conference");
    setLocation("");
    setDate("");
    setPrice("");
    setTotalSeats("");
    setImage("");
  };

  // TanStack Query mutation to send POST /events to the Express backend
  const { mutate, isPending } = useMutation({
    mutationFn: (payload: CreateEventPayload) =>
      fetchClient.post("/events", payload),
    onSuccess: async () => {
      // Refresh cached event lists so new events appear immediately
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      await queryClient.invalidateQueries({ queryKey: ["organizer-events"] });

      resetForm();
      await AppAlert.success(
        "Event Created",
        "Your event has been published successfully."
      );
    },
    onError: (error: Error) => {
      AppAlert.error("Failed to Create Event", error.message);
    },
  });

  // Validate inputs on the client and trigger the POST /events mutation
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!organizerId) {
      AppAlert.error("Unauthorized", "Please login as an organizer first.");
      return;
    }

    if (title.trim().length < 3) {
      AppAlert.error("Invalid Title", "Title must be at least 3 characters.");
      return;
    }

    if (Number(totalSeats) < 1) {
      AppAlert.error("Invalid Seats", "Total seats must be at least 1.");
      return;
    }

    // Build payload matching the backend Event schema
    const eventPayload: CreateEventPayload = {
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      date: new Date(date).toISOString(),
      price: Number(price),
      totalSeats: Number(totalSeats),
      image: image.trim(),
      organizer: organizerId,
    };

    mutate(eventPayload);
  };

  return (
    <section className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-ink">Create New Event</h2>
        <p className="mt-0.5 text-xs text-ink/60">
          Fill out the event details below to publish a new event.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Event Title */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-title" className="text-sm font-medium text-ink">
            Event Title
          </label>
          <input
            id="event-title"
            type="text"
            required
            minLength={3}
            placeholder="e.g. Next.js Conf 2027"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-desc" className="text-sm font-medium text-ink">
            Description
          </label>
          <textarea
            id="event-desc"
            required
            rows={3}
            placeholder="Write a short description of your event..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
          />
        </div>

        {/* Category (Select from backend enum) & Location */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="event-category"
              className="text-sm font-medium text-ink"
            >
              Category
            </label>
            <select
              id="event-category"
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
              htmlFor="event-location"
              className="text-sm font-medium text-ink"
            >
              Location
            </label>
            <input
              id="event-location"
              type="text"
              required
              placeholder="Dhaka, Bangladesh"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Date & Time */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-date" className="text-sm font-medium text-ink">
            Date &amp; Time
          </label>
          <input
            id="event-date"
            type="datetime-local"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
          />
        </div>

        {/* Price & Total Seats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="event-price"
              className="text-sm font-medium text-ink"
            >
              Ticket Price ($)
            </label>
            <input
              id="event-price"
              type="number"
              required
              min={0}
              placeholder="30"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="event-seats"
              className="text-sm font-medium text-ink"
            >
              Total Seats
            </label>
            <input
              id="event-seats"
              type="number"
              required
              min={1}
              placeholder="50"
              value={totalSeats}
              onChange={(e) => setTotalSeats(e.target.value)}
              className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Image URL */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-image" className="text-sm font-medium text-ink">
            Banner Image URL
          </label>
          <input
            id="event-image"
            type="url"
            placeholder="https://example.com/event-banner.jpg"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn mt-2 w-full border-none bg-brand-primary text-white hover:bg-brand-secondary disabled:opacity-60"
        >
          {isPending ? "Creating Event..." : "Create Event"}
        </button>
      </form>
    </section>
  );
};

export default CreateEventForm;
