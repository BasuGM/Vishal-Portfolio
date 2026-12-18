"use client";

import { useEffect, useState } from "react";
import { projectFilters, projects } from "@/content/projects";
import { Plate } from "@/components/plates";

export function ProjectArchive() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id || !projects.some((project) => project.slug === id)) return;
    const frame = window.requestAnimationFrame(() => {
      setOpen(id);
      setFilter("All");
      document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <div className="container page-intro">
      <h1 className="page-title">Projects</h1>
      <p className="page-lede">Five engineering projects from university. All of them are shown unless a theme is selected.</p>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        {projectFilters.map((item) => (
          <button
            key={item}
            className="filter"
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="archive-grid">
        {visible.map((project) => {
          const expanded = open === project.slug;
          return (
            <article key={project.slug} id={project.slug} className="archive-item anchor">
              <h2 className="sr-only">{project.title}</h2>
              <button
                className="archive-toggle"
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : project.slug)}
              >
                <span className="archive-title">{project.title}</span>
                <span className="archive-year">{project.dates}</span>
              </button>
              {expanded ? (
                <div className="archive-body">
                  <Plate slug={project.slug} />
                  <p>{project.problem}</p>
                  <p className="muted">{project.principle}</p>
                  {project.tools ? (
                    <p className="tool-row">
                      {project.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
