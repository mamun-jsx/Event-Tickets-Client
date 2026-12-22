import Image from "next/image";
import Link from "next/link";

const BrandAmbassadorSection = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-brand-soft bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        {/* Left Side: Title, Name & Description */}
        <div className="space-y-4 lg:col-span-7">
          <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Our Brand Ambassador
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Rafsan <span className="text-brand-primary">Sabab</span>
          </h2>

          <p className="text-sm font-medium text-brand-primary sm:text-base">
            Official Brand Ambassador of TickPluse
          </p>

          <p className="max-w-xl text-sm leading-7 text-ink/80 sm:text-base">
            As the face of TickPluse, Rafsan Sabab brings energy, passion, and
            live entertainment closer to every fan. Whether it&apos;s sold-out
            concerts, youth festivals, or flagship conferences, Rafsan partners
            with TickPluse to make discovering and booking your favorite events
            fast, reliable, and unforgettable.
          </p>

          <div className="pt-2">
            <Link
              href="/events"
              className="btn border-none bg-brand-primary px-6 text-white hover:bg-brand-secondary"
            >
              Explore Events
            </Link>
          </div>
        </div>

        {/* Right Side: Ambassador Image */}
        <div className="lg:col-span-5">
          <div className="relative h-80 w-full overflow-hidden rounded-2xl border-2 border-brand-accent bg-brand-soft/30 shadow-md sm:h-96">
            <Image
              src="/rafsanSabab.jpeg"
              alt="Rafsan Sabab — Brand Ambassador of TickPluse"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandAmbassadorSection;
