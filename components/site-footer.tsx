"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer anchor" data-reveal="">
      <div className="container rise rise-sm">
        <h2 className="footer-title">Let’s connect.</h2>
        <div className="footer-links">
          <a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <Link className="text-link" href="/resume">
            Résumé
          </Link>
        </div>
        <div className="footer-meta">
          <LocalTime />
          <span>© 2026 Vishal Mudhole</span>
          <a href="#content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

function LocalTime() {
  const [label, setLabel] = useState("Bengaluru");

  useEffect(() => {
    const format = () => {
      const time = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());
      setLabel(`Bengaluru · ${time}`);
    };
    format();
    const timer = window.setInterval(format, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>{label}</span>;
}
