import Link from "next/link";
import featuresData from "./featuresData";
import CardCarousel from "@/components/Common/CardCarousel";

const framework = [
  { step: "01", title: "Gap Analysis", desc: "Assess posture, data and risk across the estate" },
  { step: "02", title: "Architecture", desc: "Design secure, regulator-ready compliant solutions" },
  { step: "03", title: "Security Testing", desc: "Validate technical controls and resiliency before go-live" },
  { step: "04", title: "Deployment", desc: "Implement, train staff, monitor and maintain SLAs" },
];

export default function Features() {
  return <section id="features" className="solutions-section"><div className="container solutions-container">
    <div id="capabilities" className="section-heading"><div><span className="editorial-label"><i /> WHAT WE DO</span><h2>Expertise that works<br /><em>better together.</em></h2></div><div className="section-heading-aside"><p>Eight capability pillars work independently or as a combined programme. Clients can start with a single service and grow into a complete managed ICT partnership.</p><span>OUR CAPABILITIES <b>↘</b></span></div></div>
    <CardCarousel label="Capabilities">{featuresData.map(feature => <Link href={feature.link || "/contact"} className="solution-card" key={feature.id}>
      <div className="solution-top"><span className="solution-icon">{feature.icon}</span><span className="solution-number">{feature.letter ? `PILLAR ${feature.letter}` : `0${feature.id}`}</span></div>
      <div className="solution-content"><h3>{feature.title}</h3><p>{feature.paragraph}</p><span className="solution-link">Explore capability <b>↗</b></span></div>
    </Link>)}</CardCarousel>
    <div className="approach"><div className="approach-heading"><span className="editorial-label"><i /> HOW WE WORK</span><h2>From the first question<br />to what comes next.</h2><p>Our four-phase operating framework brings clarity to every step.</p></div><div className="approach-steps">{framework.map(item => <div className="approach-step" key={item.step}><span>{item.step}</span><h3>{item.title}</h3><p>{item.desc}</p></div>)}</div></div>
  </div></section>;
}
