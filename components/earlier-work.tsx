import Link from "next/link";
import { archiveIntro, projects } from "@/content/projects";
import { Plate } from "@/components/plates";

export function EarlierWork() {
  return (
    <section id="archive" className="section anchor">
      <div className="container">
        <div className="section-intro">
          <h2 className="section-title">Earlier work</h2>
          <p className="lede">{archiveIntro}</p>
          <Link className="text-link" href="/projects">
            Full archive (5)
          </Link>
        </div>
        <div className="rule-list">
          {projects.map((project) => (
            <Link key={project.slug} className="archive-row" href={`/projects#${project.slug}`}>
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
