import Link from "next/link";
import featuresData from "./featuresData";

const framework = [
  { step: "01", title: "Gap Analysis", desc: "Assess posture, data and risk across the estate" },
  { step: "02", title: "Architecture", desc: "Design secure, regulator-ready compliant solutions" },
  { step: "03", title: "Security Testing", desc: "Validate technical controls and resiliency before go-live" },
  { step: "04", title: "Deployment", desc: "Implement, train staff, monitor and maintain SLAs" },
];

export default function Features() {
  return <section id="features" className="portfolio-section"><div className="container portfolio-container">
    <div id="capabilities" className="portfolio-intro"><div><span className="section-kicker"><i /> OUR EXPERTISE / 01 · EIGHT INTEGRATED CAPABILITY PILLARS</span><h2>Complex challenges.<br /><em>Connected solutions.</em></h2></div><div><p>Eight capability pillars work independently or as a combined programme. Clients can start with a single service and grow into a complete managed ICT partnership.</p><span className="portfolio-index">THE PRIME MATRIX PORTFOLIO &nbsp; ↘</span></div></div>
    <div className="portfolio-list">{featuresData.map(feature => <Link href={feature.link || "/contact"} className="portfolio-row" key={feature.id}><span className="portfolio-number">{feature.letter ? `0${feature.id} / ${feature.letter}` : feature.id}</span><div className="portfolio-name"><span className="portfolio-icon">{feature.icon}</span><h3>{feature.title}</h3></div><p>{feature.paragraph}</p><span className="portfolio-arrow" aria-label="Learn more">↗</span></Link>)}</div>
    <div className="framework-panel"><div className="framework-intro"><span className="section-kicker"><i /> OUR METHODOLOGY / 02</span><h2>A clear path from<br /><em>strategy to delivery.</em></h2><p>Our Four-Phase Operating Framework</p></div><div className="framework-steps">{framework.map(item => <div key={item.step}><span>{item.step} /</span><h3>{item.title}</h3><p>{item.desc}</p></div>)}</div></div>
  </div></section>;
}
