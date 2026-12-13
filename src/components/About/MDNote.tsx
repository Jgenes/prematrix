import Link from "next/link";
import Image from "next/image";
import CardCarousel from "@/components/Common/CardCarousel";
import { FiArrowUpRight, FiShield, FiTrendingUp, FiDollarSign, FiLayers, FiCheckCircle, FiLock, FiActivity, FiMapPin, FiFileText } from "react-icons/fi";

const differentiators = [
  { icon: FiLayers, title: "One Integrated Team", what: "Infrastructure, security, software, compliance and PMO under a single accountable contract.", proof: "Single point of contact and unified SLA" },
  { icon: FiCheckCircle, title: "Regulator-Ready by Design", what: "Solutions mapped to PDPA, BoT, TCRA, PCI DSS and ISO 27001 requirements from day one.", proof: "Compliance traceability matrix in every project" },
  { icon: FiLock, title: "Security in Every Layer", what: "Threat modelling, hardening and monitoring built into designs, not added later.", proof: "Independent testing before go-live" },
  { icon: FiActivity, title: "Built for Critical Environments", what: "Architectures designed for 24/7, high-availability and high-transaction operations.", proof: "Resilience and availability considered in solution design" },
  { icon: FiMapPin, title: "Local Presence, Global Standards", what: "Engineers on the ground in Tanzania, aligned with ITIL, PMI, COBIT and NIST practice.", proof: "Documented methods aligned with established practices" },
  { icon: FiFileText, title: "We Do More Than Write Documents", what: "We evaluate risks, find gaps, build governance, implement controls, train staff and monitor compliance.", proof: "Deliverables plus implementation and monitoring" },
];
const outcomes = [
  { icon: FiShield, title: "Lower Risk", text: "Reduced breach, outage and audit-failure exposure through layered, tested controls." },
  { icon: FiTrendingUp, title: "Faster Delivery", text: "Proven playbooks, reusable accelerators and disciplined project governance (PMP/PRINCE2)." },
  { icon: FiDollarSign, title: "Lower Total Cost", text: "Consolidated vendors, optimised architecture and predictable managed-service pricing." },
];

export function ValueSection() {
  return <section className="value-section"><div className="container value-container">
      <div className="section-heading value-heading"><div><span className="editorial-label"><i /> THE PRIME MATRIX DIFFERENCE</span><h2>Built around<br /><em>what matters.</em></h2></div><div className="section-heading-aside"><p>Institutions rarely struggle with a lack of technology. They struggle with fragmented vendors, unclear accountability, security gaps, and compliance evidence that arrives too late. PrimeMatrix removes those friction points.</p></div></div>
      <CardCarousel label="PrimeMatrix advantages">{differentiators.map(({ icon: Icon, title, what, proof }, index) => <article className="value-card" key={title}><div className="value-card-head"><span><Icon aria-hidden="true" /></span><small>0{index + 1}</small></div><h3>{title}</h3><p>{what}</p><div className="value-proof"><span>HOW WE PROVE IT</span><strong>{proof}</strong></div></article>)}</CardCarousel>
      <div className="outcomes-bar"><div><span>THE OUTCOME</span><h3>Made for<br />meaningful progress.</h3></div>{outcomes.map(({ icon: Icon, title, text }) => <div key={title}><Icon aria-hidden="true" /><h4>{title}</h4><p>{text}</p></div>)}</div>
    </div></section>;
}

export function LeadershipSection() {
  return <section className="leadership-section"><div className="container leadership-layout"><div className="leadership-visual leadership-portrait"><Image src="/images/team/managing-director.jpg" alt="Samwel Phillip Madauda, Managing Director of PrimeMatrix Tanzania" fill sizes="(max-width: 700px) 100vw, 45vw" /><div className="leadership-portrait-caption"><span>PRIMEMATRIX / TANZANIA</span><strong>Thinking beyond technology<span>.</span></strong><span>SECURE. COMPLIANT. SCALABLE.</span></div></div><div className="leadership-copy"><span className="editorial-label"><i /> EXECUTIVE LEADERSHIP</span><h2>A note from our<br />Managing Director.</h2><blockquote>&ldquo;Tanzania&apos;s economy is going digital at speed: instant payments, mobile money, open APIs, cloud adoption and a rising regulatory bar for security and data protection, including the Personal Data Protection Act, 2022. Institutions need a partner who can design, build, secure and run technology, and prove compliance while doing it. PrimeMatrix was created for exactly that. We bring engineering depth, regulatory fluency and disciplined delivery under one roof, so our clients can focus on their customers.&rdquo;</blockquote><div className="leadership-author"><div><strong>Samwel Phillip Madauda</strong><span>Managing Director, PrimeMatrix Tanzania Company Limited<br />Dar es Salaam, Tanzania</span></div><Link href="/about" aria-label="Read corporate standing"><FiArrowUpRight aria-hidden="true" /></Link></div><Link href="/about" className="leadership-link">Read Corporate Standing <span>↗</span></Link></div></div></section>
  ;
}
