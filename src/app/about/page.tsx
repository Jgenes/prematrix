"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiCheckCircle, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import "./about.css";

const values = [
  ["Integrity", "Transparent pricing, honest advice, and confidentiality by default across every engagement."],
  ["Excellence", "International engineering and compliance standards applied with deep local Tanzanian context."],
  ["Security First", "Security and data privacy engineered in from the ground up, never bolted on as an afterthought."],
  ["Accountability", "Clear system owners, measurable SLAs, and disciplined delivery we proudly stand behind."],
  ["Partnership", "We work as an accountable extension of the client’s own internal technology and compliance teams."],
  ["Local Empowerment", "Systematic skills transfer, local hiring, and community-minded economic growth for Tanzanian youth."],
];
const emptyForm = { name: "", email: "", organization: "", phone: "", message: "" };

export default function AboutPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setStatus({ type: null, message: "" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...formData, subject: `About Page Inquiry from ${formData.name}` }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit consultation request.");
      setStatus({ type: "success", message: "Thank you! Your request has been sent to info@primematrix.co.tz. Our team will contact you shortly." });
      setFormData(emptyForm);
    } catch (err) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : "Failed to send message. Please try again or call +255 783 700 007." });
    } finally { setLoading(false); }
  }

  return <main className="about-page">
    <section className="about-new-hero"><div className="about-container about-new-hero-grid"><div><nav className="about-new-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About PrimeMatrix</span></nav><span className="about-eyebrow">PRIMEMATRIX / WHO WE ARE</span><h1>Connected expertise. <em>Built for what comes next.</em></h1><p>An integrated Tanzanian ICT partner, bringing infrastructure, cybersecurity, data protection and digital solutions together.</p><div className="about-new-actions"><a href="#our-story">Explore our story <FiArrowRight aria-hidden="true" /></a><a href="#about-form">Talk to our team <FiArrowRight aria-hidden="true" /></a></div></div><div className="about-new-visual"><Image src="/images/about/aa.jpeg" alt="A technology professional working beside network equipment" fill priority sizes="(max-width: 850px) 100vw, 50vw" /><div><FiCheckCircle aria-hidden="true" /><span><strong>One connected approach</strong><small>Advice, engineering and operational support</small></span></div></div></div></section>
    <nav className="about-jump" aria-label="About page sections"><div className="about-container"><span>ON THIS PAGE</span><a href="#our-story">Our story</a><a href="#our-values">Our values</a><a href="#about-form">Contact</a></div></nav>
    <section id="our-story" className="about-story about-section"><div className="about-container about-story-grid">
      <div><span className="about-eyebrow">01 / WHO WE ARE</span><h2>One connected approach to <em>complex challenges.</em></h2><p className="about-lead">Engineering secure digital systems across the full lifecycle.</p></div>
      <div className="about-story-copy"><p>PrimeMatrix Tanzania Company Limited is a professional data protection, cybersecurity, ICT consulting, and digital transformation company. We deliver enterprise-grade infrastructure, security, compliance, and software engineering aligned with Tanzanian and international standards across the full lifecycle: <strong>advise, design, build, secure, and operate.</strong></p><p>Our name reflects our approach: a matrix connects many dimensions in one structure. We connect infrastructure, security, software, compliance, and project governance so technology decisions are made coherently and delivered without the gaps that appear when work is split across disconnected vendors.</p><Link href="/contact" className="about-text-link">Start a conversation <FiArrowUpRight aria-hidden="true" /></Link></div>
    </div><div className="about-container"><div className="about-process"><span>OUR APPROACH</span><div>{["Advise", "Design", "Build", "Secure", "Operate"].map((step, index) => <div key={step}><small>0{index + 1}</small><strong>{step}</strong></div>)}</div></div></div></section>
    <section id="our-values" className="about-section about-purpose"><div className="about-container"><div className="about-section-heading"><div><span className="about-eyebrow">02 / WHAT GUIDES US</span><h2>Purpose in every <em>decision.</em></h2></div><p>Our vision, mission and values shape how we work with institutions and communities across Tanzania.</p></div><div className="about-purpose-grid"><article><span>OUR VISION <FiArrowUpRight aria-hidden="true" /></span><h3>East Africa’s most trusted ICT partner.</h3><p>To be East Africa’s most trusted ICT partner, known for secure, reliable and compliant digital systems that power national growth.</p></article><article><span>OUR MISSION <FiArrowUpRight aria-hidden="true" /></span><h3>Engineering excellence. Accountable delivery.</h3><p>To design, build and protect mission-critical technology for Tanzanian institutions through engineering excellence, local regulatory expertise and accountable delivery.</p></article></div><div className="about-values-head"><div><span className="about-eyebrow">OUR FOUNDATION</span><h3>Our values in practice.</h3></div><p>Six principles that guide every engagement.</p></div><div className="about-values-list">{values.map(([title, desc], index) => <article key={title}><span>0{index + 1}</span><h4>{title}</h4><p>{desc}</p></article>)}</div></div></section>
    <section id="about-form" className="about-section about-contact"><div className="about-container about-contact-grid"><div className="about-contact-intro"><span className="about-eyebrow">03 / LET’S TALK</span><h2>Let’s build what <em>comes next.</em></h2><p>Whether preparing for a PDPA audit, upgrading banking infrastructure, or deploying mine safety technology, start with a conversation with our corporate desk.</p><div className="about-contact-links"><a href="mailto:info@primematrix.co.tz"><FiMail aria-hidden="true" /> info@primematrix.co.tz</a><a href="tel:+255783700007"><FiPhone aria-hidden="true" /> +255 783 700 007</a><span><FiMapPin aria-hidden="true" /> Dar es Salaam, Tanzania</span></div><Link href="/mining" className="about-text-link">Explore mining solutions <FiArrowUpRight aria-hidden="true" /></Link></div><div className="about-form-card"><div className="about-form-heading"><div><span>DIRECT INQUIRY</span><h3>Request a consultation</h3></div><FiCheckCircle aria-hidden="true" /></div><p>Tell us about your requirements and our team will get in touch.</p>{status.type && <div role={status.type === "error" ? "alert" : "status"} className={`about-form-status ${status.type}`}>{status.message}</div>}<form onSubmit={handleSubmit}><div className="about-form-fields"><div><label htmlFor="about-name">Full name *</label><input id="about-name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} placeholder="Your name" /></div><div><label htmlFor="about-email">Official email *</label><input id="about-email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} placeholder="you@organization.com" /></div><div><label htmlFor="about-organization">Organization</label><input id="about-organization" name="organization" autoComplete="organization" value={formData.organization} onChange={handleChange} placeholder="Organization name" /></div><div><label htmlFor="about-phone">Phone number</label><input id="about-phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+255" /></div><div className="about-form-wide"><label htmlFor="about-message">Consultation details *</label><textarea id="about-message" name="message" required rows={4} value={formData.message} onChange={handleChange} placeholder="Tell us about your requirements" /></div></div><button type="submit" disabled={loading}>{loading ? "Sending..." : "Send inquiry"}<FiArrowRight aria-hidden="true" /></button></form></div></div></section>
  </main>;
}
