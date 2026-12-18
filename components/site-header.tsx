"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";

const sectionIds = site.nav.map((item) => item.id);

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!onHome) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      // Scroll padding and scroll margin park a section about 160px down.
      const line = window.scrollY + 176;
      let current = "";
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= line) current = id;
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
  }, [onHome]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function closeMenu() {
    setOpen(false);
    menuButtonRef.current?.focus();
  }

  function hrefFor(id: string) {
    return onHome ? `#${id}` : `/#${id}`;
  }

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
      <div className="container header-inner">
        <Link className="brand" href="/">
          {site.name}
        </Link>
        <nav className="desktop-nav" aria-label="Sections">
          {site.nav.map((item) => (
            <a
              key={item.id}
              className="nav-link"
              href={hrefFor(item.id)}
              data-active={active === item.id ? "true" : "false"}
            >
              <span className="nav-num">{item.number}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="text-link" href="/resume">
            Résumé
          </Link>
          <a className="button" href={onHome ? "#contact" : "/#contact"}>
            Get in touch
            <Arrow />
          </a>
        </div>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls={titleId}
          onClick={() => setOpen(true)}
        >
          <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="nav-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
      >
        <div className="container">
          <div className="nav-dialog-bar">
            <p id={titleId} className="brand">
              {site.name}
            </p>
            <button className="menu-button" type="button" onClick={closeMenu}>
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="nav-dialog-list" aria-label="Sections">
            {site.nav.map((item) => (
              <a
                key={item.id}
                className="menu-link"
                href={hrefFor(item.id)}
                data-active={active === item.id ? "true" : "false"}
                onClick={closeMenu}
              >
                <span className="nav-num">{item.number}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="menu-actions">
            <Link className="text-link" href="/resume" onClick={closeMenu}>
              Résumé
            </Link>
            <a className="button" href={onHome ? "#contact" : "/#contact"} onClick={closeMenu}>
              Get in touch
              <Arrow />
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
