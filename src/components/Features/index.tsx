import SingleFeature from "./SingleFeature";
import featuresData from "./featuresData";

const Features = () => {
  return (
    <section
      id="capabilities"
      className="border-b border-silver/60 bg-white py-16 font-sans antialiased dark:bg-gray-dark md:py-20 lg:py-24"
    >
      <div className="container max-w-[1200px]">
        {/* Section header */}
        <div className="mb-12 max-w-[760px]">
          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
            Service Portfolio
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white md:text-[32px]">
            Eight integrated capability pillars
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
            Eight capability pillars work independently or as a combined programme. Clients can
            start with a single service and grow into a complete managed ICT partnership.
          </p>
        </div>

        {/* 8 Capability Pillars Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="h-full rounded-md border border-silver/70 bg-white p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_16px_32px_-20px_rgba(47,111,208,0.35)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-primary/60"
            >
              <SingleFeature feature={feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
