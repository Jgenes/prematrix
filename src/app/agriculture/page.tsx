import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { benefits, challenges, commandCentre, details } from "./ProposalDetails";
import { FiArrowDown, FiArrowRight, FiBarChart2, FiCloud, FiRadio, FiShield, FiTruck, FiUsers } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Smart Agriculture IoT | PrimeMatrix Tanzania",
  description: "Connected workforce, farm monitoring, logistics and agricultural intelligence for smarter operations.",
};

const phases = [
  { number: "01", icon: FiUsers, eyebrow: "PEOPLE & OPERATIONS", title: "Know who is working where", name: "Workforce management", description: "Start with RFID cards, wristbands or wearables and smart monitoring points to record attendance, work-zone presence and movement across designated locations. Biometric access can be considered where appropriate.", features: ["Employee identification and attendance", "Work-zone visibility and deployment", "Defined alerts and operational reporting"] },
  { number: "02", icon: FiTruck, eyebrow: "PRODUCE & MOVEMENT", title: "Keep produce and logistics in view", name: "Cold chain, logistics & fleet", description: "Connect cold-chain and fleet information to support produce quality and give teams a clearer view of logistics across the operation.", features: ["Cold-room temperature and humidity", "Vehicle location and routes", "Cargo conditions and logistics status"] },
  { number: "03", icon: FiShield, eyebrow: "SAFETY & SECURITY", title: "Bring security signals together", name: "Physical security & surveillance", description: "Bring physical security information into the wider operational picture, helping teams identify incidents and coordinate a response.", features: ["CCTV and intelligent cameras", "Perimeter monitoring and intrusion detection", "Access control and incident alerts"] },
  { number: "04", icon: FiCloud, eyebrow: "FIELD & ENVIRONMENT", title: "Understand conditions in the field", name: "AgriMet, soil & irrigation", description: "Use weather stations and field sensors to support irrigation monitoring, automation and more informed farming decisions.", features: ["Weather, rainfall and soil conditions", "Temperature, humidity and water levels", "Irrigation and equipment monitoring"] },
];
const steps = [
  ["Register", "Issue an RFID card or wearable and, where appropriate, link it to biometric identification at an access point."],
  ["Assign", "Assign the employee to a work zone and use monitoring points to identify presence in designated areas."],
  ["Monitor", "Record defined activities and movements to support operational visibility throughout the workday."],
  ["Sign off", "Record departure and working hours at the access point, updating attendance and operational records."],
  ["Review", "Use dashboards, reports and analytics to review activity and respond to exceptions."],
];

