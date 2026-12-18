type PlateProps = { slug: string };

export function Plate({ slug }: PlateProps) {
  return (
    <svg className="plate" viewBox="0 0 160 100" fill="none" aria-hidden="true">
      {slug === "product-tracking" && <Tracking />}
      {slug === "braille-embosser" && <Braille />}
      {slug === "water-filter" && <Filter />}
      {slug === "planar-vtol" && <Vtol />}
      {slug === "bottle-sorting" && <Sorter />}
    </svg>
  );
}

function Tracking() {
  return (
    <>
      <path d="M18 50 H142" stroke="currentColor" strokeWidth="1" />
      <rect x="22" y="38" width="22" height="24" stroke="currentColor" strokeWidth="1" />
      <rect x="69" y="38" width="22" height="24" stroke="currentColor" strokeWidth="1" />
      <rect x="116" y="38" width="22" height="24" stroke="currentColor" strokeWidth="1" />
      <circle className="accent" cx="80" cy="50" r="3.5" fill="currentColor" />
    </>
  );
}

function Braille() {
  return (
    <>
      {[0, 1].map((col) =>
        [0, 1, 2].map((row) => (
          <circle
            key={`${col}-${row}`}
            cx={58 + col * 16}
            cy={28 + row * 18}
            r="3.2"
            stroke="currentColor"
            strokeWidth="1"
            fill={col === 0 && row !== 2 ? "currentColor" : "none"}
            className={col === 0 && row === 0 ? "accent" : undefined}
          />
        )),
      )}
      <path d="M96 34 H132 M96 50 H124 M96 66 H132" stroke="currentColor" strokeWidth="1" />
    </>
  );
}

function Filter() {
  return (
    <>
      <path d="M58 16 H102 L94 84 H66 Z" stroke="currentColor" strokeWidth="1" />
      <path className="accent" d="M64 46 H96" stroke="currentColor" strokeWidth="1" />
      <path d="M68 54 H92 M70 62 H90" stroke="currentColor" strokeWidth="1" />
    </>
  );
}

function Vtol() {
  return (
    <>
      <path d="M28 58 H132" stroke="currentColor" strokeWidth="1" />
      <circle cx="40" cy="58" r="10" stroke="currentColor" strokeWidth="1" />
      <circle cx="120" cy="58" r="10" stroke="currentColor" strokeWidth="1" />
      <path className="accent" d="M40 40 V22 M35 28 L40 22 L45 28" stroke="currentColor" strokeWidth="1" />
      <path className="accent" d="M120 40 V22 M115 28 L120 22 L125 28" stroke="currentColor" strokeWidth="1" />
    </>
  );
}

function Sorter() {
  return (
    <>
      <path d="M46 22 H58 L62 40 H42 Z M70 22 H82 L86 40 H66 Z M94 22 H106 L110 40 H90 Z" stroke="currentColor" strokeWidth="1" />
      <rect className="accent" x="72" y="22" width="8" height="4" fill="currentColor" />
      <path d="M80 48 V62 L48 84 M80 62 L112 84" stroke="currentColor" strokeWidth="1" />
    </>
  );
}
