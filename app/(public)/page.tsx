import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <span className="mb-4 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
        Event Tickets Platform
      </span>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Discover &amp; Book Amazing Events Seamlessly
      </h1>
      <p className="mt-4 max-w-xl text-base text-zinc-600 dark:text-zinc-400">
        Browse concerts, tech conferences, and workshops. Instant seat booking,
        online payments, and role-based dashboards for Attendees, Organizers,
        and Admins.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/events"
          className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Browse Events
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}
