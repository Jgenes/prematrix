import Link from "next/link";
import Orbit from "./Orbit";

export default function Hero() {
  return <section id="home" className="new-hero">
    <div className="new-hero-art" aria-hidden="true" />
    <div className="container new-hero-container">
      <div className="new-hero-top"><span><i /> PrimeMatrix Tanzania</span><span>Company profile 2026 &nbsp; / &nbsp; Secure. Compliant. Scalable.</span></div>
      <div className="new-hero-main"><div className="new-hero-copy"><p className="new-hero-kicker">Technology for a more connected future</p><h1>Engineering<br /><em>secure digital</em><br />systems<span>.</span></h1><p className="new-hero-description">Integrated ICT infrastructure, cybersecurity, data-protection compliance, fintech software, and project delivery for banks, mobile network operators, government, mining, and enterprise.</p><div className="new-hero-actions"><Link href="#capabilities">Explore our capabilities <span>↗</span></Link><Link href="/contact">Start a conversation <span>↗</span></Link><Link href="/mining">Mining solutions <span>↗</span></Link></div></div>
        <Orbit />
      </div>
      <div className="new-hero-bottom"><span>SCROLL TO EXPLORE <b>↓</b></span><p>One partner. Integrated expertise.<br />Built for Tanzania.</p><span>01 — 04</span></div>
    </div>
    <div className="hero-stats-wrap"><div className="container hero-stats"><p>Designed for<br /><strong>critical environments.</strong></p><div><strong>8</strong><span>Capability pillars</span></div><div><strong>7</strong><span>PDPA phases</span></div><div><strong>ICT</strong><span>Integrated expertise</span></div><div><strong>TZ</strong><span>Local presence</span></div></div></div>
  </section>;
}
