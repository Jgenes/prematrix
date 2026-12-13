import Link from "next/link";

export default function Breadcrumb({ pageName, description }: { pageName: string; description: string }) {
  return <section className="page-hero">
    <div className="container page-hero-inner">
      <nav aria-label="Breadcrumb" className="page-crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{pageName}</span></nav>
      <div className="page-hero-content"><div><span className="page-hero-label"><span /> PrimeMatrix Tanzania</span><h1>{pageName}</h1></div><p>{description}</p></div>
    </div>
  </section>;
}
