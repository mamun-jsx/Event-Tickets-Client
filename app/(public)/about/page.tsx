export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl bg-white px-4 py-16 sm:px-6">
      <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
        About Us
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
        About EventTickets
      </h1>
      <p className="mt-4 leading-7 text-ink/80">
        EventTickets is a full-stack event management and ticket booking
        platform built with Next.js, Express.js, and MongoDB. Attendees can
        discover events and book seats securely, Organizers can publish and
        manage their events, and Admins oversee users and transactions.
      </p>
    </section>
  );
}
