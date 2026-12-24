import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/data/site";

export default function SelectedWork({ limit = 4 }) {
  return (
    <section className="work-section section-pad">
      <div className="section-heading">
        <div>
          <div className="eyebrow">SELECTED WORK</div>
          <h2>Built for real<br />business operations.</h2>
        </div>
        <p>
          Product thinking from the first conversation to the final deploy.
          Clear UI, focused systems, and engineering that respects the business.
        </p>
      </div>

      <div className="project-list">
        {projects.slice(0, limit).map((project, index) => (
          <FadeIn key={project.slug} delay={index * 0.04}>
            <article className="project-card">
              <div className="project-copy">
                <div className="project-index">0{index + 1}</div>
                <div>
                  <div className="eyebrow">{project.eyebrow}</div>
                  <h3>{project.name}</h3>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.metrics.map((metric) => (
                      <span key={metric}>{metric}</span>
                    ))}
                  </div>
                </div>
                <Link href="/contact" className="round-link" aria-label={`Discuss ${project.name}`}>
                  <ArrowUpRight size={22} />
                </Link>
              </div>
              <ProjectVisual type={project.visual} />
            </article>
          </FadeIn>
        ))}
      </div>

      <div className="center-action">
        <Link href="/work" className="button button-dark">
          Explore all work <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
