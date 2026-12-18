"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { journey } from "@/content/journey";

export function Journey() {
  const [open, setOpen] = useState("capgemini");
  const [active, setActive] = useState("capgemini");

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-journey]"));
    if (nodes.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const mark = window.innerHeight * 0.42;
      let current = nodes[0]?.dataset.journey ?? "capgemini";
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= mark && node.dataset.journey) {
          current = node.dataset.journey;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="journey" className="section anchor">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="rule-list" style={{ marginTop: 28 }}>
          {journey.map((entry) => {
            const expanded = open === entry.id;
            return (
              <article
                key={entry.id}
                className="journey-row"
                data-journey={entry.id}
                data-active={active === entry.id ? "true" : "false"}
                data-open={expanded ? "true" : "false"}
              >
                <button
                  className="journey-toggle"
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? "" : entry.id)}
                >
                  <span className="journey-date">{entry.period}</span>
                  <span className="journey-copy">
                    <span className="journey-title">{entry.title}</span>
                    <span className="journey-role">{entry.role}</span>
                  </span>
                  <ChevronDown
                    className="chevron"
                    data-open={expanded ? "true" : "false"}
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                {expanded ? <p className="journey-focus">{entry.focus}</p> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
