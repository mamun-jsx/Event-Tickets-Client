import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16 text-center">
      <span className="rounded-full border border-brand-accent bg-brand-soft px-4 py-1 text-xs font-semibold text-brand-primary">
        404 Error
      </span>

      <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md text-sm text-ink/70 sm:text-base">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn border-none bg-brand-primary px-6 text-white hover:bg-brand-secondary"
        >
          Go Home
        </Link>
        <Link
          href="/events"
          className="btn border-brand-primary bg-white px-6 text-ink hover:bg-brand-soft"
        >
          Browse Events
        </Link>
      </div>
    </main>
  );
}
