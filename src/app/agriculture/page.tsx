import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { AgricultureBenefits, AgricultureChallenges, AgricultureCommandCentre, AgricultureTechnicalDetails } from "./ProposalDetails";
import { FiActivity, FiBarChart2, FiCloud, FiCpu, FiLock, FiMapPin, FiRadio, FiShield, FiTruck, FiUsers } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Smart Agriculture IoT | PrimeMatrix Tanzania",
  description: "Connected workforce, farm monitoring, logistics and agricultural intelligence for smarter operations.",
};

const capabilities = [
  { icon: FiUsers, title: "Workforce identification", text: "RFID cards, wristbands or wearables, supported by smart monitoring points, can record attendance, work-zone presence and movement across designated locations." },
  { icon: FiCloud, title: "Environmental & equipment sensing", text: "IoT sensors can monitor temperature, humidity, soil conditions, water levels and equipment status to help teams identify issues early." },
  { icon: FiRadio, title: "Farm-wide connectivity", text: "Wi-Fi, LoRaWAN, 4G/5G, private wireless or Ethernet can connect field devices, selected according to terrain, coverage and infrastructure requirements." },
  { icon: FiCpu, title: "Edge computing", text: "Where needed, on-site processing and temporary storage can improve responsiveness and reduce dependence on continuous internet connectivity." },
  { icon: FiBarChart2, title: "Dashboards & analytics", text: "Bring workforce and sensor data together in operational and executive dashboards, historical reports, trend analysis and automated alerts." },
  { icon: FiShield, title: "Security by design", text: "Authentication, role-based access, secure communications, encryption, device security, logging and backups support a securely governed environment." },
];

const phases = [
  { number: "01", icon: FiUsers, title: "Workforce management", text: "Start with RFID or wearable identification, biometric access where appropriate, smart monitoring points, attendance, work-zone visibility, alerts and reporting." },
  { number: "02", icon: FiTruck, title: "Cold chain, logistics & fleet", text: "Monitor cold-room temperature and humidity, vehicle location, routes and cargo conditions to support produce quality and logistics visibility." },
  { number: "03", icon: FiShield, title: "Physical security & surveillance", text: "Bring together CCTV, intelligent cameras, perimeter monitoring, access control, intrusion detection and incident alerts." },
  { number: "04", icon: FiCloud, title: "AgriMet, soil & irrigation", text: "Use weather stations and soil, rainfall and environmental sensors to support irrigation monitoring, automation and data-driven farming." },
];

const steps = [
  ["Register", "Issue an RFID card or wearable and, where appropriate, link it to biometric identification at an access point."],
  ["Assign", "Assign the employee to a work zone and use monitoring points to identify presence in designated areas."],
  ["Monitor", "Record defined activities and movements to support operational visibility throughout the workday."],
  ["Sign off", "Record departure and working hours at the access point, updating attendance and operational records."],
  ["Review", "Use dashboards, reports and analytics to review activity and respond to exceptions."],
];

