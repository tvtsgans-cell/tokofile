import FadeIn from "@/components/FadeIn";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section className="services-section section-pad">
      <div className="section-heading section-heading-dark">
        <div>
          <div className="eyebrow eyebrow-light">LAYANAN KAMI</div>
          <h2>Layanan <em>studio</em></h2>
        </div>
        <p>
          Satu tim menangani strategi produk, desain UI, pengembangan, dan deployment.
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
