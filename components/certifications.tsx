import { certifications } from "@/content/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="section anchor">
      <div className="container">
        <h2 className="section-title">Learning</h2>
        <div className="rule-list cert-list">
          {certifications.map((item) => (
            <div key={`${item.group}-${item.name}`} className="cert-row">
              <span>{item.name}</span>
              <span className="cert-group">{item.group}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
