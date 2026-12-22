import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col bg-white px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-brand-soft bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-ink">Login</h1>
        <p className="mt-1 text-sm text-ink/70">
          Sign in to access your dashboard and bookings.
        </p>

        <form className="mt-6 flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email address"
            className="rounded-lg border border-brand-accent bg-white px-3.5 py-2 text-sm text-ink placeholder:text-ink/45 outline-none focus:border-brand-primary"
          />
          <input
            type="password"
            placeholder="Password"
            className="rounded-lg border border-brand-accent bg-white px-3.5 py-2 text-sm text-ink placeholder:text-ink/45 outline-none focus:border-brand-primary"
          />
          <button
            type="submit"
            className="rounded-lg bg-brand-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary"
          >
            Sign In
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-ink/70">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-brand-primary hover:text-brand-secondary"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
