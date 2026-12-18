"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { expertise } from "@/content/expertise";

export function Expertise() {
  const [active, setActive] = useState(expertise[0]?.id ?? "sap");
  const baseId = useId();
  const current = expertise.find((group) => group.id === active) ?? expertise[0];

  useEffect(() => {
    const tab = document.getElementById(`${baseId}-${active}`);
    const list = tab?.parentElement;
    if (!tab || !list) return;
    const tabBox = tab.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    if (tabBox.left < listBox.left - 1 || tabBox.right > listBox.right + 1) {
      tab.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  }, [active, baseId]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const ids = expertise.map((group) => group.id);
    const currentIndex = ids.indexOf(active);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    event.preventDefault();
    if (event.key === "Home") setActive(ids[0] ?? active);
    if (event.key === "End") setActive(ids[ids.length - 1] ?? active);
    if (event.key === "ArrowRight") setActive(ids[(currentIndex + 1) % ids.length] ?? active);
    if (event.key === "ArrowLeft") setActive(ids[(currentIndex - 1 + ids.length) % ids.length] ?? active);
  }

  if (!current) return null;

  return (
    <section id="expertise" className="section anchor" data-reveal="">
      <div className="container">
        <h2 className="section-title rise" style={{ ["--i" as string]: 0 }}>
          Expertise
        </h2>
        <div
          className="tablist rise"
          role="tablist"
          aria-label="Expertise"
          onKeyDown={onKeyDown}
          style={{ ["--i" as string]: 1 }}
        >
          {expertise.map((group) => {
            const selected = group.id === current.id;
            return (
              <button
                key={group.id}
                className="tab"
                id={`${baseId}-${group.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-${group.id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(group.id)}
              >
                {group.label}
              </button>
            );
          })}
        </div>
        <div
          className="tab-panel rise rise-sm"
          role="tabpanel"
          style={{ ["--i" as string]: 2 }}
          id={`${baseId}-${current.id}-panel`}
          aria-labelledby={`${baseId}-${current.id}`}
        >
          <p>{current.experience}</p>
          {current.listed ? <p>{current.listed}</p> : null}
          {current.training ? (
            <p>
              <span className="kicker training-label">Training</span>
              {current.training}
            </p>
          ) : null}
          {current.related.length > 0 ? (
            <div className="related">
              {current.related.map((link) => (
                <Link key={link.href} className="text-link" href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
