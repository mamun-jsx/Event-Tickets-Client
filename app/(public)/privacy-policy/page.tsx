import Link from "next/link";

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you register or book tickets on TickPluse, we collect your full name, email address, mobile number, and account role (Attendee or Organizer). Passwords are encrypted using bcrypt before being stored in MongoDB, and we never store raw credit or debit card numbers.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to create and secure your account, display role-based dashboards, process event ticket bookings, verify payments through Stripe, and allow organizers to manage their published events.",
  },
  {
    title: "3. Payments & Stripe Security",
    body: "All online ticket payments on TickPluse are processed through Stripe Checkout. Your card details are handled directly by Stripe under PCI-DSS security standards, and TickPluse only stores the booking reference and Stripe session status to confirm your seats.",
  },
  {
    title: "4. Authentication & Cookies",
    body: "TickPluse uses signed JSON Web Tokens (JWT) and browser cookies to keep you logged in and protect private routes such as your dashboard and ticket history. You can clear your session anytime by clicking Logout.",
  },
  {
    title: "5. Data Access & Role Permissions",
    body: "Each role has strictly scoped access: Attendees can view and cancel their own bookings, Organizers can create, edit, or delete only their own events, and Admins oversee user roles, account status, and platform transactions.",
  },
  {
    title: "6. Contact & Updates",
    body: "We may update this Privacy Policy as TickPluse grows. If you have any questions about your data or account, please reach out using the Get in Touch form or social links in the footer.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-4xl bg-white px-4 py-14 sm:px-6">
      <div className="mb-8">
        <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
          Legal &amp; Trust
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-ink/70">
          Last updated: December 2026 • Applicable to all TickPluse users,
          organizers, and visitors.
        </p>
      </div>

      <div className="space-y-4">
        {POLICY_SECTIONS.map((sec) => (
          <div
            key={sec.title}
            className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm sm:p-6"
          >
            <h2 className="text-lg font-bold text-ink">{sec.title}</h2>
            <p className="mt-2 text-sm leading-7 text-ink/80">{sec.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/events"
          className="btn btn-sm border-none bg-brand-primary px-5 text-white hover:bg-brand-secondary"
        >
          Browse Events
        </Link>
        <Link
          href="/"
          className="btn btn-sm border-brand-accent bg-white px-5 text-ink hover:bg-brand-soft"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
