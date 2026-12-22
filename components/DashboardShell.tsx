"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth, type UserRole } from "@/context/AuthContext";

interface DashboardShellProps {
  attendee: ReactNode;
  organizer: ReactNode;
  admin: ReactNode;
  children: ReactNode;
}

const ROLE_MENUS: Record<UserRole, { label: string; href: string }[]> = {
  attendee: [
    { label: "Overview", href: "/dashboard" },
    { label: "Browse Events", href: "/events" },
  ],
  organizer: [
    { label: "Organizer Overview", href: "/dashboard" },
    { label: "Manage Events", href: "/dashboard/manage-event" },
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
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading, logout } = useAuth();

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-ink">
        <span className="loading loading-spinner loading-md text-brand-primary" />
      </div>
    );
  }

  const role: UserRole = user.role;
  const activeSlot =
    role === "attendee" ? attendee : role === "organizer" ? organizer : admin;

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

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
          {ROLE_MENUS[role].map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-soft font-semibold text-ink"
                    : "text-ink/80 hover:bg-brand-soft/50 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-2">
          <Link
            href="/"
            className="rounded-lg border border-brand-accent px-3 py-2 text-center text-sm font-medium text-ink transition-colors hover:bg-brand-soft"
          >
            Back to Public Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-brand-primary px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col bg-white">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-soft bg-white px-6 py-4">
          <div>
            <h1 className="text-lg font-bold capitalize text-ink">
              {role} Dashboard
            </h1>
            <p className="text-xs text-ink/60">
              Signed in as <span className="font-semibold text-ink">{user.fullName}</span> ({user.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold capitalize text-brand-primary">
              {role}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-brand-accent px-3 py-1.5 text-xs font-semibold text-ink hover:bg-brand-soft md:hidden"
            >
              Logout
            </button>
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
