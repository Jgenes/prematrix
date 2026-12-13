import Image from "next/image";
import brandsData from "./brandsData";

const work = [
  { title: "Safety & Inspection", text: "Underground pre-entry inspection drones, surface surveys, and hazard visibility before personnel enter headings." },
  { title: "Security & Site IT", text: "CCTV, access control, control room video walls, site data rooms, resilient networks, and 3-2-1 backup systems." },
  { title: "Power & People", text: "Solar, battery hybrid, generator power, plus vetted skilled and general Tanzanian manpower for operations." },
];
export default function Brands() {
  return <section className="clients-section"><div className="container clients-container"><div className="section-heading"><div><span className="editorial-label"><i /> OUR TRACK RECORD</span><h2>Partnerships that<br /><em>move things forward.</em></h2></div><div className="section-heading-aside"><p>PrimeMatrix has supported leading mining, industrial, security, and private enterprise clients across Tanzania with safety, security, and accountable digital delivery.</p></div></div>
    <div className="client-grid">{brandsData.map(brand => <article key={brand.id} className="client-card"><div className="client-logo"><Image src={brand.imageLight || brand.image} alt={brand.name} fill sizes="(max-width: 600px) 40vw, 170px" /></div><div><h3>{brand.name}</h3>{brand.sector && <p>{brand.sector}</p>}</div></article>)}</div>
    <div className="work-grid">{work.map((item, index) => <article key={item.title}><span>0{index + 1} / OUR WORK</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
  </div></section>;
}
