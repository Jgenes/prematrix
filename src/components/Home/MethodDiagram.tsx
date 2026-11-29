const phases = [
  {
    step: "01",
    title: "Gap Analysis",
    desc: "Assess posture, data and risk across the estate",
  },
  {
    step: "02",
    title: "Architecture",
    desc: "Design secure, regulator-ready compliant solutions",
  },
  {
    step: "03",
    title: "Security Testing",
    desc: "Validate technical controls and resiliency before go-live",
  },
  {
    step: "04",
    title: "Deployment",
    desc: "Implement, train staff, monitor and maintain SLAs",
  },
];

/**
 * Single source of truth for the four-phase method on the homepage —
 * presented as one connected diagram (the duplicate section was removed).
 */
const MethodDiagram = () => {
  return (
    <section
      id="method"
      className="border-b border-silver/60 bg-mist py-16 antialiased dark:bg-white/[0.03] md:py-20 lg:py-24"
    >
      <div className="container max-w-[1200px]">
        <div className="mb-12 max-w-[760px]">
          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
            Methodology
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white md:text-[32px]">
            Our four-phase operating framework
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
            Every engagement moves through the same disciplined sequence — from evidence to
            architecture, to proof, to a supported go-live.
          </p>
        </div>

        {/* Connected diagram */}
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connector line (desktop) */}
          <li
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-[26px] hidden h-px bg-gradient-to-r from-primary/10 via-primary/60 to-primary/10 lg:block"
          />
          {phases.map((phase) => (
            <li key={phase.step} className="relative">
              <div className="mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-bold text-primary shadow-[0_0_0_6px_rgba(47,111,208,0.08)] dark:bg-gray-dark lg:mx-0">
                {phase.step}
              </div>
              <div className="mt-5 rounded-md border border-silver/70 bg-white p-5 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-black dark:text-white">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-body-color dark:text-body-color-dark">
                  {phase.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default MethodDiagram;
