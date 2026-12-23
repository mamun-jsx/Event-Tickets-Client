"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { LoginWithGoogle } from "@/components/SignUp-SignIn/LoginWithGoogle";

type RegisterPayload = {
  fullName: string;
  phone: string;
  email: string;
  password: string;
};

const Register = () => {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: RegisterPayload) =>
      // backend api endpoint
      fetchClient.post("/users", payload),
    onSuccess: async () => {
      await AppAlert.success(
        "Registration Successful",
        "Your account has been created. Please login.",
      );
      router.push("/login");
    },
    onError: (error: Error) => {
      AppAlert.error("Registration Failed", error.message);
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (fullName.trim().length < 2) {
      AppAlert.error(
        "Invalid Name",
        "Full name must be at least 2 characters.",
      );
      return;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      AppAlert.error(
        "Invalid Phone",
        "Enter a valid mobile number (10-15 digits).",
      );
      return;
    }

    if (password.length < 6) {
      AppAlert.error(
        "Weak Password",
        "Password must be at least 6 characters.",
      );
      return;
    }

    mutate({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-brand-soft bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          Create Account
        </h1>
        <p className="mt-1 text-sm text-ink/65">
          Register to book events or manage your own
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink" htmlFor="reg-name">
            Full Name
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
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              id="reg-name"
              type="text"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              minLength={2}
              className="grow text-ink placeholder:text-ink/40"
            />
          </label>
          <div className="validator-hint hidden text-xs text-error">
            Enter your full name
          </div>
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink" htmlFor="reg-phone">
            Mobile Number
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
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <input
              id="reg-phone"
              type="tel"
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              pattern="[0-9+\-\s]{10,15}"
              title="Enter a valid mobile number"
              className="grow text-ink placeholder:text-ink/40"
            />
          </label>
          <div className="validator-hint hidden text-xs text-error">
            Enter a valid mobile number (10–15 digits)
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink" htmlFor="reg-email">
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
              id="reg-email"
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
          <label
            className="text-sm font-medium text-ink"
            htmlFor="reg-password"
          >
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
              id="reg-password"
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
          {isPending ? "Creating Account..." : "Register"}
        </button>
      </form>

      <div className="divider my-4 text-xs text-ink/50">OR</div>

      <LoginWithGoogle />

      <p className="mt-5 text-center text-sm text-ink/70">
        Already have account?{" "}
        <Link
          href="/login"
          className="font-semibold text-brand-primary hover:text-brand-secondary hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
