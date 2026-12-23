"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useAuth, type AuthUser } from "@/context/AuthContext";
import { LoginWithGoogle } from "@/components/SignUp-SignIn/LoginWithGoogle";

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  data: AuthUser;
}

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const { setAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: { email: string; password: string }) =>
      fetchClient.post("/auth/login", payload) as Promise<LoginResponse>,
    onSuccess: async (res) => {
      // Save logged-in user and token into global AuthContext
      setAuth(res.data, res.token);

      await AppAlert.success(
        "Login Successful",
        `Welcome back, ${res.data.fullName}!`
      );

      // Land on intended page (callbackUrl) or /dashboard
      router.push(callbackUrl);
      router.refresh();
    },
    onError: (error: Error) => {
      AppAlert.error("Login Failed", error.message);
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      AppAlert.error("Missing Fields", "Please enter both email and password.");
      return;
    }

    mutate({
      email: email.trim().toLowerCase(),
      password,
    });
  };

  // Fill demo credentials and trigger login immediately
  const handleQuickLogin = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    mutate({
      email: demoEmail,
      password: demoPassword,
    });
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-brand-soft bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          Welcome Back
        </h1>
        <p className="mt-1 text-sm text-ink/65">
          Sign in to your EventTickets account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink" htmlFor="login-email">
            Email
          </label>
          <label className="input validator w-full border-brand-accent bg-white text-ink focus-within:border-brand-primary focus-within:outline-none">
            <svg
              className="h-4 w-4 opacity-60"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input
              id="login-email"
              type="email"
              placeholder="mail@site.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="grow text-ink placeholder:text-ink/40"
            />
          </label>
          <div className="validator-hint hidden text-xs text-error">
            Enter a valid email address
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink" htmlFor="login-password">
            Password
          </label>
          <label className="input validator w-full border-brand-accent bg-white text-ink focus-within:border-brand-primary focus-within:outline-none">
            <svg
              className="h-4 w-4 opacity-60"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
              <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              className="grow text-ink placeholder:text-ink/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-xs font-semibold text-brand-primary hover:text-brand-secondary"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </label>
          <p className="validator-hint hidden text-xs text-error">
            Password must be at least 6 characters.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn mt-2 w-full border-none bg-brand-primary text-white hover:bg-brand-secondary disabled:opacity-60"
        >
          {isPending ? "Signing In..." : "Login"}
        </button>
      </form>

      <div className="divider my-4 text-xs text-ink/50">OR</div>

      <LoginWithGoogle />

      {/* Quick Demo Login Buttons for Evaluators */}
      <div className="mt-5 rounded-xl border border-brand-soft bg-brand-soft/20 p-3">
        <p className="mb-2 text-center text-xs font-semibold text-ink/70">
          Quick Demo Login
        </p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleQuickLogin("habib@gmail.com", "habib123")}
            className="btn btn-xs border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-50"
          >
            Attendee
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() =>
              handleQuickLogin("dynamicorg@gmail.com", "Crazyboy#01@")
            }
            className="btn btn-xs border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-50"
          >
            Organizer
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() =>
              handleQuickLogin("superadmin@gmail.com", "Crazyboy#01@")
            }
            className="btn btn-xs border-none bg-brand-primary text-white hover:bg-brand-secondary disabled:opacity-50"
          >
            Admin
          </button>
        </div>
      </div>

      <p className="mt-5 text-center text-sm text-ink/70">
        New here?{" "}
        <Link
          href="/register"
          className="font-semibold text-brand-primary hover:text-brand-secondary hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
