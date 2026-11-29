"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  { value: "8", label: "Capability Pillars" },
  { value: "7", label: "PDPA Phases" },
  { value: "4", label: "Delivery Phases" },
  { value: "6", label: "Client Organisations" },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden bg-charcoal pb-14 pt-[110px] antialiased md:pb-20 md:pt-[130px] xl:pb-24 xl:pt-[150px]"
    >
      {/* Brand ring motif */}
      <svg
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] opacity-[0.12] xl:-right-24"
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="280" cy="280" r="240" stroke="#C9CDD2" strokeWidth="2" />
        <path
          d="M280 40a240 240 0 0 0 0 480"
          stroke="#2F6FD0"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="280" cy="280" r="170" stroke="#C9CDD2" strokeWidth="1" strokeDasharray="4 10" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/95 to-charcoal/70 xl:to-transparent" aria-hidden="true" />

      <div className="container relative max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent-light/40 bg-accent-light/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-light"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-light" />
              Secure. Compliant. Scalable.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 text-[34px] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl xl:text-[56px]"
            >
              Engineering Secure{" "}
              <span className="text-accent-light">Digital Systems</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto mb-9 max-w-[600px] text-[15px] leading-relaxed text-silver md:text-base lg:mx-0"
            >
              Integrated ICT infrastructure, cybersecurity, data-protection compliance, fintech
              software, and project delivery for banks, mobile network operators, government,
              mining, and enterprise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12 flex flex-wrap justify-center gap-3.5 lg:justify-start"
            >
              <Link
                href="/contact"
                className="rounded-sm bg-primary px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
              >
                Request a Readiness Discussion
              </Link>
              <Link
                href="#capabilities"
                className="rounded-sm border border-silver/50 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:border-white hover:bg-white/10"
              >
                Explore Our Services
              </Link>
            </motion.div>

            {/* Verified stats */}
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid max-w-[560px] grid-cols-2 gap-x-6 gap-y-6 rounded-md border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-2xl font-bold tracking-tight text-accent-light">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-silver">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative hidden lg:block"
          >
            <div className="relative overflow-hidden rounded-lg border border-white/10 shadow-2xl shadow-black/40">
              <Image
                src="/images/hero/mining-aerial.jpg"
                alt="Aerial view of a mining operation in Tanzania at dusk with a survey drone overhead"
                width={1200}
                height={800}
                priority
                className="h-[440px] w-full object-cover xl:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div className="rounded-md border border-white/15 bg-black/40 px-4 py-3 backdrop-blur-md">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                    Flagship Sector
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Mining Technology &amp; Security
                  </p>
                </div>
                <Link
                  href="/mining"
                  className="rounded-sm bg-primary px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary-dark"
                >
                  View Solutions
                </Link>
              </div>
            </div>
            {/* offset ring accent */}
            <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full border-2 border-accent-light/40" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
