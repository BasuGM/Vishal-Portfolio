import { certifications } from "@/content/certifications";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section anchor"
      data-reveal=""
      style={{ ["--stagger" as string]: "60ms" }}
    >
      <div className="container">
        <h2 className="section-title rise rise-sm" style={{ ["--i" as string]: 0 }}>
          Learning
        </h2>
        <div className="rule-list cert-list">
          {certifications.map((item, index) => (
            <div
              key={`${item.group}-${item.name}`}
              className="cert-row rise rise-sm"
              style={{ ["--i" as string]: index + 1 }}
            >
              <span>{item.name}</span>
              <span className="cert-group">{item.group}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
