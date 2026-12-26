import Hero from "@/components/Hero";
import SoftwareProducts from "@/components/SoftwareProducts";
import MasteryLinks from "@/components/MasteryLinks";
import FreeStarterBanner from "@/components/FreeStarterBanner";
import ProjectGallery from "@/components/ProjectGallery";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SoftwareProducts />
      <MasteryLinks />
      <FreeStarterBanner />
      <ProjectGallery />
    </main>
  );
}
