import { about } from "@/content/about";

export function About() {
  return (
    <section id="about" className="section anchor">
      <div className="container">
        <h2 className="section-title">About</h2>
        <div className="about-grid">
          <p className="about-copy">{about.statement}</p>
          <ul className="lang-list">
            {about.languages.map((language) => (
              <li key={language.name} className="lang-row">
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
