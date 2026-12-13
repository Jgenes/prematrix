const work = [
  { title: "Safety & Inspection", text: "Underground pre-entry inspection drones, surface surveys, and hazard visibility before personnel enter headings." },
  { title: "Security & Site IT", text: "CCTV, access control, control room video walls, site data rooms, resilient networks, and 3-2-1 backup systems." },
  { title: "Power & People", text: "Solar, battery hybrid, generator power, plus vetted skilled and general Tanzanian manpower for operations." },
];
export default function Brands() {
  return <section className="clients-section"><div className="container clients-container"><div className="section-heading"><div><span className="editorial-label"><i /> APPLICATIONS</span><h2>Solutions for<br /><em>real-world operations.</em></h2></div><div className="section-heading-aside"><p>Our capabilities support the safety, security and infrastructure needs of mining and enterprise environments.</p></div></div><div className="work-grid">{work.map((item, index) => <article key={item.title}><span>0{index + 1} / CAPABILITY</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>;
}
