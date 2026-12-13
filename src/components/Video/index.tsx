const steps = [
  { step: "01", title: "Gap Analysis", desc: "Evaluation of current infrastructure and regulatory compliance requirements." },
  { step: "02", title: "Architecture", desc: "Engineering scalable systems with embedded data protection protocols." },
  { step: "03", title: "Security Testing", desc: "Vulnerability assessments to ensure platform integrity and performance." },
  { step: "04", title: "Deployment", desc: "Managed roll-out with continuous monitoring and technical support." },
];
export default function VideoReplacement() {
  return <section className="operations-section"><div className="container operations-layout"><div><span className="editorial-label"><i /> STANDARD OPERATING PROCEDURE</span><h2>Confidence at<br />every stage.</h2><p>Primematrix operates under a structured technical governance model, ensuring security-by-design from assessment to final deployment.</p></div><div className="operations-list">{steps.map(item => <article key={item.step}><span>{item.step}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></div></section>;
}
