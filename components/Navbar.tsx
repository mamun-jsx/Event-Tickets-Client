import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Event<span className="text-indigo-600">Tickets</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <Link href="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link href="/events" className="hover:text-indigo-600 transition-colors">
            Events
          </Link>
          <Link href="/about" className="hover:text-indigo-600 transition-colors">
            About
          </Link>
          <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/login"
            className="rounded-lg px-3 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-white hover:bg-indigo-700 transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
