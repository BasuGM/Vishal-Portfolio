"use client";

import { animate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight * 0.9 && rect.bottom > 64;
    if (onScreen) return;

    node.style.opacity = "0";
    node.style.transform = "translateY(12px)";

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        animate(
          node,
          { opacity: 1, transform: "translateY(0px)" },
          { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
        );
        observer.disconnect();
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      node.style.opacity = "";
      node.style.transform = "";
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
