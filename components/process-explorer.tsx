"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { illustrativeOrder, stages } from "@/content/process";
import type { ProcessStage } from "@/lib/types";

export function ProcessExplorer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [animate, setAnimate] = useState(false);
  const stage = stages[index] ?? stages[0];
  const last = stages.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => {
        if (current >= last) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, last]);

  function go(next: number) {
    setAnimate(true);
    setIndex(next);
  }

  function togglePlay() {
    setAnimate(true);
    if (playing) {
      setPlaying(false);
      return;
    }
    if (index === last) setIndex(0);
    setPlaying(true);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      go(Math.min(index + 1, last));
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      go(Math.max(index - 1, 0));
    }
    if (event.key === "Home") {
      event.preventDefault();
      go(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      go(last);
    }
  }

  if (!stage) return null;

  return (
    <section id="process" className="section anchor" data-reveal="">
      <div className="container">
        <div className="process-head">
          <h2 className="section-title rise rise-sm" style={{ ["--i" as string]: 0 }}>
            Production flow
          </h2>
          <div className="process-controls rise rise-sm" style={{ ["--i" as string]: 1 }}>
            <button className="control" type="button" onClick={() => go(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <button className="control" type="button" onClick={() => go(index + 1)} disabled={index === last}>
              Next
            </button>
            <button className="control" type="button" onClick={togglePlay} aria-pressed={playing}>
              {playing ? "Pause" : "Play"}
            </button>
          </div>
        </div>
        <p className="lede rise rise-sm" style={{ ["--i" as string]: 2 }}>
          Six steps in one production run. Playback stays off until you start it.
        </p>
        <p className="process-note rise rise-sm" style={{ ["--i" as string]: 2 }}>
          {illustrativeOrder.disclaimer}
        </p>
        <div className="process-columns rise rise-sm" style={{ ["--i" as string]: 3 }}>
          <div className="process-panel">
            <div className="order-ticket">
              <p className="kicker">Illustrative order</p>
              <p className="order-id">{illustrativeOrder.line}</p>
              <p className="order-status">{stage.orderNote}</p>
            </div>
            <div className="desktop-copy" data-animate={animate ? "true" : "false"}>
              <StageCopy stage={stage} />
            </div>
          </div>
          <div className="process-rail" role="radiogroup" aria-label="Production steps" onKeyDown={onKeyDown}>
            {stages.map((item, itemIndex) => {
              const selected = itemIndex === index;
              return (
                <div key={item.id} className="step-block">
                  <button
                    className={selected ? "step is-selected" : "step"}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => go(itemIndex)}
                  >
                    <span className="step-num">{item.number}</span>
                    <span className="step-label">{item.label}</span>
                  </button>
                  <div className="step-body mobile-copy">
                    <StageCopy stage={item} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StageCopy({ stage }: { stage: ProcessStage }) {
  return (
    <>
      <p className="kicker detail-label">Purpose</p>
      <p>{stage.purpose}</p>
      <p className="kicker detail-label">In SAP</p>
      <p>{stage.sap}</p>
      <p className="kicker detail-label">Related work</p>
      {stage.related.length > 0 ? (
        <div className="related">
          {stage.related.map((link) => (
            <Link key={link.href} className="text-link" href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      ) : (
        <p>Shown as process context only.</p>
      )}
    </>
  );
}
