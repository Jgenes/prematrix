import Image from "next/image";
import brandsData from "@/components/Brands/brandsData";

export default function ClientStrip() {
  return <section className="client-strip" aria-label="Companies we have worked with"><div className="container client-strip-inner"><div className="client-strip-heading"><span>OUR TRACK RECORD</span><h2>Companies we have worked with</h2></div><div className="client-strip-logos">{brandsData.map(brand => <div className="client-strip-item" key={brand.id}><div className="client-strip-image"><Image src={brand.imageLight || brand.image} alt={brand.name} fill sizes="140px" /></div><span>{brand.name}</span></div>)}</div></div></section>;
}
