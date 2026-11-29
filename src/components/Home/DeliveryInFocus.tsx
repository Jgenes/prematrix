import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

const engagements = [
  {
    title: "Safety & Inspection",
    tag: "Mining",
    image: "/images/cases/safety-inspection.jpg",
    alt: "Drone pilot and surveyor operating a survey drone at a mine site",
    desc: "Underground pre-entry inspection drones, surface surveys, and hazard visibility before personnel enter headings.",
    points: ["Collision-tolerant UAV inspection", "Post-blast clearance verification", "Photogrammetry & volumetrics"],
    href: "/mining",
    cta: "Mining safety solutions",
  },
  {
    title: "Security & Site IT",
    tag: "Mining & Enterprise",
    image: "/images/cases/security-control-room.jpg",
    alt: "Control room video wall displaying site CCTV feeds",
    desc: "CCTV, access control, control room video walls, site data rooms, resilient networks, and 3-2-1 backup systems.",
    points: ["Thermal & PTZ analytics cameras", "Biometric access for sensitive zones", "Ruggedised site data rooms"],
    href: "/engineering",
    cta: "Site IT & networks",
  },
  {
    title: "Power & People",
    tag: "Operations",
    image: "/images/cases/power-hybrid.jpg",
    alt: "Solar array and battery storage at a remote industrial site",
    desc: "Solar, battery hybrid, generator power, plus vetted skilled and general Tanzanian manpower for operations.",
    points: ["Solar PV with battery storage", "Auto-changeover generator sets", "Local content compliant staffing"],
    href: "/mining",
    cta: "Power & manpower",
  },
];

/**
 * Three short engagement cards — the slot that previously repeated the
 * four-phase method. Content is limited to verified delivery areas.
 */
const DeliveryInFocus = () => {
  return (
    <section
      id="delivery"
      className="border-b border-silver/60 bg-white py-16 antialiased dark:bg-gray-dark md:py-20 lg:py-24"
    >
      <div className="container max-w-[1200px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[720px]">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
              Delivery in Focus
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white md:text-[32px]">
              Where our work lands on the ground
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
              PrimeMatrix has supported mining, industrial, security and private enterprise
              clients across Tanzania with safety, security, and accountable digital delivery.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-primary transition-all hover:gap-3"
          >
            Discuss a project
            <FiArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {engagements.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-md border border-silver/70 bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(18,23,35,0.25)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={520}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-sm bg-charcoal/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[15px] font-bold uppercase tracking-[0.08em] text-black dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-body-color dark:text-body-color-dark">
                  {item.desc}
                </p>
                <ul className="mt-4 space-y-1.5 text-[12.5px] text-body-color dark:text-body-color-dark">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-2 border-t border-silver/60 pt-4 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary transition-all group-hover:gap-3 dark:border-white/10"
                >
                  {item.cta}
                  <FiArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliveryInFocus;
