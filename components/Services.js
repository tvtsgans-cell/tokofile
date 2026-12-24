import FadeIn from "@/components/FadeIn";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section className="services-section section-pad">
      <div className="section-heading section-heading-dark">
        <div>
          <div className="eyebrow eyebrow-light">WHAT WE BUILD</div>
          <h2>One partner from<br />idea to production.</h2>
        </div>
        <p>
          TOKOFILE combines the strategy of a product studio with the execution
          speed of a focused software team.
        </p>
      </div>

      <div className="service-list">
        {services.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.05}>
            <div className="service-row">
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <div>
                <p>{service.text}</p>
                <div className="tag-row tag-row-dark">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
