import PageIntro from "@/components/PageIntro";
import SelectedWork from "@/components/SelectedWork";

export const metadata = {
  title: "Portofolio",
  description: "Portofolio software dan produk digital TOKOFILE."
};

export default function WorkPage() {
  return (
    <main>
      <PageIntro
        eyebrow="PORTOFOLIO"
        title="Proyek pilihan kami"
        description="Lihat bagaimana kami membantu toko mengelola stok, sekolah mengadakan ujian, dan bengkel mengatur jadwal servis."
      />
      <SelectedWork limit={4} />
    </main>
  );
}
