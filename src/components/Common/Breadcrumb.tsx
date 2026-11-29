import Link from "next/link";

const Breadcrumb = ({
  pageName,
  description,
}: {
  pageName: string;
  description: string;
}) => {
  return (
    <section className="relative z-10 overflow-hidden bg-charcoal pb-14 pt-[120px] font-sans antialiased md:pb-16 md:pt-[140px]">
      {/* ring motif */}
      <svg
        className="pointer-events-none absolute -right-28 -top-28 h-[380px] w-[380px] opacity-[0.12]"
        viewBox="0 0 380 380"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="190" cy="190" r="160" stroke="#C9CDD2" strokeWidth="2" />
        <path d="M190 30a160 160 0 0 0 0 320" stroke="#2F6FD0" strokeWidth="12" strokeLinecap="round" />
      </svg>

      <div className="container">
        <div className="max-w-[760px]">
          <h1 className="mb-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[36px]">
            {pageName}
          </h1>
          <p className="text-sm leading-relaxed text-silver md:text-[15px]">{description}</p>

          <nav aria-label="Breadcrumb" className="mt-6">
            <ol className="flex flex-wrap items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em]">
              <li>
                <Link
                  href="/"
                  className="text-accent-light transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-silver/50">
                /
              </li>
              <li className="text-silver" aria-current="page">
                {pageName}
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;
