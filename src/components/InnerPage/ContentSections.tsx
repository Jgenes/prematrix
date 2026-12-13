import type { ElementType } from "react";

type Entry = { title: string; tag?: string; icon?: ElementType; intro: string; sections: { label: string; text?: string; points?: string[] }[] };

export default function ContentSections({ items, label }: { items: Entry[]; label: string }) {
  return <div className="inner-content-list" aria-label={label}>{items.map((item, index) => <details className="inner-content-item" key={`${item.title}-${index}`}>
    <summary><span className="inner-content-number">{String(index + 1).padStart(2, "0")}</span><span className="inner-content-summary"><span className="inner-content-tag">{item.tag}</span><strong>{item.title}</strong><span className="inner-content-intro">{item.intro}</span></span>{item.icon && <span className="inner-content-icon"><item.icon aria-hidden="true" /></span>}<span className="inner-content-toggle" aria-hidden="true">+</span></summary>
    <div className="inner-content-body">{item.sections.map(section => <div key={section.label}><h4>{section.label}</h4>{section.text && <p>{section.text}</p>}{section.points && <ul>{section.points.map(point => <li key={point}>{point.includes("https://trainighubtz.co.tz") ? <a href="https://trainighubtz.co.tz" target="_blank" rel="noopener noreferrer">Launch TrainingHub ↗</a> : point}</li>)}</ul>}</div>)}</div>
  </details>)}</div>;
}
