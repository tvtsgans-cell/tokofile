import PageIntro from "@/components/PageIntro";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: "About",
  description: "About TOKOFILE digital products and software studio."
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="ABOUT TOKOFILE"
        title="Small enough to care. Technical enough to ship."
        description="TOKOFILE is a digital product and software studio focused on turning business problems into clear, useful, production-ready products."
      />

      <section className="about-grid section-pad">
        <FadeIn>
          <div className="about-statement">
            <span className="eyebrow">OUR POINT OF VIEW</span>
            <h2>Design should make the product easier to trust. Engineering should make it easier to grow.</h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="about-copy">
            <p>
              We work at the intersection of product strategy, UI systems, backend engineering,
              database design, deployment, and automation. The goal is not to decorate a business
              idea. The goal is to make it usable.
            </p>
            <p>
              Our preferred engagements are projects where software directly improves speed,
              visibility, customer experience, or the quality of operational decisions.
            </p>
          </div>
        </FadeIn>
      </section>

      <section className="principles section-pad">
        {[
          ["01", "Clarity over complexity", "Every interaction should earn its place."],
          ["02", "Real workflows first", "We design around how the operation actually runs."],
          ["03", "Production mindset", "Performance, maintainability, and deployment matter from day one."],
          ["04", "Visible progress", "Work should be reviewable in real product increments."]
        ].map(([n, title, text]) => (
          <div className="principle" key={n}>
            <span>{n}</span><h3>{title}</h3><p>{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
