import Link from "next/link";

export default function Breadcrumb({ pageName, description }: { pageName: string; description: string }) {
  return <section className="interior-hero">
    <div className="interior-hero-visual" aria-hidden="true" />
    <div className="container interior-hero-inner">
      <nav aria-label="Breadcrumb" className="interior-crumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">{pageName}</span></nav>
      <div className="interior-heading"><div><span className="interior-eyebrow"><i /> PRIME MATRIX / EXPERTISE</span><h1>{pageName}<span>.</span></h1></div><div className="interior-description"><p>{description}</p><Link href="/contact">Start a conversation <span>↗</span></Link></div></div>
      <div className="interior-bottom"><span>INTEGRATED THINKING. REAL-WORLD IMPACT.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </div>
  </section>;
}
