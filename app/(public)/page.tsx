import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center bg-white px-4 py-20 text-center sm:px-6">
      <span className="mb-4 rounded-full border border-brand-accent bg-brand-soft px-4 py-1 text-xs font-semibold text-brand-primary">
        TickPluse — Event Tickets Platform
      </span>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Discover &amp; Book{" "}
        <span className="text-brand-primary">Amazing Events</span> Seamlessly
      </h1>
      <p className="mt-4 max-w-xl text-base text-ink/75">
        Browse concerts, tech conferences, and workshops. Instant seat booking,
        online payments, and role-based dashboards for Attendees, Organizers,
        and Admins.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/events"
          className="rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary"
        >
          Browse Events
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-brand-primary bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-soft"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}
