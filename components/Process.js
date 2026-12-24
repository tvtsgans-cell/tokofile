import FadeIn from "@/components/FadeIn";
import { process } from "@/data/site";

export default function Process() {
  return (
    <section className="process-section section-pad">
      <div className="process-intro">
        <div>
          <div className="eyebrow">HOW WE WORK</div>
          <h2>Less ceremony.<br />More momentum.</h2>
        </div>
        <p>
          A straightforward product process that keeps business goals,
          design quality, and engineering decisions aligned.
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
