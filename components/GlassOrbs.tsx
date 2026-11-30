type Variant = "hero" | "contact";

type Circle = { cx: number; cy: number; r: number };
type Geometry = {
  viewBox: string;
  fit: "meet" | "slice";
  a: Circle;
  b: Circle;
  irisA: string;
  irisB: string;
  lens: Circle;
  lensPeak: number;
  fillEdge: number;
  rimPeak: number;
};

const geometry: Record<Variant, Geometry> = {
  hero: {
    viewBox: "0 0 1000 620",
    fit: "meet",
    a: { cx: 340, cy: 215, r: 480 },
    b: { cx: 880, cy: 715, r: 440 },
    irisA: "M813 298 A480 480 0 0 1 504 666",
    irisB: "M467 565 A440 440 0 0 1 730 302",
    lens: { cx: 530, cy: 600, r: 220 },
    lensPeak: 0.5,
    fillEdge: 0.16,
    rimPeak: 0.62,
  },
  contact: {
    viewBox: "0 0 1200 780",
    fit: "slice",
    a: { cx: 600, cy: 250, r: 430 },
    b: { cx: 600, cy: 930, r: 390 },
    irisA: "M260 518 A430 430 0 0 0 940 518",
    irisB: "M300 685 A390 390 0 0 1 900 685",
    lens: { cx: 600, cy: 930, r: 390 },
    lensPeak: 0.55,
    fillEdge: 0.36,
    rimPeak: 0.9,
  },
};

function Stop({ at, color, alpha }: { at: number; color: string; alpha: number }) {
  return <stop offset={at} style={{ stopColor: `var(--${color})`, stopOpacity: alpha }} />;
}

function Drift({ on, children }: { on: boolean; children: React.ReactNode }) {
  return on ? <g data-m-loop="">{children}</g> : <>{children}</>;
}

export function GlassOrbs({ variant }: { variant: Variant }) {
  const g = geometry[variant];
  const id = (name: string) => `${variant}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const hero = variant === "hero";
  return (
    <svg className={`orbs orbs--${variant}`} viewBox={g.viewBox} preserveAspectRatio={`xMidYMid ${g.fit}`} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id("fill-a")} cx="50%" cy="42%" r="58%">
          <Stop at={0} color="p-inv-ink" alpha={0} />
          <Stop at={0.72} color="on-teal" alpha={0.04} />
          <Stop at={0.93} color="mist" alpha={g.fillEdge / 2} />
          <Stop at={1} color="p-inv-ink" alpha={g.fillEdge} />
        </radialGradient>
        <radialGradient id={id("fill-b")} cx="50%" cy="60%" r="58%">
          <Stop at={0} color="p-inv-ink" alpha={0.04} />
          <Stop at={0.75} color="mist" alpha={g.fillEdge / 3} />
          <Stop at={1} color="p-inv-ink" alpha={g.fillEdge * 1.3} />
        </radialGradient>
        <linearGradient id={id("rim-a")} x1="1" y1="0" x2="0" y2="1">
          <Stop at={0} color="p-inv-ink" alpha={0.08} />
          <Stop at={0.55} color="p-inv-ink" alpha={g.rimPeak * 0.5} />
          <Stop at={1} color="p-inv-ink" alpha={g.rimPeak} />
        </linearGradient>
        <linearGradient id={id("rim-b")} x1="0" y1="0" x2="1" y2="1">
          <Stop at={0} color="p-inv-ink" alpha={g.rimPeak} />
          <Stop at={0.4} color="p-inv-ink" alpha={g.rimPeak * 0.4} />
          <Stop at={1} color="p-inv-ink" alpha={0.08} />
        </linearGradient>
        <linearGradient id={id("iris")} x1="0" y1="0" x2="1" y2="0">
          <Stop at={0} color="rim-cyan" alpha={0} />
          <Stop at={0.35} color="rim-cyan" alpha={0.7} />
          <Stop at={0.55} color="rim-gold" alpha={0.8} />
          <Stop at={0.75} color="rim-rose" alpha={0.55} />
          <Stop at={1} color="rim-rose" alpha={0} />
        </linearGradient>
        <radialGradient id={id("lens")} cx="50%" cy="50%" r="50%">
          <Stop at={0} color="rim-gold" alpha={g.lensPeak} />
          <Stop at={0.4} color="foil" alpha={g.lensPeak * 0.4} />
          <Stop at={1} color="foil" alpha={0} />
        </radialGradient>
        <radialGradient id={id("glint")} cx="50%" cy="50%" r="50%">
          <Stop at={0} color="pale" alpha={0.1} />
          <Stop at={1} color="pale" alpha={0} />
        </radialGradient>
        <clipPath id={id("clip-a")}><circle cx={g.a.cx} cy={g.a.cy} r={g.a.r} /></clipPath>
        <filter id={id("soft")}><feGaussianBlur stdDeviation="1.2" /></filter>
        <filter id={id("glow")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <g className="orb orb--a">
        <Drift on={hero}>
          <g className="orb__drift">
            <circle cx={g.a.cx} cy={g.a.cy} r={g.a.r} fill={url("fill-a")} />
            <circle cx={g.a.cx} cy={g.a.cy} r={g.a.r} fill="none" stroke={url("rim-a")} strokeWidth="2" />
            <path d={g.irisA} fill="none" stroke={url("iris")} strokeWidth="3" filter={url("soft")} />
          </g>
        </Drift>
      </g>
      <g className="orb orb--b">
        <g className="orbs__lens" clipPath={url("clip-a")}>
          <circle cx={g.lens.cx} cy={g.lens.cy} r={g.lens.r} fill={url("lens")} filter={url("glow")} />
        </g>
        {hero && (
          <g clipPath={url("clip-a")}>
            <circle className="orbs__glint" r="120" fill={url("glint")} />
          </g>
        )}
        <Drift on={hero}>
          <g className="orb__drift">
            <circle cx={g.b.cx} cy={g.b.cy} r={g.b.r} fill={url("fill-b")} />
            <circle cx={g.b.cx} cy={g.b.cy} r={g.b.r} fill="none" stroke={url("rim-b")} strokeWidth="2" />
            <path d={g.irisB} fill="none" stroke={url("iris")} strokeWidth="3" filter={url("soft")} />
          </g>
        </Drift>
      </g>
    </svg>
  );
}