export default function AgriculturePage() {
  return (
    <main className="agriculture-page bg-white font-sans text-gray-700 antialiased dark:bg-gray-dark dark:text-gray-300">
      <Breadcrumb pageName="Smart Agriculture IoT" description="A connected foundation for more visible, efficient and data-driven agricultural operations." />
      <nav className="agri-jump" aria-label="On this page"><div><span>EXPLORE THE SOLUTION</span><a href="#farm-challenges">The challenge</a><a href="#farm-solution">Capabilities</a><a href="#implementation">Implementation</a><a href="#farm-command">Agri-SOC</a></div></nav>
      <section className="agri-intro redesign-section service-section border-b border-gray-100 py-16 dark:border-gray-800 md:py-24">
        <div className="container grid max-w-[1150px] items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">Connected agriculture</span>
            <h1 className="mb-6 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl">Turn farm operations into actionable intelligence.</h1>
            <p className="mb-6 leading-relaxed text-body-color dark:text-gray-300">Large farms need timely information across dispersed people, assets and production zones. Smart Agriculture IoT brings workforce identification, field sensors, connectivity and centralized analytics together to help management move from manual reporting to proactive decisions.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-xl bg-primary px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-primary/90">Discuss your farm requirements</Link>
              <a href="#implementation" className="rounded-xl border border-gray-300 px-7 py-4 text-xs font-bold uppercase tracking-wider text-black transition hover:border-primary dark:border-gray-700 dark:text-white">Explore the phases</a>
            </div>
          </div>
          <div className="agri-intro-panel rounded-xl bg-gray-50 p-8 dark:bg-gray-900 sm:p-10">
            <div className="agri-panel-heading"><span className="agri-panel-dot" /> CONNECTED FARM OVERVIEW <span className="agri-panel-live">CONCEPT</span></div><p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">From field to decision</p>
            <div className="space-y-5">
              {[{ icon: FiMapPin, title: "See what is happening", text: "Capture activity and conditions across farm zones." }, { icon: FiActivity, title: "Identify exceptions", text: "Use monitoring and alerts to respond sooner." }, { icon: FiBarChart2, title: "Act with confidence", text: "Turn operational data into reports and insights." }].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-4"><Icon className="mt-1 shrink-0 text-2xl text-primary" aria-hidden="true" /><div><h2 className="font-bold text-black dark:text-white">{title}</h2><p className="mt-1 text-sm leading-relaxed text-body-color dark:text-gray-400">{text}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>
      <AgricultureChallenges />
      <section id="farm-solution" className="agri-solution redesign-section service-section py-16 md:py-24">
        <div className="container max-w-[1150px]">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">The solution</p>
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white">A connected agricultural ecosystem</h2>
          <p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">Combine field infrastructure and operational intelligence in a scalable platform designed around the needs of the farm.</p>
          <div className="industry-capabilities">{capabilities.map(({ icon: Icon, title, text }, index) => <article key={title}><span className="industry-cap-number">0{index + 1}</span><span className="industry-cap-icon"><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>
      <AgricultureTechnicalDetails />
      <section id="implementation" className="agri-implementation redesign-section service-section bg-gray-50 py-16 dark:bg-gray-900 md:py-24">
        <div className="container max-w-[1150px]">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">A phased approach</p>
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white">Build the foundation. Expand the intelligence.</h2>
          <p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">Begin with workforce management, then progressively integrate logistics, security and agricultural intelligence as operational needs evolve.</p>
          <ol className="industry-phase-list">{phases.map(({ number, icon: Icon, title, text }) => <li key={number}><span className="industry-phase-number">{number}</span><div><span className="industry-phase-label">IMPLEMENTATION PHASE</span><h3>{title}</h3><p>{text}</p></div><Icon className="industry-phase-icon" aria-hidden="true" /></li>)}</ol>
          <div className="mt-6 rounded-lg bg-primary p-8 text-white"><p className="mb-2 text-xs font-bold uppercase tracking-widest text-white/80">Final integration</p><h3 className="mb-3 text-2xl font-bold">Centralized Agri-SOC command centre</h3><p className="max-w-3xl text-sm leading-relaxed text-white/90">A unified operational platform brings workforce, fleet, security and agricultural data together with farm-wide visualization, dashboards, alerts, incident management and decision support.</p></div>
        </div>
      </section>
      <AgricultureCommandCentre />
      <section className="agri-workflow redesign-section service-section py-16 md:py-24"><div className="container max-w-[1150px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Phase one in practice</p><h2 className="mb-4 text-3xl font-bold text-black dark:text-white">A simple workforce workflow</h2><p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">A practical first step towards more reliable attendance, accountability and operational reporting.</p>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{steps.map(([title, text], index) => <li key={title} className="border-t-2 border-primary pt-5"><span className="text-xs font-bold text-primary">0{index + 1}</span><h3 className="mb-2 mt-2 font-bold text-black dark:text-white">{title}</h3><p className="text-sm leading-relaxed text-body-color dark:text-gray-400">{text}</p></li>)}</ol>
      </div></section>
      <AgricultureBenefits />
      <section className="agri-closing redesign-section service-section border-t border-gray-100 py-16 dark:border-gray-800"><div className="container grid max-w-[1150px] gap-10 md:grid-cols-2"><div><FiLock className="mb-4 text-3xl text-primary" aria-hidden="true" /><h2 className="mb-4 text-2xl font-bold text-black dark:text-white">Security and data protection</h2><p className="text-sm leading-relaxed text-body-color dark:text-gray-300">Operational and employee information needs appropriate safeguards. The proposed approach includes user authentication, role-based access, secure communications and storage, device security, network segmentation where appropriate, encryption, system logging, backups, security monitoring and data protection controls.</p></div><div><h2 className="mb-4 text-2xl font-bold text-black dark:text-white">Designed for better decisions</h2><p className="mb-6 text-sm leading-relaxed text-body-color dark:text-gray-300">Improve visibility and accountability, optimize labor and resources, reduce reporting delays and create a scalable foundation for future smart farming initiatives.</p><Link href="/contact" className="inline-block rounded-xl bg-primary px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-primary/90">Talk to our team</Link></div></div></section>
    </main>
  );
}
