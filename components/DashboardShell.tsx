"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

type Role = "attendee" | "organizer" | "admin";

interface DashboardShellProps {
  attendee: ReactNode;
  organizer: ReactNode;
  admin: ReactNode;
  children: ReactNode;
}

const ROLE_MENUS: Record<Role, { label: string; href: string }[]> = {
  attendee: [
    { label: "Overview", href: "/dashboard" },
    { label: "Browse Events", href: "/events" },
  ],
  organizer: [
    { label: "Organizer Overview", href: "/dashboard" },
    { label: "Public Events", href: "/events" },
  ],
  admin: [
    { label: "Admin Overview", href: "/dashboard" },
    { label: "Public Site", href: "/" },
  ],
};

export default function DashboardShell({
  attendee,
  organizer,
  admin,
  children,
}: DashboardShellProps) {
  // Temporary role switcher until JWT auth is connected
  const [role, setRole] = useState<Role>("attendee");

  const activeSlot =
    role === "attendee" ? attendee : role === "organizer" ? organizer : admin;

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 md:flex">
        <Link href="/" className="mb-8 text-xl font-bold tracking-tight">
          Event<span className="text-indigo-600">Tickets</span>
        </Link>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {role} Menu
        </p>
        <nav className="flex flex-1 flex-col gap-1">
          {ROLE_MENUS[role].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="mt-auto rounded-lg border border-zinc-200 px-3 py-2 text-center text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Back to Public Site
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <h1 className="text-lg font-semibold capitalize">{role} Dashboard</h1>
            <p className="text-xs text-zinc-500">
              Parallel route preview (replace with real auth role later)
            </p>
          </div>

          {/* Temporary Role Switcher */}
          <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
            {(["attendee", "organizer", "admin"] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  role === r
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 p-6">
          {activeSlot}
          {children}
        </main>
      </div>
    </div>
  );
}
