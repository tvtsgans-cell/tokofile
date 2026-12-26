"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { projects } from "@/data/site";

export default function ProjectGallery() {
  const [active, setActive] = useState(0);
  const selected = projects[active];

  return (
    <section className="project-gallery section-pad" aria-labelledby="gallery-heading">
      <div className="gallery-head">
        <h2 id="gallery-heading">Portofolio</h2>
        <Link className="text-link" href="/work">Semua proyek <ArrowUpRight size={16}/></Link>
      </div>
      <div className="gallery-body">
        <div className="gallery-photos">
          {projects.map((project, i) => (
            <img key={project.slug} src={`/${project.slug}.webp`} alt="" loading="lazy"
              width="1280" height="853" data-active={active === i}/>
          ))}
          <span>{selected.eyebrow}</span>
        </div>
        <div className="gallery-index">
          {projects.map((project,i) => (
            <div key={project.slug}>
              <h3>
                <button type="button" aria-expanded={active === i} aria-disabled={active === i}
                  aria-controls={project.slug + "-summary"} onClick={() => setActive(i)}>
                  <small>0{i+1}</small>{project.name}{active === i ? <Minus/> : <Plus/>}
                </button>
              </h3>
              <div id={project.slug + "-summary"} hidden={active !== i} className="gallery-summary">
                <p>{project.description}</p>
                <Link href={`/work#${project.slug}`} className="text-link">
                  Lihat tampilan aplikasi <ArrowUpRight size={16}/>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
