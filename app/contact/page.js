import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Kontak",
  description: "Mulai proyek software bersama TOKOFILE."
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="MULAI PROYEK"
        title="Apa yang ingin Anda bangun?"
        description="Ceritakan kendala bisnis Anda, siapa yang akan menggunakan produknya, dan hasil yang ingin dicapai."
      />

      <section className="contact-layout section-pad">
        <div className="contact-aside">
          <div>
            <span className="eyebrow">KONTAK LANGSUNG</span>
            <a className="large-email" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </div>
          <div>
            <span className="eyebrow">LOKASI</span>
            <p>Jakarta / Yogyakarta<br />Indonesia</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
