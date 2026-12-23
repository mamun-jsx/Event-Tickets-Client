"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";

export default function Footer() {
  const [email, setEmail] = useState("");
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (subscriberEmail: string) =>
      fetchClient.post("/subscribers", { email: subscriberEmail }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["subscribers"] });
      setEmail("");
      AppAlert.success(
        "Thank You!",
        "We received your email and will keep you updated with TickPluse events."
      );
    },
    onError: (error: Error) => {
      AppAlert.error("Subscription Failed", error.message);
    },
  });

  const handleGetInTouch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    mutate(email.trim());
  };
  return (
    <div className="border-t border-brand-soft bg-white text-ink">
      <footer className="footer sm:footer-horizontal mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Brand & Logo */}
        <aside>
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.webp"
              alt="TickPluse Logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-contain"
            />
            <span className="text-xl font-extrabold tracking-tight text-ink">
              Tick<span className="text-brand-primary">Pluse</span>
            </span>
          </Link>
          <p className="mt-2 max-w-xs text-sm text-ink/70">
            Discover, book, and experience unforgettable concerts, workshops,
            and live events seamlessly.
          </p>
        </aside>

        {/* Company Links */}
        <nav>
          <h6 className="footer-title text-brand-primary opacity-100">
            Company
          </h6>
          <Link href="/" className="link link-hover text-ink/80 hover:text-brand-primary">
            Home
          </Link>
          <Link href="/events" className="link link-hover text-ink/80 hover:text-brand-primary">
            Events
          </Link>
          <Link href="/about" className="link link-hover text-ink/80 hover:text-brand-primary">
            About
          </Link>
          <Link href="/privacy-policy" className="link link-hover text-ink/80 hover:text-brand-primary">
            Privacy Policy
          </Link>
        </nav>

        {/* Social Links */}
        <nav>
          <h6 className="footer-title text-brand-primary opacity-100">
            Connect
          </h6>
          <a
            href="https://www.facebook.com/@mamunthegreat"
            target="_blank"
            rel="noopener noreferrer"
            className="link link-hover inline-flex items-center gap-2 text-ink/80 hover:text-brand-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
            </svg>
            <span>Facebook</span>
          </a>

          <a
            href="https://www.linkedin.com/in/mamun-jsx/"
            target="_blank"
            rel="noopener noreferrer"
            className="link link-hover inline-flex items-center gap-2 text-ink/80 hover:text-brand-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/mamun-jsx"
            target="_blank"
            rel="noopener noreferrer"
            className="link link-hover inline-flex items-center gap-2 text-ink/80 hover:text-brand-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span>GitHub</span>
          </a>
        </nav>

        {/* Get in Touch */}
        <form onSubmit={handleGetInTouch}>
          <h6 className="footer-title text-brand-primary opacity-100">
            Get in Touch
          </h6>
          <fieldset className="w-full max-w-xs">
            <label
              htmlFor="footer-email"
              className="mb-2 block text-xs text-ink/70"
            >
              Enter your email for latest event updates
            </label>
            <div className="join w-full">
              <input
                id="footer-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-sm join-item w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={isPending}
                className="btn btn-sm join-item border-none bg-brand-primary text-white hover:bg-brand-secondary disabled:opacity-60"
              >
                {isPending ? "Sending..." : "Send"}
              </button>
            </div>
          </fieldset>
        </form>
      </footer>

      {/* Bottom Copyright */}
      <div className="border-t border-brand-soft py-5 text-center text-sm text-ink/75">
        <div className="mx-auto max-w-6xl px-4">
          © 2026{" "}
          <a
            href="https://github.com/mamun-jsx"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-primary underline-offset-4 hover:text-brand-secondary hover:underline"
          >
            Abdullah A Mamun
          </a>
          . All rights reserved.
        </div>
      </div>
    </div>
  );
}
