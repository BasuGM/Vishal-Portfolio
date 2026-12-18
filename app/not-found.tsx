import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="container missing">
      <p className="kicker">404</p>
      <h1 className="page-title">This page is not on the site.</h1>
      <p className="page-lede">The address does not match a project, the archive, or the résumé.</p>
      <Link className="text-link" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
