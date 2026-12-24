import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Start a software project with TOKOFILE."
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="START A PROJECT"
        title="Tell us what needs to work better."
        description="Share the business problem, the users, and what success should look like. We can turn that into a clear product direction."
      />

      <section className="contact-layout section-pad">
        <div className="contact-aside">
          <div>
            <span className="eyebrow">DIRECT CONTACT</span>
            <a className="large-email" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </div>
          <div>
            <span className="eyebrow">LOCATION</span>
            <p>Jakarta / Yogyakarta<br />Indonesia</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
