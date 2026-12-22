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
    <div className="flex min-h-screen bg-white text-ink">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-brand-soft bg-white p-5 md:flex">
        <Link href="/" className="mb-8 text-xl font-bold tracking-tight text-ink">
          Event<span className="text-brand-primary">Tickets</span>
        </Link>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-primary">
          {role} Menu
        </p>
        <nav className="flex flex-1 flex-col gap-1.5">
          {ROLE_MENUS[role].map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                idx === 0
                  ? "bg-brand-soft text-ink font-semibold"
                  : "text-ink/80 hover:bg-brand-soft/50 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="mt-auto rounded-lg border border-brand-accent px-3 py-2 text-center text-sm font-medium text-ink transition-colors hover:bg-brand-soft"
        >
          Back to Public Site
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col bg-white">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-soft bg-white px-6 py-4">
          <div>
            <h1 className="text-lg font-bold capitalize text-ink">
              {role} Dashboard
            </h1>
            <p className="text-xs text-ink/60">
              Parallel route preview (replace with real auth role later)
            </p>
          </div>

          {/* Temporary Role Switcher */}
          <div className="flex items-center gap-1 rounded-lg border border-brand-soft bg-brand-soft/40 p-1">
            {(["attendee", "organizer", "admin"] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  role === r
                    ? "bg-brand-primary text-white"
                    : "text-ink/75 hover:bg-brand-soft hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 bg-white p-6">
          {activeSlot}
          {children}
        </main>
      </div>
    </div>
  );
}
