import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  const words = site.hero.split(" ");

  return (
    <header className="hero">
      <div className="container">
        <p className="kicker hero-label">{site.heroLabel}</p>
        <h1 className="hero-title">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="hero-word"
              style={{ ["--d" as string]: index }}
            >
              {index === 0 ? word : ` ${word}`}
            </span>
          ))}
        </h1>
        <div className="hero-follow">
          <hr className="hero-rule" />
          <div className="hero-row">
            <p className="hero-meta">{site.meta}</p>
            <div className="hero-actions">
              <a className="text-link" href="#work">
                Selected work
              </a>
              <Link className="text-link" href="/resume">
                Résumé
              </Link>
              <a className="button" href="#contact">
                Get in touch
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
