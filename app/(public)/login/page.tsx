import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold tracking-tight">Login</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Sign in to access your dashboard and bookings.
        </p>

        <form className="mt-6 flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email address"
            className="rounded-lg border border-zinc-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-600 dark:border-zinc-700 dark:bg-zinc-950"
          />
          <input
            type="password"
            placeholder="Password"
            className="rounded-lg border border-zinc-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-600 dark:border-zinc-700 dark:bg-zinc-950"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Sign In
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-zinc-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-indigo-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
