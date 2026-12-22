import Image from "next/image";

const collaborationData = [
  {
    name: "Rich Man",
    logo: "/richman.jpeg",
    category: "Business",
    description: "Premium men's fashion & lifestyle apparel partner.",
  },
  {
    name: "Aarong",
    logo: "/arong.png",
    category: "Business",
    description: "Iconic artisanal crafts & heritage lifestyle brand.",
  },
  {
    name: "Le Reve",
    logo: "/LeReve.jpeg",
    category: "Business",
    description: "Contemporary fashion & cultural event sponsor.",
  },
  {
    name: "Grameenphone",
    logo: "/Grameenphone_Logo_GP_Logo.svg.webp",
    category: "Corporate",
    description: "Nationwide digital & live connectivity partner.",
  },
  {
    name: "Robi",
    logo: "/roby.svg",
    category: "Corporate",
    description: "Leading telecom & youth festival event sponsor.",
  },
  {
    name: "ACI",
    logo: "/aci-plc.png",
    category: "Corporate",
    description: "Trusted conglomerate supporting community events.",
  },
];

const CollaborationCard = ({
  item,
}: {
  item: (typeof collaborationData)[number];
}) => (
  <div className="mx-3 flex w-60 shrink-0 flex-col items-center justify-between rounded-2xl border border-brand-soft bg-white p-5 shadow-sm transition-colors hover:border-brand-accent sm:w-64">
    {/* Uniform logo container so every brand logo appears the exact same size */}
    <div className="flex h-16 w-36 items-center justify-center">
      <Image
        src={item.logo}
        alt={`${item.name} logo`}
        width={144}
        height={64}
        className="max-h-14 w-auto object-contain"
      />
    </div>

    <div className="mt-3 text-center">
      <p className="line-clamp-2 text-xs leading-relaxed text-ink/75">
        {item.description}
      </p>
      <span className="mt-2 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary">
        {item.category}
      </span>
    </div>
  </div>
);

const Collaboration = () => {
  // Duplicate array for seamless infinite marquee loop
  const marqueeItems = [...collaborationData, ...collaborationData];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      {/* Top Area */}
      <div className="mb-10 text-center">
        <span className="badge border-brand-accent bg-brand-soft px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
          Trusted Partners
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Recently We Collaborated with{" "}
          <span className="text-brand-primary">Top Brands</span>
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-ink/70 sm:text-base">
          Our goal is to create impactful events that empower industries,
          businesses, and entrepreneurs.
        </p>
      </div>

      {/* Marquee Area: Row 1 (Left to Right) & Row 2 (Right to Left) */}
      <div className="space-y-5 overflow-hidden py-2">
        <div className="marquee-track overflow-hidden">
          <div className="animate-marquee-right">
            {marqueeItems.map((item, idx) => (
              <CollaborationCard key={`ltr-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        <div className="marquee-track overflow-hidden">
          <div className="animate-marquee-left">
            {marqueeItems.map((item, idx) => (
              <CollaborationCard key={`rtl-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collaboration;
