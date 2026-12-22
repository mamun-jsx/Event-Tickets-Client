"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-soft bg-white/95 backdrop-blur">
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="navbar-start gap-2">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open menu"
              className="btn btn-ghost btn-sm text-ink lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-xl border border-brand-soft bg-white p-2 shadow-md"
            >
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={
                        isActive
                          ? "bg-brand-soft font-semibold text-brand-primary"
                          : "text-ink hover:bg-brand-soft/50"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-ink"
          >
            Tick<span className="text-brand-primary">Pluse</span>
          </Link>
        </div>

        {/* Middle: Home, Events, About */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-lg px-4 py-2 transition-colors ${
                      isActive
                        ? "bg-brand-soft font-semibold text-brand-primary"
                        : "text-ink hover:bg-brand-soft/50 hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Dashboard + Logout (if logged in) OR Login + Register */}
        <div className="navbar-end gap-2">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-sm border-brand-accent bg-white text-ink hover:bg-brand-soft"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="btn btn-sm btn-ghost text-ink hover:bg-brand-soft/60"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-sm border-none bg-brand-primary text-white hover:bg-brand-secondary"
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
