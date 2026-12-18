"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      for (const node of nodes) node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          const rootHeight = entry.rootBounds?.height ?? window.innerHeight;
          const tallerThanView = entry.boundingClientRect.height > rootHeight;
          if (entry.intersectionRatio < 0.2 && !tallerThanView) continue;
          target.classList.add("is-visible");
          observer.unobserve(target);
        }
      },
      { threshold: [0, 0.2], rootMargin: "0px 0px -10% 0px" },
    );

    for (const node of nodes) {
      if (!node.classList.contains("is-visible")) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
