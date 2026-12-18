"use client";

export function PrintButton() {
  return (
    <button className="control no-print" type="button" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