export default function AgriculturePage() {
  return <main className="agriculture-page">
    <Breadcrumb pageName="Smart Agriculture IoT" description="A connected foundation for more visible, efficient and data-driven agricultural operations." />

    <section className="farm-overview" id="overview"><div className="farm-container farm-overview-grid">
      <div><span className="farm-kicker">SMART AGRICULTURE · OVERVIEW</span><h1>One connected view.<br /><em>A smarter farm.</em></h1><p>Large farms need timely information across dispersed people, assets and production zones. Connect workforce identification, field sensors and operational intelligence to move from manual reporting to proactive decisions.</p><div className="farm-actions"><Link href="/contact" className="farm-button">Discuss your farm requirements <FiArrowRight aria-hidden="true" /></Link><a href="#solutions" className="farm-text-link">Explore the solution <FiArrowDown aria-hidden="true" /></a></div></div>
      <div className="farm-map" aria-label="Conceptual overview of a connected farm"><div className="farm-map-top"><span>CONNECTED FARM</span><span>CONCEPT OVERVIEW</span></div><div className="farm-map-center"><FiBarChart2 aria-hidden="true" /><strong>Agri-SOC</strong><span>Unified operational view</span></div><div className="farm-map-nodes"><span><FiUsers aria-hidden="true" /> Workforce</span><span><FiTruck aria-hidden="true" /> Logistics</span><span><FiShield aria-hidden="true" /> Security</span><span><FiCloud aria-hidden="true" /> Field data</span></div></div>
    </div></section>

    <nav className="farm-nav" aria-label="Agriculture page sections"><div className="farm-container"><span>ON THIS PAGE</span><a href="#solutions">Solutions</a><a href="#how-it-works">How it works</a><a href="#farm-command">Agri-SOC</a><a href="#outcomes">Benefits</a></div></nav>

    <section className="farm-challenge" id="farm-challenges"><div className="farm-container farm-challenge-grid"><div><span className="farm-kicker">THE CHALLENGE</span><h2>Running a farm is complex.<br />Seeing the whole picture shouldn’t be.</h2><p>Manual supervision and periodic reports remain useful, but may not provide the continuous visibility needed across geographically dispersed operations.</p></div><div className="farm-challenge-list">{challenges.map(([title,text],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>

    <section className="farm-solutions" id="solutions"><div className="farm-container"><div className="farm-section-heading"><div><span className="farm-kicker">THE SOLUTION · FOUR PHASES</span><h2>Build around the way your farm works.</h2></div><p>Begin with workforce management, then progressively integrate logistics, security and agricultural intelligence as operational needs evolve.</p></div><div className="farm-phase-list">{phases.map(({number,icon:Icon,eyebrow,title,name,description,features})=><article className="farm-phase" key={number}><div className="farm-phase-side"><span>PHASE {number}</span><div className="farm-phase-icon"><Icon aria-hidden="true" /></div><strong>{name}</strong></div><div className="farm-phase-main"><span className="farm-kicker">{eyebrow}</span><h3>{title}</h3><p>{description}</p><ul>{features.map(feature=><li key={feature}>{feature}</li>)}</ul></div></article>)}</div></div></section>

    <section className="farm-workflow" id="how-it-works"><div className="farm-container"><div className="farm-section-heading"><div><span className="farm-kicker">PHASE ONE IN PRACTICE</span><h2>From registration to insight.</h2></div><p>A practical workforce workflow supports more reliable attendance, accountability and operational reporting.</p></div><ol>{steps.map(([title,text],i)=><li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>

    <section className="farm-command" id="farm-command"><div className="farm-container farm-command-grid"><div><span className="farm-kicker">FINAL INTEGRATION</span><h2>Meet the Agri-SOC.</h2><p>A unified operational intelligence platform brings workforce, fleet, security and agricultural data together. Dashboards, alerts, incident management and decision support help teams coordinate across the farm.</p><div className="farm-command-label"><FiBarChart2 aria-hidden="true" /><div><strong>From field to decision</strong><span>One coordinated operational view</span></div></div></div><div className="farm-command-list">{commandCentre.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="farm-infrastructure" id="infrastructure"><div className="farm-container farm-infra-grid"><div><span className="farm-kicker">THE CONNECTED FOUNDATION</span><h2>Designed for the realities of the field.</h2><p>The final design depends on the farm’s terrain, infrastructure and operational requirements. Expand each area to explore the proposed solution.</p><div className="farm-infra-note"><FiRadio aria-hidden="true" /><span>Wi-Fi, LoRaWAN, 4G/5G, private wireless or Ethernet can be selected to suit coverage needs. Edge computing can process and temporarily store data locally where required.</span></div></div><div className="farm-details">{details.map((item,i)=><details key={item.title}><summary><span>0{i+1}</span><strong>{item.title}</strong><b aria-hidden="true">+</b></summary><div><p>{item.intro}</p><ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul></div></details>)}<details><summary><span>04</span><strong>Security and data protection</strong><b aria-hidden="true">+</b></summary><div><p>Operational and employee information needs appropriate safeguards. The proposed approach includes authentication, role-based access, secure communications and storage, device security, network segmentation where appropriate, encryption, logging, backups, monitoring and data protection controls.</p></div></details></div></div></section>

    <section className="farm-outcomes" id="outcomes"><div className="farm-container"><div className="farm-section-heading"><div><span className="farm-kicker">EXPECTED BENEFITS</span><h2>Better information. Better decisions.</h2></div><p>The proposed solution supports a gradual transition towards proactive, data-driven agriculture.</p></div><div className="farm-outcomes-grid">{benefits.map(([title,text],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="farm-cta"><div className="farm-container"><div><span className="farm-kicker">LET’S TALK ABOUT YOUR FARM</span><h2>Start with your operational priorities.</h2><p>Explore a phased approach tailored to your farm, people and infrastructure.</p></div><Link href="/contact" className="farm-button">Talk to our team <FiArrowRight aria-hidden="true" /></Link></div></section>
  </main>;
}
