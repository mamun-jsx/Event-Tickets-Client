import Link from "next/link";
import BrandAmbassadorSection from "@/components/BrandAmbassadorSection";
import Collaboration from "@/components/Collaboration";
import UpCommingCollaboration from "@/components/UpCommingCollaboration";

const ROLE_CARDS = [
  {
    role: "Attendee",
    description:
      "Browse upcoming concerts, conferences, and workshops, filter by category or price, check live seat availability, and book tickets in seconds.",
  },
  {
    role: "Organizer",
    description:
      "Publish and manage your own events from a dedicated dashboard, update schedules or ticket capacity anytime, and monitor ticket sales in real time.",
  },
  {
    role: "Admin",
    description:
      "Oversee platform quality by managing registered users, assigning organizer permissions, monitoring all events, and keeping the community safe.",
  },
];

const FAQS = [
  {
    question: "What is TickPluse and how does it work?",
    answer:
      "TickPluse is a full-stack event discovery and ticket booking platform built with Next.js, Express.js, and MongoDB. Attendees can explore events and reserve seats, while organizers publish and manage events from their own dashboard.",
  },
  {
    question: "How do I book a ticket for an event?",
    answer:
      "Open the Events page, choose an event you want to attend, review the date, location, and available seats on the Event Details page, and complete your booking from your Attendee account.",
  },
  {
    question: "Can I host and manage my own events on TickPluse?",
    answer:
      "Yes. Once your account has the Organizer role, you get access to the Organizer Dashboard where you can create new events, edit event details, adjust seat counts, or remove cancelled events.",
  },
  {
    question: "How does TickPluse prevent double booking or overselling?",
    answer:
      "Every event tracks totalSeats and availableSeats on the server. When tickets are reserved or updated, the backend validates available seat capacity before confirming so events are never oversold.",
  },
  {
    question: "Is my account and dashboard data secure?",
    answer:
      "Yes. Passwords are hashed using bcrypt, authentication uses signed JWT tokens with httpOnly cookies, and every protected API endpoint checks both login status and user role on the server.",
  },
  {
    question: "How can brands or communities collaborate with TickPluse?",
    answer:
      "We actively partner with corporate sponsors, tech communities, and lifestyle brands for flagship concerts, job fairs, and workshops. Reach out via the Get in Touch form in the footer to connect with our team.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      {/* Section 1: About Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <span className="badge border-brand-accent bg-brand-soft px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
          About TickPluse
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Connecting People to{" "}
          <span className="text-brand-primary">Live Experiences</span> Across
          Every City
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ink/75 sm:text-base">
          TickPluse is built to make discovering, organizing, and booking live
          events effortless. From sold-out music festivals and cultural nights to
          career-shaping tech conferences, we bring attendees, organizers, and
          brands together on one reliable platform.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/events"
            className="btn border-none bg-brand-primary px-6 text-white hover:bg-brand-secondary"
          >
            Browse Events
          </Link>
          <Link
            href="/register"
            className="btn border-brand-primary bg-white px-6 text-ink hover:bg-brand-soft"
          >
            Join TickPluse
          </Link>
        </div>
      </section>

      {/* Section 2: Mission & Vision */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-brand-soft bg-brand-soft/20 p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Our Mission
            </span>
            <h2 className="mt-2 text-2xl font-bold text-ink">
              Simple, Transparent Ticketing for Everyone
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink/80">
              We eliminate the friction of finding trustworthy events and
              securing seats. Every listing shows clear pricing, real-time seat
              availability, and verified organizer information so attendees can
              book with complete confidence.
            </p>
          </div>

          <div className="rounded-3xl border border-brand-soft bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Our Vision
            </span>
            <h2 className="mt-2 text-2xl font-bold text-ink">
              Empowering Organizers, Creators &amp; Brands
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink/80">
              Behind every great concert, workshop, or summit is an organizer
              managing dozens of moving parts. TickPluse equips creators and
              industry partners with clean tools to publish events, track
              capacity, and grow thriving communities.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: How TickPluse Works (Roles) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 text-center">
          <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Platform Ecosystem
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Built for Every Role in the Event Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROLE_CARDS.map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-brand-soft bg-white p-6 shadow-sm transition-colors hover:border-brand-accent"
            >
              <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-primary">
                {item.role}
              </span>
              <h3 className="mt-3 text-lg font-bold text-ink">
                For {item.role}s
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Brand Ambassador */}
      <BrandAmbassadorSection />

      {/* Section 5: Brand Collaborations */}
      <Collaboration />

      {/* Section 6: Upcoming Collaboration */}
      <UpCommingCollaboration />

      {/* Section 7: FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Help &amp; Support
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-ink/70">
            Everything you need to know about booking tickets, hosting events,
            and collaborating with TickPluse.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.question}
              className="collapse collapse-plus rounded-2xl border border-brand-soft bg-white shadow-sm"
            >
              <input
                type="radio"
                name="tickpluse-faq"
                defaultChecked={idx === 0}
              />
              <div className="collapse-title text-base font-bold text-ink">
                {faq.question}
              </div>
              <div className="collapse-content text-sm leading-relaxed text-ink/80">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
