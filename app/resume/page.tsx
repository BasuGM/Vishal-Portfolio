import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { about } from "@/content/about";
import { certifications } from "@/content/certifications";
import { expertise } from "@/content/expertise";
import { journey } from "@/content/journey";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé for Vishal Mudhole, SAP functional consultant.",
};

export default function ResumePage() {
  const experience = journey.filter((entry) => entry.kind === "experience");
  const education = journey.filter((entry) => entry.kind === "education");

  return (
    <main>
      <article className="container resume">
        <h1 className="page-title">{site.name}</h1>
        <p className="resume-role">
          {site.role} · {site.location}
        </p>
        <PrintButton />
        <section className="resume-section">
          <h2 className="section-title">Summary</h2>
          <p>{about.statement}</p>
        </section>
        <section className="resume-section">
          <h2 className="section-title">Experience</h2>
          {experience.map((entry) => (
            <div key={entry.id} className="resume-block">
              <p className="period">{entry.period}</p>
              <h3>{entry.title}</h3>
              <p>{entry.role}</p>
              <p>{entry.focus}</p>
            </div>
          ))}
        </section>
        <section className="resume-section">
          <h2 className="section-title">Skills</h2>
          {expertise.map((group) => (
            <div key={group.id} className="resume-block">
              <h3>{group.label}</h3>
              <p>{group.experience}</p>
              {group.listed ? <p>{group.listed}</p> : null}
              {group.training ? <p>Training: {group.training}</p> : null}
            </div>
          ))}
        </section>
        <section className="resume-section">
          <h2 className="section-title">Education</h2>
          {education.map((entry) => (
            <div key={entry.id} className="resume-block">
              <p className="period">{entry.period}</p>
              <h3>{entry.title}</h3>
              <p>{entry.role}</p>
              <p>{entry.focus}</p>
            </div>
          ))}
        </section>
        <section className="resume-section">
          <h2 className="section-title">Training</h2>
          {certifications.map((item) => (
            <div key={`${item.group}-${item.name}`} className="resume-block">
              <h3>{item.name}</h3>
              <p>{item.group}</p>
            </div>
          ))}
        </section>
      </article>
    </main>
  );
}
