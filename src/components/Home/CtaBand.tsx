import Link from "next/link";
import { FiDownload, FiMessageCircle, FiCalendar } from "react-icons/fi";

/**
 * Conversion strip: downloadable company profile, readiness discussion, WhatsApp.
 */
const CtaBand = () => {
  return (
    <section
      id="get-started"
      className="relative overflow-hidden bg-charcoal py-16 antialiased md:py-20"
    >
      {/* ring motif */}
      <svg
        className="pointer-events-none absolute -left-32 -bottom-40 h-[420px] w-[420px] opacity-[0.1]"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="210" cy="210" r="180" stroke="#C9CDD2" strokeWidth="2" />
        <path d="M210 30a180 180 0 0 0 0 360" stroke="#2F6FD0" strokeWidth="14" strokeLinecap="round" />
      </svg>

      <div className="container relative max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-accent-light">
              Start the Conversation
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-[32px]">
              Request a readiness discussion
            </h2>
            <p className="mt-3 max-w-[560px] text-sm leading-relaxed text-silver">
              Tell us about your estate, your regulators and your timeline. We will come back with
              a scoped next step — whether that is a PDPA gap assessment, a security health check,
              or a full infrastructure review.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact"
              className="flex flex-1 items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary-dark"
            >
              <FiCalendar size={16} aria-hidden="true" />
              Request a Consultation
            </Link>
            <a
              href="/profile/PrimeMatrix-Company-Profile-2026.pdf"
              download
              className="flex flex-1 items-center justify-center gap-2.5 rounded-sm border border-silver/50 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-white hover:bg-white/10"
            >
              <FiDownload size={16} aria-hidden="true" />
              Company Profile
            </a>
            <a
              href="https://wa.me/255783700007"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2.5 rounded-sm border border-silver/50 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-white hover:bg-white/10"
            >
              <FiMessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
