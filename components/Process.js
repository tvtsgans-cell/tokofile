import FadeIn from "@/components/FadeIn";
import { process } from "@/data/site";

export default function Process() {
  return (
    <section className="process-section section-pad">
      <div className="process-intro">
        <div>
          <div className="eyebrow">CARA KAMI BEKERJA</div>
          <h2>Tahapan <em>proyek</em></h2>
        </div>
        <p>
          Di setiap tahap, kami meninjau keputusan desain dan teknis bersama Anda agar hasilnya sesuai dengan tujuan bisnis.
        </p>
      </div>

      <div className="process-grid">
        {process.map((item, index) => (
          <FadeIn key={item.step} delay={index * 0.05}>
            <div className="process-card">
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
