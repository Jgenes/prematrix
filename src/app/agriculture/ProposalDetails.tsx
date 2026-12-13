const challenges = [
  ["Limited field visibility", "Dispersed production zones make it difficult to see whether work is progressing as planned and resources are deployed effectively."],
  ["Workforce accountability", "Manual registers and physical supervision can make attendance, work-zone activity and deployment difficult to verify across a large farm."],
  ["Delayed information", "Updates received after field activities have taken place can delay action on operational issues, inefficiencies and emerging risks."],
  ["Fragmented data and exceptions", "Unstructured records limit trend analysis, while equipment issues, non-compliance or environmental concerns may remain unnoticed until inspection."],
];

const details = [
  {
    title: "Smart workforce identification and monitoring points",
    intro: "RFID wristbands, smart cards or other approved wearables identify personnel at strategically positioned monitoring points. Placement depends on farm layout, work patterns and operational requirements.",
    points: ["Capture employee identification and entry and exit times", "Record presence in designated work zones and movement between operational zones", "Record defined activities and events to help verify deployment and operational plans", "Support attendance records and supervision without constant physical oversight"],
  },
  {
    title: "Environmental sensors, connectivity and edge computing",
    intro: "Field devices and communications are selected to suit the farm’s terrain, size, infrastructure and operational needs.",
    points: ["Monitor temperature, humidity, soil conditions, water levels, environmental conditions, equipment status and machinery performance", "Connect devices through Wi-Fi, LoRaWAN, 4G/5G, private wireless, Ethernet or other suitable industrial IoT technologies", "Process data locally and temporarily store it at the edge where required", "Reduce dependence on continuous internet connectivity and improve responsiveness and continuity"],
  },
  {
    title: "Centralized management and analytics",
    intro: "Authorized users can bring information from monitoring points, workforce systems and sensors into a common operational view.",
    points: ["Executive and operational dashboards for workforce and environmental monitoring", "Automated alerts and notifications for defined exceptions", "Operational reports and historical data for performance and trend analysis", "Insights that support resource planning, governance and continuous improvement"],
  },
];

const commandCentre = [
  ["Workforce intelligence", "Attendance, movement, work zones and workforce accountability."],
  ["Fleet and logistics intelligence", "Vehicle locations and routes, cold-chain conditions and logistics status."],
  ["Security intelligence", "CCTV, access events, perimeter incidents and security alerts."],
  ["Agricultural intelligence", "Weather, soil conditions, irrigation status and environmental conditions."],
  ["Alerts and incident management", "Centralized alerts, critical-event escalation and coordinated response."],
  ["Dashboards and decision support", "Executive and departmental reporting, cross-domain analytics and farm-wide visualization."],
];

const benefits = [
  ["Operational efficiency", "Automated monitoring and reporting can reduce reliance on manual processes."],
  ["Accountability", "More reliable presence and activity information helps management understand deployment across designated areas."],
  ["Better decisions", "Current and historical data support faster, evidence-based operational decisions."],
  ["Productivity and resources", "Identify inefficiencies and improve the use of labor, equipment and farm resources."],
  ["Earlier intervention", "Defined alerts can help teams identify exceptions and environmental or operational risks sooner."],
  ["Scalability", "Expand over time with more farm zones, sensors, equipment and smart agriculture applications."],
];

export function AgricultureChallenges() {
  return <section id="farm-challenges" className="agri-challenges bg-gray-50 py-16 dark:bg-gray-900 md:py-24"><div className="container max-w-[1150px]">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">The business challenge</p>
    <h2 className="mb-4 text-3xl font-bold text-black dark:text-white">Better oversight across a growing farm</h2>
    <p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">Manual supervision and periodic reports remain useful, but on their own may not provide the continuous visibility needed to manage large, geographically dispersed operations.</p>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{challenges.map(([title, text]) => <article key={title} className="rounded-lg bg-white p-6 dark:bg-gray-dark"><h3 className="mb-3 font-bold text-black dark:text-white">{title}</h3><p className="text-sm leading-relaxed text-body-color dark:text-gray-400">{text}</p></article>)}</div>
  </div></section>;
}

export function AgricultureTechnicalDetails() {
  return <section className="agri-technical border-t border-gray-100 py-16 dark:border-gray-800 md:py-24"><div className="container max-w-[1150px]">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Solution details</p>
    <h2 className="mb-4 text-3xl font-bold text-black dark:text-white">How the system works</h2>
    <p className="mb-8 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">Explore the monitoring, infrastructure and analytics capabilities proposed for a connected farm. The final design depends on the site assessment and operational requirements.</p>
    <div className="space-y-4">{details.map((item) => <details key={item.title} className="group rounded-lg border border-gray-200 dark:border-gray-700"><summary className="cursor-pointer list-none px-6 py-5 font-bold text-black dark:text-white"><span className="flex items-center justify-between gap-4">{item.title}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45">+</span></span></summary><div className="border-t border-gray-100 px-6 py-5 dark:border-gray-800"><p className="mb-4 text-sm leading-relaxed text-body-color dark:text-gray-300">{item.intro}</p><ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-body-color dark:text-gray-400">{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></details>)}</div>
  </div></section>;
}

export function AgricultureCommandCentre() {
  return <section id="farm-command" className="agri-command py-16 md:py-24"><div className="container max-w-[1150px]">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Unified command</p><h2 className="mb-4 text-3xl font-bold text-black dark:text-white">Inside the Agri-SOC</h2>
    <p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">More than a room with screens, the command centre is an operational intelligence platform that correlates information across the four implementation phases to support a coordinated view of the farm.</p>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{commandCentre.map(([title, text]) => <article key={title} className="border-l-2 border-primary pl-5"><h3 className="mb-2 font-bold text-black dark:text-white">{title}</h3><p className="text-sm leading-relaxed text-body-color dark:text-gray-400">{text}</p></article>)}</div>
  </div></section>;
}

export function AgricultureBenefits() {
  return <section className="agri-benefits bg-gray-50 py-16 dark:bg-gray-900 md:py-24"><div className="container max-w-[1150px]">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Expected benefits</p><h2 className="mb-4 text-3xl font-bold text-black dark:text-white">From operational data to business value</h2>
    <p className="mb-10 max-w-3xl leading-relaxed text-body-color dark:text-gray-300">The proposed solution is intended to support proactive management and a gradual transition to data-driven agriculture.</p>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{benefits.map(([title, text]) => <article key={title} className="rounded-lg bg-white p-6 dark:bg-gray-dark"><h3 className="mb-2 font-bold text-black dark:text-white">{title}</h3><p className="text-sm leading-relaxed text-body-color dark:text-gray-400">{text}</p></article>)}</div>
  </div></section>;
}
