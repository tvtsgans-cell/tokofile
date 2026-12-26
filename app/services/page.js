import PageIntro from "@/components/PageIntro";
import Services from "@/components/Services";
import Process from "@/components/Process";

export const metadata = {
  title: "Layanan",
  description: "Pengembangan website, software, SaaS, aplikasi mobile, otomatisasi, dan AI oleh TOKOFILE."
};

export default function ServicesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="LAYANAN"
        title="Pengembangan software untuk bisnis"
        description="Kami mendampingi Anda dari tahap perencanaan hingga peluncuran website, aplikasi operasional, atau SaaS."
      />
      <Services />
      <Process />
    </main>
  );
}
