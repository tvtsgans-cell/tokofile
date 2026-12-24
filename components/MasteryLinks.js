import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { masteryLinks } from "@/data/masteryLinks";

export default function MasteryLinks() {
  return (
    <section id="mastery" className="mastery-section section-pad">
      <div className="mastery-heading">
        <div>
          <div className="eyebrow">TOKOFILE MASTERY</div>
          <h2>Build the product.<br />Master the sale.</h2>
        </div>
        <p>
          Three focused links for people who want to go beyond downloading files:
          learn how to create value, generate cashflow, and sell digital products better.
        </p>
      </div>

      <div className="mastery-grid">
        {masteryLinks.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.05}>
            <a href={item.url} target="_blank" rel="noreferrer" className="mastery-card">
              <div className="mastery-card-top">
                <span>{item.number}</span>
                <ArrowUpRight size={23} />
              </div>
              <div>
                <div className="eyebrow">{item.kicker}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <div className="mastery-link-label">Open mastery link →</div>
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
