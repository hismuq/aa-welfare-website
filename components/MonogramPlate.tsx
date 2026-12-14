const grid = Array.from({ length: 11 }, (_, i) => (i + 1) * 10);
const marks = [
  { y: 30, label: "30" },
  { y: 78, label: "78" },
  { y: 104, label: "104" },
];

function Layer({ z, className, children }: { z: number; className: string; children: React.ReactNode }) {
  return (
    <svg className={`plate__layer ${className}`} style={{ "--z": z } as React.CSSProperties} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function MonogramPlate() {
  return (
    <figure className="plate">
      <div className="plate__stage">
        <Layer z={0} className="plate__grid">
          {grid.map((v) => (
            <g key={v}>
              <line x1={v} y1="0" x2={v} y2="120" />
              <line x1="0" y1={v} x2="120" y2={v} />
            </g>
          ))}
        </Layer>
        <Layer z={1} className="plate__guides">
          <line x1="4.6" y1="134" x2="55.4" y2="0" />
          <line x1="83.4" y1="134" x2="32.6" y2="0" />
          <line x1="36.6" y1="134" x2="87.4" y2="0" />
          <line x1="115.4" y1="134" x2="64.6" y2="0" />
          <circle cx="60" cy="15" r="13" />
          {marks.map((m) => (
            <g key={m.y}>
              <line x1="0" y1={m.y} x2="120" y2={m.y} />
              <text x="2" y={m.y - 1.6}>{m.label}</text>
            </g>
          ))}
        </Layer>
        <Layer z={2} className="plate__a plate__a--1">
          <path d="M16 104 L44 30 L72 104" />
        </Layer>
        <Layer z={2.6} className="plate__a plate__a--2">
          <path d="M48 104 L76 30 L104 104" />
        </Layer>
        <Layer z={3.2} className="plate__dot">
          <circle cx="60" cy="15" r="7" />
        </Layer>
        <Layer z={4} className="plate__bar">
          <path d="M27 78 H93" />
        </Layer>
      </div>
      <figcaption className="plate__caption">
        <span>Fig. 1</span>
        <span>Two letters, one shared bar.</span>
      </figcaption>
    </figure>
  );
}
