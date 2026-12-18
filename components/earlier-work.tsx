import Link from "next/link";
import { archiveIntro, projects } from "@/content/projects";
import { Plate } from "@/components/plates";

export function EarlierWork() {
  return (
    <section id="archive" className="section anchor" data-reveal="" style={{ ["--stagger" as string]: "80ms" }}>
      <div className="container">
        <div className="section-intro rise" style={{ ["--i" as string]: 0 }}>
          <h2 className="section-title">Earlier work</h2>
          <p className="lede">{archiveIntro}</p>
          <Link className="text-link" href="/projects">
            Full archive (5)
          </Link>
        </div>
        <div className="rule-list">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              className="archive-row rise rise-sm"
              href={`/projects#${project.slug}`}
              style={{ ["--i" as string]: index + 1 }}
            >
              <span className="archive-title">{project.title}</span>
              <span className="archive-desc">{project.summary}</span>
              <span className="archive-year">{project.yearLabel}</span>
              <Plate slug={project.slug} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
