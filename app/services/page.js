import PageIntro from "@/components/PageIntro";
import Services from "@/components/Services";
import Process from "@/components/Process";

export const metadata = {
  title: "Services",
  description: "Web, software, SaaS, mobile, automation, and AI development by TOKOFILE."
};

export default function ServicesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="SERVICES"
        title="A product team for ambitious business problems."
        description="From a focused company website to operational software and SaaS, TOKOFILE combines strategy, interface design, engineering, and delivery."
      />
      <Services />
      <Process />
    </main>
  );
}
