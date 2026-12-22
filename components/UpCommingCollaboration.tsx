import Image from "next/image";
import Link from "next/link";

const HIGHLIGHTS = [
  "Career Guide",
  "Market Analysis",
  "Job-Related Career Plan",
  "Practical Learning",
  "Job Fair & Networking",
];

const UpCommingCollaboration = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-brand-soft bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        {/* Left Side: Jhankar Mahbub Image */}
        <div className="lg:col-span-5">
          <div className="relative h-80 w-full overflow-hidden rounded-2xl border-2 border-brand-accent bg-brand-soft/30 shadow-md sm:h-96">
            <Image
              src="/jhanker.png"
              alt="Jhankar Mahbub — CEO, Programming Hero"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Right Side: Upcoming Collaboration Details */}
        <div className="space-y-4 lg:col-span-7">
          <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Upcoming Collaboration
          </span>

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Programming <span className="text-brand-primary">Hero</span>
            </h2>
            <p className="mt-1 text-sm font-semibold text-brand-primary sm:text-base">
              CEO: Jhankar Mahbub
            </p>
          </div>

          <p className="max-w-xl text-sm leading-7 text-ink/80 sm:text-base">
            Our main goal is to make people industry-standard and skilled in{" "}
            <span className="font-semibold text-ink">Programming</span> and{" "}
            <span className="font-semibold text-ink">Data Science</span> through
            hands-on events, mentorship, and career-focused workshops.
          </p>

          <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-brand-soft bg-brand-soft/25 px-3.5 py-2.5 text-sm font-medium text-ink"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              href="/events?category=Workshop"
              className="btn border-none bg-brand-primary px-6 text-white hover:bg-brand-secondary"
            >
              Explore Tech Workshops
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpCommingCollaboration;
