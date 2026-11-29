"use client";

import { FiShield, FiTrendingUp, FiDollarSign } from "react-icons/fi";

const differentiators = [
  {
    title: "One Integrated Team",
    what: "Infrastructure, security, software, compliance and PMO under a single accountable contract.",
    proof: "Single point of contact and unified SLA",
  },
  {
    title: "Regulator-Ready by Design",
    what: "Solutions mapped to PDPA, BoT, TCRA, PCI DSS and ISO 27001 requirements from day one.",
    proof: "Compliance traceability matrix in every project",
  },
  {
    title: "Security in Every Layer",
    what: "Threat modelling, hardening and monitoring built into designs, not added later.",
    proof: "Independent testing before go-live",
  },
  {
    title: "Built for Critical Environments",
    what: "Architectures designed for 24/7, high-availability and high-transaction operations.",
    proof: "Availability targets defined in every SLA",
  },
  {
    title: "Local Presence, Global Standards",
    what: "Engineers on the ground in Tanzania, aligned with ITIL, PMI, COBIT and NIST practice.",
    proof: "Documented methods and professional credentials",
  },
  {
    title: "We Do More Than Write Documents",
    what: "We evaluate risks, find gaps, build governance, implement controls, train staff and monitor compliance.",
    proof: "Deliverables plus implementation and monitoring",
  },
];

const gains = [
  {
    icon: FiShield,
    title: "Lower Risk",
    desc: "Reduced breach, outage and audit-failure exposure through layered, tested controls.",
  },
  {
    icon: FiTrendingUp,
    title: "Faster Delivery",
    desc: "Proven playbooks, reusable accelerators and disciplined project governance (PMP/PRINCE2).",
  },
  {
    icon: FiDollarSign,
    title: "Lower Total Cost",
    desc: "Consolidated vendors, optimised architecture and predictable managed-service pricing.",
  },
];

const WhyUs = () => {
  return (
    <section
      id="why-us"
      className="border-b border-silver/60 bg-white py-16 antialiased dark:bg-gray-dark md:py-20 lg:py-24"
    >
      <div className="container max-w-[1200px]">
        <div className="mb-12 max-w-[720px]">
          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
            Value Proposition
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-black dark:text-white md:text-[32px]">
            Why institutions choose PrimeMatrix
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
            Institutions rarely struggle with a lack of technology. They struggle with fragmented
            vendors, unclear accountability, security gaps, and compliance evidence that arrives
            too late. PrimeMatrix removes those friction points.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((diff, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-md border border-silver/70 bg-white p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_16px_32px_-20px_rgba(47,111,208,0.3)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-black dark:text-white">
                  {diff.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-body-color dark:text-body-color-dark">
                  {diff.what}
                </p>
              </div>
              <div className="mt-5 border-t border-silver/60 pt-3.5 dark:border-white/10">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  How We Prove It
                </span>
                <span className="text-[13px] font-medium text-charcoal dark:text-silver">
                  {diff.proof}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* What clients gain */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {gains.map((gain) => {
            const Icon = gain.icon;
            return (
              <div
                key={gain.title}
                className="rounded-md bg-charcoal p-6 text-center dark:bg-white/[0.05]"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-light/15 text-accent-light">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                  {gain.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-silver">{gain.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
