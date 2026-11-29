import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

const complianceFrameworks = ["PDPA 2022", "BoT", "TCRA", "PCI DSS", "ISO 27001"];

/** Purpose-made diagram: regulatory frameworks PrimeMatrix aligns solutions to. */
const ComplianceDiagram = () => (
  <div className="flex h-full flex-col justify-center gap-5 bg-mist px-6 py-8 dark:bg-white/[0.04]">
    <svg viewBox="0 0 460 210" className="w-full" role="img" aria-label="Compliance coverage diagram: solutions aligned to PDPA 2022, Bank of Tanzania, TCRA, PCI DSS and ISO 27001">
      {/* connectors */}
      <g stroke="#C9CDD2" strokeWidth="1.5" fill="none">
        <path d="M230 105 L80 45" />
        <path d="M230 105 L380 45" />
        <path d="M230 105 L60 160" />
        <path d="M230 105 L230 185" />
        <path d="M230 105 L400 160" />
      </g>
      {/* centre */}
      <circle cx="230" cy="105" r="46" fill="#2F6FD0" />
      <circle cx="230" cy="105" r="54" fill="none" stroke="#2F6FD0" strokeOpacity="0.35" strokeWidth="2" />
      <text x="230" y="100" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="Inter, Arial, sans-serif">Regulator-</text>
      <text x="230" y="117" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="Inter, Arial, sans-serif">Ready</text>
      {/* nodes */}
      <g fontSize="12" fontWeight="600" fontFamily="Inter, Arial, sans-serif" textAnchor="middle">
        <g>
          <rect x="20" y="26" width="120" height="34" rx="6" fill="#ffffff" stroke="#C9CDD2" />
          <text x="80" y="47" fill="#3A3B3E">PDPA 2022</text>
        </g>
        <g>
          <rect x="320" y="26" width="120" height="34" rx="6" fill="#ffffff" stroke="#C9CDD2" />
          <text x="380" y="47" fill="#3A3B3E">Bank of Tanzania</text>
        </g>
        <g>
          <rect x="0" y="143" width="120" height="34" rx="6" fill="#ffffff" stroke="#C9CDD2" />
          <text x="60" y="164" fill="#3A3B3E">TCRA</text>
        </g>
        <g>
          <rect x="170" y="168" width="120" height="34" rx="6" fill="#ffffff" stroke="#C9CDD2" />
          <text x="230" y="189" fill="#3A3B3E">PCI DSS</text>
        </g>
        <g>
          <rect x="340" y="143" width="120" height="34" rx="6" fill="#ffffff" stroke="#C9CDD2" />
          <text x="400" y="164" fill="#3A3B3E">ISO 27001</text>
        </g>
      </g>
    </svg>
    <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-body-color dark:text-body-color-dark">
      Solutions aligned — not certified — to these frameworks
    </p>
  </div>
);

const Flagship = () => {
  return (
    <section className="border-b border-silver/60 bg-white py-16 antialiased dark:bg-gray-dark md:py-20 lg:py-24">
      <div className="container max-w-[1200px]">
        <div className="mb-12 max-w-[720px]">
          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
            Flagship Offers
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white md:text-[32px]">
            Where urgency, regulation and buyers meet
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
            Two offers with a clear local driver: mining operations that must stay safe and
            productive, and institutions that must evidence compliance before regulators or
            auditors ask.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {/* Mining */}
          <article className="group flex flex-col overflow-hidden rounded-md border border-silver/70 bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(18,23,35,0.25)] dark:border-white/10 dark:bg-gray-dark">
            <div className="relative h-56 overflow-hidden md:h-64">
              <Image
                src="/images/flagship/mining-drone.jpg"
                alt="Inspection drone lighting an underground mine heading"
                width={1200}
                height={700}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-sm bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                Pillar B
              </span>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="text-lg font-bold tracking-tight text-black dark:text-white">
                Mining Technology &amp; Security
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                Underground pre-entry inspection drones, surface UAV surveys, site CCTV control
                rooms, edge servers, solar-hybrid power, and vetted Tanzanian manpower — safety
                and security evidence before personnel enter headings.
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-body-color dark:text-body-color-dark">
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Zero personnel exposure in uninspected headings
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Post-blast clearance verification with data-backed re-entry
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Control-room surveillance for pits, gold rooms and plant access
                </li>
              </ul>
              <Link
                href="/mining"
                className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-primary transition-all hover:gap-3"
              >
                Explore Mining Solutions
                <FiArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Compliance */}
          <article className="group flex flex-col overflow-hidden rounded-md border border-silver/70 bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(18,23,35,0.25)] dark:border-white/10 dark:bg-gray-dark">
            <div className="relative overflow-hidden border-b border-silver/60 dark:border-white/10">
              <span className="absolute left-4 top-4 z-10 rounded-sm bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                Pillar D
              </span>
              <ComplianceDiagram />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="text-lg font-bold tracking-tight text-black dark:text-white">
                Data Protection &amp; PDPA Compliance
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                Seven-phase PDPA 2022 compliance programme with ISO 27001 ISMS, PCI DSS
                readiness, Bank of Tanzania and TCRA alignment, DPIAs, and PDPC registration
                support — evidence produced as the programme runs.
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-body-color dark:text-body-color-dark">
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Personal data inventory, data-flow mapping and gap scoring
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Policies, ROPA, DPIAs and PDPC filing support
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Quarterly assurance and annual statutory review
                </li>
              </ul>
              <Link
                href="/data"
                className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-primary transition-all hover:gap-3"
              >
                Explore Compliance Programme
                <FiArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Flagship;
