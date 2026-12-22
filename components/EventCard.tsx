import Link from "next/link";
import type { EventItem } from "@/types/event.type";

interface EventCardProps {
  event: EventItem;
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80";

const EventCard = ({ event }: EventCardProps) => {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="card flex h-full flex-col overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm transition-colors hover:border-brand-accent">
      <figure className="relative h-48 w-full overflow-hidden bg-brand-soft/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image || FALLBACK_IMAGE}
          alt={event.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
          {event.category}
        </span>
      </figure>

      <div className="card-body flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-semibold text-brand-primary">
            {formattedDate} • {event.location}
          </p>
          <h2 className="card-title mt-1.5 line-clamp-1 text-lg font-bold text-ink">
            {event.title}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-sm text-ink/70">
            {event.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-soft pt-4">
          <div>
            <p className="text-lg font-bold text-brand-primary">
              ${event.price}
            </p>
            <p className="text-xs text-ink/60">
              {event.availableSeats} / {event.totalSeats} seats left
            </p>
          </div>

          <Link
            href={`/events/${event._id}`}
            className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
