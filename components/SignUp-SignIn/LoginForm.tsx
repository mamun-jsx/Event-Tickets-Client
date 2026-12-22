import Link from "next/link";

const LoginForm = () => {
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

      <form className="flex flex-col gap-4">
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
              type="password"
              required
              placeholder="Password"
              minLength={8}
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must be at least 8 characters, including number, lowercase letter, uppercase letter"
              className="grow text-ink placeholder:text-ink/40"
            />
          </label>
          <p className="validator-hint hidden text-xs text-error">
            Must be at least 8 characters, including a number, lowercase, and
            uppercase letter.
          </p>
        </div>

        <button
          type="submit"
          className="btn mt-2 w-full border-none bg-brand-primary text-white hover:bg-brand-secondary"
        >
          Login
        </button>
      </form>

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
