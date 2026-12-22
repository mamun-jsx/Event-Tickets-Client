import Link from "next/link";

const FESTIVAL_NIGHTS = [
  { date: "16 Dec", title: "Victory Day" },
  { date: "25 Dec", title: "Christmas Celebration" },
  { date: "31 Dec", title: "New Year Night" },
];

const ConcertSection = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div
        className="relative overflow-hidden rounded-3xl bg-cover bg-center shadow-lg"
        style={{ backgroundImage: "url('/concert.jpg')" }}
      >
        {/* Dark + Brand Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-brand-primary/75" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-4">
            <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
              2026 Events • Largest Concert Festival
            </span>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              2026&apos;s Largest Festival for Concert &amp; Live Music
            </h2>

            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              Celebrate the biggest nights of the year —{" "}
              <span className="font-semibold text-brand-soft">
                16th Victory Day
              </span>
              ,{" "}
              <span className="font-semibold text-brand-soft">
                25th Christmas
              </span>
              , and{" "}
              <span className="font-semibold text-brand-soft">
                31st December New Year Celebration
              </span>
              . Book your ticket now, don&apos;t be late!
            </p>

            {/* Highlighted Dates */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {FESTIVAL_NIGHTS.map((night) => (
                <div
                  key={night.date}
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    {night.date}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {night.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/events?category=Concert"
              className="btn border-none bg-brand-primary px-7 text-white hover:bg-brand-secondary"
            >
              Book Ticket Now
            </Link>
            <Link
              href="/events"
              className="btn border-white/40 bg-white/10 px-7 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-ink"
            >
              View All Events
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConcertSection;
