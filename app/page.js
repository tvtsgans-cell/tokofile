import Hero from "@/components/Hero";
import SoftwareProducts from "@/components/SoftwareProducts";
import MasteryLinks from "@/components/MasteryLinks";
import FreeStarterBanner from "@/components/FreeStarterBanner";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Proof from "@/components/Proof";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SoftwareProducts />
      <MasteryLinks />
      <FreeStarterBanner />
      <SelectedWork limit={3} />
      <Services />
      <Process />
      <Proof />
    </main>
  );
}
