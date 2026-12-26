import FadeIn from "@/components/FadeIn";

export default function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro section-pad">
      <FadeIn>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </FadeIn>
    </section>
  );
}
