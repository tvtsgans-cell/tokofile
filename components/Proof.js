import FadeIn from "@/components/FadeIn";

export default function Proof() {
  return (
    <section className="proof-section section-pad">
      <FadeIn>
        <div className="proof-card">
          <div className="proof-quote">
            “Software yang baik membuat pengguna tahu apa yang harus dilakukan selanjutnya.”
          </div>
          <div className="proof-meta">
            <div>
              <span className="eyebrow">PRINSIP TOKOFILE</span>
              <p>Setiap fitur punya tujuan dan setiap langkah mudah dipahami.</p>
            </div>
            <div className="proof-stats">
              <div><strong>01</strong><span>Strategi produk</span></div>
              <div><strong>02</strong><span>Sistem desain UI</span></div>
              <div><strong>03</strong><span>Pengembangan software</span></div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
