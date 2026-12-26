import PageIntro from "@/components/PageIntro";
import FadeIn from "@/components/FadeIn";

export const metadata = {
  title: "Tentang kami",
  description: "Kenali TOKOFILE, studio software dan produk digital Indonesia."
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="TENTANG TOKOFILE"
        title="Tim di balik TOKOFILE"
        description="Kami merancang dan mengembangkan software untuk membantu tim mengelola pekerjaan sehari-hari."
      />

      <section className="about-grid section-pad">
        <FadeIn>
          <div className="about-statement">
            <span className="eyebrow">PRINSIP KAMI</span>
            <h2>Produk harus mudah dipakai hari ini dan mudah dikembangkan esok hari.</h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="about-copy">
            <p>
              Kami memulai setiap proyek dengan mempelajari cara tim Anda bekerja. Dari situ, kami menyusun strategi produk, mendesain UI, serta membangun backend, database, dan otomatisasi.
            </p>
            <p>
              Kami berfokus pada hasil yang bisa Anda ukur, seperti waktu pemrosesan pesanan, kecepatan layanan pelanggan, dan ketepatan laporan.
            </p>
          </div>
        </FadeIn>
      </section>

      <section className="principles section-pad">
        {[
          ["01", "Desain sederhana", "Setiap langkah punya tujuan yang jelas."],
          ["02", "Alur kerja nyata", "Desain mengikuti cara tim Anda bekerja."],
          ["03", "Siap digunakan", "Sejak awal, kami merencanakan performa, pemeliharaan, dan deployment."],
          ["04", "Progres terukur", "Anda bisa mencoba hasilnya di setiap tahap."]
        ].map(([n, title, text]) => (
          <div className="principle" key={n}>
            <span>{n}</span><h3>{title}</h3><p>{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
