"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-soft bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
          <Image
            src="/logo.webp"
            alt="TickPluse Logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span>
            Tick<span className="text-brand-primary">Pluse</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-ink">
          <Link href="/" className="transition-colors hover:text-brand-primary">
            Home
          </Link>
          <Link href="/events" className="transition-colors hover:text-brand-primary">
            Events
          </Link>
          <Link href="/about" className="transition-colors hover:text-brand-primary">
            About
          </Link>
          {user && (
            <Link
              href="/dashboard"
              className="transition-colors hover:text-brand-primary"
            >
              Dashboard
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3 text-sm font-medium">
          {user ? (
            <>
              <span className="hidden rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary sm:inline-block">
                {user.fullName}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-brand-primary px-4 py-1.5 text-white transition-colors hover:bg-brand-secondary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-1.5 text-ink transition-colors hover:bg-brand-soft/60"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-brand-primary px-4 py-1.5 text-white transition-colors hover:bg-brand-secondary"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
