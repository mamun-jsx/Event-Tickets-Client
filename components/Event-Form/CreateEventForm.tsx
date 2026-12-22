"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";

const EVENT_CATEGORIES = [
  "Concert",
  "Conference",
  "Workshop",
  "Sports",
  "Festival",
  "Other",
] as const;

const CreateEventForm = () => {
  const { user } = useAuth();
  // Store current logged-in user's ID as the organizer
  const organizerId = user?._id || "";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("Conference");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");
  const [totalSeats, setTotalSeats] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const eventPayload = {
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      date: date ? new Date(date).toISOString() : "",
      price: Number(price),
      totalSeats: Number(totalSeats),
      image: image.trim(),
      organizer: organizerId,
    };

    console.log("Create Event Form Data:", eventPayload);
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
          className="btn mt-2 w-full border-none bg-brand-primary text-white hover:bg-brand-secondary"
        >
          Create Event
        </button>
      </form>
    </section>
  );
};

export default CreateEventForm;
