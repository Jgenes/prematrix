"use client";
import Link from "next/link";
import Logo from "@/components/Logo";

const pillarLinks = [
  { name: "Mining Technology & Security", href: "/mining" },
  { name: "Infrastructure & Networking", href: "/engineering" },
  { name: "Cybersecurity & Forensics", href: "/cyber" },
  { name: "PDPA & Compliance", href: "/data" },
  { name: "Software & Digital Banking", href: "/software" },
  { name: "Fintech Systems", href: "/fintech" },
  { name: "Platform & Managed Services", href: "/platform" },
];

const corporateLinks = [
  { name: "About PrimeMatrix", href: "/about" },
  { name: "Corporate Standing", href: "/about#corporate-standing" },
  { name: "Training Academy", href: "/training" },
  { name: "Research & Insights", href: "/insights" },
  { name: "Contact & Support", href: "/contact" },
  { name: "Company Profile (PDF)", href: "/profile/PrimeMatrix-Company-Profile-2026.pdf" },
];

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-charcoal font-sans antialiased">
      <div className="container">
        <div className="-mx-4 flex flex-wrap pb-2 pt-16 md:pt-20">
          {/* Branding */}
          <div className="w-full px-4 md:w-1/2 lg:w-4/12">
            <div className="mb-12 max-w-[360px] lg:mb-16">
              <Link href="/" className="mb-6 inline-block" aria-label="PrimeMatrix Tanzania — Home">
                <Logo height={48} variant="light" />
              </Link>
              <p className="mb-5 text-[13.5px] leading-relaxed text-silver">
                PrimeMatrix Tanzania Company Limited delivers integrated ICT infrastructure,
                cybersecurity, data-protection compliance, fintech software, and mining technology
                for banks, mobile network operators, government, and enterprise.
              </p>
              <div className="space-y-1 text-[12px] text-silver">
                <p>
                  <span className="font-bold text-white">BRELA Reg:</span> 193286410
                </p>
                <p>
                  <span className="font-bold text-white">TRA TIN:</span> 193-286-410
                </p>
                <p>
                  <span className="font-bold text-white">Incorporated:</span> 27 January 2026
                </p>
              </div>
            </div>
          </div>

          {/* Capability Pillars */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                Capability Pillars
              </h2>
              <ul className="space-y-3">
                {pillarLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-silver transition-colors duration-200 hover:text-accent-light"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Corporate */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                Corporate
              </h2>
              <ul className="space-y-3">
                {corporateLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-silver transition-colors duration-200 hover:text-accent-light"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="w-full px-4 md:w-1/2 lg:w-3/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                Head Office
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    Location
                  </p>
                  <p className="text-[13px] leading-relaxed text-silver">
                    Morogoro Road, Kibamba Ward,
                    <br />
                    Ubungo Municipal Council,
                    <br />
                    P. O. Box 22678, Dar es Salaam, Tanzania
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    Telephone
                  </p>
                  <p className="text-[13px] text-silver">
                    <a
                      href="tel:+255783700007"
                      className="transition-colors hover:text-accent-light"
                    >
                      +255 783 700 007
                    </a>
                    <br />
                    <a
                      href="tel:+255767159898"
                      className="transition-colors hover:text-accent-light"
                    >
                      +255 767 159 898
                    </a>
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    Email
                  </p>
                  <p className="text-[13px] text-silver">
                    <a
                      href="mailto:info@primematrix.co.tz"
                      className="transition-colors hover:text-accent-light"
                    >
                      info@primematrix.co.tz
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-silver/40 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-[11.5px] font-medium tracking-wide text-silver sm:text-left">
            © 2026 PrimeMatrix Tanzania Company Limited. All rights reserved. | TIN 193-286-410 |
            BRELA 193286410
          </p>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-accent-light sm:text-right">
            Secure. Compliant. Scalable.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
