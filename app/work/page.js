import PageIntro from "@/components/PageIntro";
import SelectedWork from "@/components/SelectedWork";

export const metadata = {
  title: "Work",
  description: "Selected TOKOFILE software and digital product work."
};

export default function WorkPage() {
  return (
    <main>
      <PageIntro
        eyebrow="SELECTED WORK"
        title="Products designed to make operations clearer."
        description="A mix of retail, education, booking, and automation products — designed around real workflows rather than decorative screens."
      />
      <SelectedWork limit={4} />
    </main>
  );
}
