"use client";

import Link from "next/link";

/** Leadership section — Managing Director's note. */
const MDNote = () => {
  return (
    <section
      id="leadership"
      className="border-b border-silver/60 bg-mist py-16 antialiased dark:bg-white/[0.03] md:py-20 lg:py-24"
    >
      <div className="container max-w-[1000px]">
        <div className="rounded-md border border-silver/70 bg-white p-8 shadow-[0_24px_48px_-32px_rgba(18,23,35,0.2)] dark:border-white/10 dark:bg-gray-dark md:p-12">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-silver/60 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
            <div>
              <span className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.24em] text-primary">
                Executive Leadership
              </span>
              <h2 className="text-xl font-bold tracking-tight text-black dark:text-white md:text-2xl">
                A Note from the Managing Director
              </h2>
            </div>
            <span className="self-start rounded-sm border border-silver/70 bg-mist px-3 py-1.5 text-[11px] font-semibold text-body-color dark:border-white/10 dark:bg-white/5 dark:text-body-color-dark sm:self-auto">
              Dar es Salaam, Tanzania
            </span>
          </div>

          <blockquote className="mb-7 text-[15px] italic leading-relaxed text-charcoal dark:text-gray-200">
            &ldquo;Tanzania&apos;s economy is going digital at speed: instant payments, mobile
            money, open APIs, cloud adoption and a rising regulatory bar for security and data
            protection, including the Personal Data Protection Act, 2022. Institutions need a
            partner who can design, build, secure and run technology, and prove compliance while
            doing it. PrimeMatrix was created for exactly that. We bring engineering depth,
            regulatory fluency and disciplined delivery under one roof, so our clients can focus
            on their customers.&rdquo;
          </blockquote>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-silver/60 pt-5 dark:border-white/10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-black dark:text-white">
                Samwel Phillip Madauda
              </h3>
              <p className="mt-1 text-[13px] font-medium text-primary">
                Managing Director, PrimeMatrix Tanzania Company Limited
              </p>
            </div>
            <Link
              href="/about"
              className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary transition-all hover:gap-2"
            >
              Read Corporate Standing →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MDNote;
