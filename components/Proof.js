import FadeIn from "@/components/FadeIn";

export default function Proof() {
  return (
    <section className="proof-section section-pad">
      <FadeIn>
        <div className="proof-card">
          <div className="proof-quote">
            “Good software is not the one with the most features. It is the one
            that makes the right work feel obvious.”
          </div>
          <div className="proof-meta">
            <div>
              <span className="eyebrow">TOKOFILE PRINCIPLE</span>
              <p>Useful first. Clear second. Memorable because both are true.</p>
            </div>
            <div className="proof-stats">
              <div><strong>01</strong><span>Product strategy</span></div>
              <div><strong>02</strong><span>Premium UI system</span></div>
              <div><strong>03</strong><span>Production engineering</span></div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
