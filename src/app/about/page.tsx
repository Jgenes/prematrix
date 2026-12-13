"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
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
const registrations = [
  ["Registered legal name", "PRIMEMATRIX TANZANIA COMPANY LIMITED"],
  ["Legal status", "Limited liability company incorporated under the Companies Act, 2002 (Section 15)"],
  ["Certificate of incorporation", "No. 193286410, issued 27 January 2026 by Registrar of Companies (BRELA)"],
  ["Tax registration (TRA)", "TIN 193-286-410, effective 27 January 2026 | Kimara Tax Office, Kinondoni"],
  ["TRA physical location", "Plot No. 443, Block Q9, Kinondoni, Dar es Salaam"],
  ["Principal place of business", "Morogoro Road, Kibamba Ward, Ubungo Municipal Council, Dar es Salaam | P. O. Box 22678"],
  ["Official contacts", "+255 783 700 007 | +255 767 159 898 | info@primematrix.co.tz | primematrix.co.tz"],
];
const licences = [
  { name: "ICT Consultancy (Local)", issuer: "Ubungo Municipal Council", number: "BL01396922025-2605180752", issued: "05 Feb 2026", expires: "04 Feb 2027", scope: "ICT strategy, cybersecurity & PDPA compliance advisory, architecture, audits, PMO & training." },
  { name: "Online Marketing & Sales", issuer: "BRELA", number: "20000107279", issued: "07 Feb 2026", expires: "06 Feb 2027", scope: "Digital platforms, web and e-commerce solutions, online sales and marketing enablement." },
  { name: "Supply of ICT Equipment", issuer: "Ubungo Municipal Council", number: "BL01396922025-2605186576", issued: "16 Apr 2026", expires: "15 Apr 2027", scope: "Servers, networking, CCTV, access control, backup systems, drones and ICT hardware supply." },
];
const credentials = [
  ["Security & Auditing", "CISSP, CISM, CISA, CEH, OSCP"],
  ["Cloud & Infrastructure", "CCNP, VCP, AWS Certified, Microsoft Azure"],
  ["Project & Governance", "PMP, PRINCE2, ITIL 4, COBIT, ISO 27001 Lead Auditor"],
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
    <Breadcrumb pageName="About PrimeMatrix" description="An integrated Tanzanian ICT partner, bringing infrastructure, cybersecurity, data protection and digital solutions together." />
    <nav className="about-jump" aria-label="About page sections"><div className="about-container"><span>ON THIS PAGE</span><a href="#our-story">Our story</a><a href="#our-values">Our values</a><a href="#leadership">Leadership</a><a href="#corporate-standing">Corporate standing</a><a href="#about-form">Contact</a></div></nav>
    <section id="our-story" className="about-story about-section"><div className="about-container about-story-grid">
      <div><span className="about-eyebrow">01 / WHO WE ARE</span><h2>One connected approach to <em>complex challenges.</em></h2><p className="about-lead">Engineering secure digital systems across the full lifecycle.</p></div>
      <div className="about-story-copy"><p>PrimeMatrix Tanzania Company Limited is a professional data protection, cybersecurity, ICT consulting, and digital transformation company. We deliver enterprise-grade infrastructure, security, compliance, and software engineering aligned with Tanzanian and international standards across the full lifecycle: <strong>advise, design, build, secure, and operate.</strong></p><p>Our name reflects our approach: a matrix connects many dimensions in one structure. We connect infrastructure, security, software, compliance, and project governance so technology decisions are made coherently and delivered without the gaps that appear when work is split across disconnected vendors.</p><Link href="/contact" className="about-text-link">Start a conversation <FiArrowUpRight aria-hidden="true" /></Link></div>
    </div><div className="about-container"><div className="about-process"><span>OUR APPROACH</span><div>{["Advise", "Design", "Build", "Secure", "Operate"].map((step, index) => <div key={step}><small>0{index + 1}</small><strong>{step}</strong></div>)}</div></div></div></section>
    <section id="our-values" className="about-section about-purpose"><div className="about-container"><div className="about-section-heading"><div><span className="about-eyebrow">02 / WHAT GUIDES US</span><h2>Purpose in every <em>decision.</em></h2></div><p>Our vision, mission and values shape how we work with institutions and communities across Tanzania.</p></div><div className="about-purpose-grid"><article><span>OUR VISION <FiArrowUpRight aria-hidden="true" /></span><h3>East Africa’s most trusted ICT partner.</h3><p>To be East Africa’s most trusted ICT partner, known for secure, reliable and compliant digital systems that power national growth.</p></article><article><span>OUR MISSION <FiArrowUpRight aria-hidden="true" /></span><h3>Engineering excellence. Accountable delivery.</h3><p>To design, build and protect mission-critical technology for Tanzanian institutions through engineering excellence, local regulatory expertise and accountable delivery.</p></article></div><div className="about-values-head"><div><span className="about-eyebrow">OUR FOUNDATION</span><h3>Our values in practice.</h3></div><p>Six principles that guide every engagement.</p></div><div className="about-values-list">{values.map(([title, desc], index) => <article key={title}><span>0{index + 1}</span><h4>{title}</h4><p>{desc}</p></article>)}</div></div></section>
    <section id="leadership" className="about-section about-leadership"><div className="about-container about-leader-grid"><div className="about-portrait"><Image src="/images/team/managing-director.jpg" alt="Samwel Phillip Madauda, Managing Director of PrimeMatrix Tanzania" fill sizes="(max-width: 767px) 100vw, 45vw" /><div className="about-portrait-label"><span>EXECUTIVE LEADERSHIP</span><strong>Samwel Phillip Madauda</strong><small>Managing Director</small></div></div><div className="about-leader-copy"><span className="about-eyebrow">03 / A NOTE FROM OUR MD</span><h2>Technology should work <em>for people.</em></h2><blockquote>“Tanzania&apos;s economy is going digital at speed: instant payments, mobile money, open APIs, cloud adoption and a rising regulatory bar for security and data protection, including the Personal Data Protection Act, 2022. Institutions need a partner who can design, build, secure and run technology, and prove compliance while doing it. PrimeMatrix was created for exactly that. We bring engineering depth, regulatory fluency and disciplined delivery under one roof, so our clients can focus on their customers.”</blockquote><div className="about-leader-signature"><strong>Samwel Phillip Madauda</strong><span>Managing Director, PrimeMatrix Tanzania Co. Ltd</span></div></div></div></section>
    <section id="corporate-standing" className="about-section about-standing"><div className="about-container"><div className="about-section-heading"><div><span className="about-eyebrow">04 / CORPORATE STANDING</span><h2>Grounded in <em>accountability.</em></h2></div><p>PrimeMatrix Tanzania Company Limited is a duly incorporated, tax-registered and licensed Tanzanian company. Explore our corporate details below.</p></div><div className="about-standing-summary"><div><span>LEGAL NAME</span><strong>PrimeMatrix Tanzania<br />Company Limited</strong></div><div><span>BRELA REGISTRATION</span><strong>193286410</strong></div><div><span>TRA TIN</span><strong>193-286-410</strong></div><div><span>INCORPORATED</span><strong>27 January 2026</strong></div></div><div className="about-accordions"><details><summary><span><small>01</small> Registration details</span><b aria-hidden="true">+</b></summary><dl className="about-registration">{registrations.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></details><details><summary><span><small>02</small> Business licences</span><b aria-hidden="true">+</b></summary><p className="about-detail-intro">Issued under the Business Licensing Act, No. 25 of 1972. Please contact us to confirm current status.</p><div className="about-licences">{licences.map(item => <article key={item.number}><h4>{item.name}</h4><dl><div><dt>Issuing office</dt><dd>{item.issuer}</dd></div><div><dt>Licence no.</dt><dd>{item.number}</dd></div><div><dt>Issued</dt><dd>{item.issued}</dd></div><div><dt>Expires</dt><dd>{item.expires}</dd></div></dl><p>{item.scope}</p></article>)}</div></details><details><summary><span><small>03</small> Professional certifications & standards</span><b aria-hidden="true">+</b></summary><p className="about-detail-intro">Our engineers and consultants hold internationally recognized certifications aligned with ITIL, PMI, COBIT, NIST, and ISO standards.</p><div className="about-credentials">{credentials.map(([domain, certs]) => <div key={domain}><strong>{domain}</strong><p>{certs}</p></div>)}</div></details></div></div></section>
    <section id="about-form" className="about-section about-contact"><div className="about-container about-contact-grid"><div className="about-contact-intro"><span className="about-eyebrow">05 / LET’S TALK</span><h2>Let’s build what <em>comes next.</em></h2><p>Whether preparing for a PDPA audit, upgrading banking infrastructure, or deploying mine safety technology, start with a conversation with our corporate desk.</p><div className="about-contact-links"><a href="mailto:info@primematrix.co.tz"><FiMail aria-hidden="true" /> info@primematrix.co.tz</a><a href="tel:+255783700007"><FiPhone aria-hidden="true" /> +255 783 700 007</a><span><FiMapPin aria-hidden="true" /> Dar es Salaam, Tanzania</span></div><Link href="/mining" className="about-text-link">Explore mining solutions <FiArrowUpRight aria-hidden="true" /></Link></div><div className="about-form-card"><div className="about-form-heading"><div><span>DIRECT INQUIRY</span><h3>Request a consultation</h3></div><FiCheckCircle aria-hidden="true" /></div><p>Tell us about your requirements and our team will get in touch.</p>{status.type && <div role={status.type === "error" ? "alert" : "status"} className={`about-form-status ${status.type}`}>{status.message}</div>}<form onSubmit={handleSubmit}><div className="about-form-fields"><div><label htmlFor="about-name">Full name *</label><input id="about-name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} placeholder="Your name" /></div><div><label htmlFor="about-email">Official email *</label><input id="about-email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} placeholder="you@organization.com" /></div><div><label htmlFor="about-organization">Organization</label><input id="about-organization" name="organization" autoComplete="organization" value={formData.organization} onChange={handleChange} placeholder="Organization name" /></div><div><label htmlFor="about-phone">Phone number</label><input id="about-phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+255" /></div><div className="about-form-wide"><label htmlFor="about-message">Consultation details *</label><textarea id="about-message" name="message" required rows={4} value={formData.message} onChange={handleChange} placeholder="Tell us about your requirements" /></div></div><button type="submit" disabled={loading}>{loading ? "Sending..." : "Send inquiry"}<FiArrowRight aria-hidden="true" /></button></form></div></div></section>
  </main>;
}
