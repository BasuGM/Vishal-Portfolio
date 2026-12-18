import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { getStudy, studies } from "@/content/work";
import { MediaFrame } from "@/components/media-frame";
import type { WorkStudy } from "@/lib/types";

export function CaseStudy({ study }: { study: WorkStudy }) {
  const next = getStudy(study.next) ?? studies[0];

  return (
    <article className="case">
      <div className="container">
        <Link className="text-link back-link" href="/#work">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          All work
        </Link>
        <p className="kicker case-kicker">{study.industry}</p>
        <h1 className="case-title">{study.title}</h1>
        <p className="case-role">
          {study.role} · {study.employer}
        </p>
        <MediaFrame
          className="case-media"
          src={study.image}
          alt={study.imageAlt}
          width={study.width}
          height={study.height}
          objectPosition={study.objectPosition}
          priority
        />
        <section className="case-section">
          <h2 className="section-title">Context</h2>
          <p>{study.context}</p>
        </section>
        <section className="case-section">
          <h2 className="section-title">Challenge</h2>
          <p>{study.challenge}</p>
        </section>
        <section className="case-section">
          <h2 className="section-title">Contribution</h2>
          <ul className="plain-list">
            {study.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="case-section">
          <h2 className="section-title">Through the process</h2>
          <ol className="flow">
            {study.diagram.map((step) => (
              <li key={step.label} className={step.accent ? "is-accent" : undefined}>
                <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                  <circle
                    cx="4"
                    cy="4"
                    r="2.5"
                    fill={step.accent ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
                {step.label}
              </li>
            ))}
          </ol>
        </section>
        <section className="case-section">
          <h2 className="section-title">Tools</h2>
          <p className="tool-row">
            {study.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </p>
        </section>
        <section className="case-section">
          <h2 className="section-title">Outcomes</h2>
          <ul className="plain-list">
            {study.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        {next ? (
          <nav className="next-work" aria-label="Next project">
            <Link href={`/work/${next.slug}`}>
              <span className="kicker">Next</span>
              <strong>{next.title}</strong>
              <ArrowRight className="work-arrow" size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
