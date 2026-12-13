import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return <section id="home" className="home-hero">
    <div className="container home-hero-inner">
      <div className="home-hero-copy"><span className="home-eyebrow"><span /> Company Profile 2026 · Secure. Compliant. Scalable.</span><h1>Engineering secure <em>digital systems.</em></h1><p>Integrated ICT infrastructure, cybersecurity, data-protection compliance, fintech software, and project delivery for banks, mobile network operators, government, mining, and enterprise.</p><div className="home-hero-actions"><Link href="#capabilities" className="home-primary">Explore our capabilities <span>↗</span></Link><Link href="/contact" className="home-secondary">Start a conversation <span>↗</span></Link></div></div>
      <div className="home-hero-visual"><Image src="/images/hero/digital-infrastructure.jpg" alt="Modern digital infrastructure" fill priority sizes="(max-width: 991px) 100vw, 50vw" className="home-hero-image" /><div className="home-visual-card"><span>BUILT FOR WHAT’S NEXT</span><strong>Secure by design.<br />Ready to scale.</strong><Link href="/mining">Explore mining solutions ↗</Link></div><div className="home-visual-index">01 / 04<br /><span>TECHNOLOGY WITH PURPOSE</span></div></div>
    </div>
    <div className="container home-metrics"><div><strong>8</strong><span>Capability pillars</span></div><div><strong>7</strong><span>PDPA phases</span></div><div><strong>15+</strong><span>Sectors served</span></div><div><strong>24/7</strong><span>Active monitoring</span></div></div>
  </section>;
}
