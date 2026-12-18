import { about } from "@/content/about";

export function About() {
  return (
    <section id="about" className="section anchor" data-reveal="">
      <div className="container">
        <h2 className="section-title rise rise-sm" style={{ ["--i" as string]: 0 }}>
          About
        </h2>
        <div className="about-grid">
          <p className="about-copy rise rise-slow" style={{ ["--i" as string]: 1 }}>
            {about.statement}
          </p>
          <ul
            className="lang-list"
            style={{ ["--enter-delay" as string]: "200ms", ["--stagger" as string]: "80ms" }}
          >
            {about.languages.map((language, index) => (
              <li key={language.name} className="lang-row rise rise-sm" style={{ ["--i" as string]: index }}>
                <span>{language.name}</span>
                <span>{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
