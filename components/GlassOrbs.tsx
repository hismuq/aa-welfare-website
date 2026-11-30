type Variant = "hero" | "contact" | "mini";

const viewBoxes: Record<Variant, string> = {
  hero: "0 0 1200 780",
  contact: "0 0 1200 780",
  mini: "0 330 1200 450",
};

function Stop({ at, color, alpha }: { at: number; color: string; alpha: number }) {
  return <stop offset={at} style={{ stopColor: `var(--${color})`, stopOpacity: alpha }} />;
}

function Drift({ on, children }: { on: boolean; children: React.ReactNode }) {
  return on ? <g data-m-loop="">{children}</g> : <>{children}</>;
}

export function GlassOrbs({ variant }: { variant: Variant }) {
  const id = (name: string) => `${variant}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const drift = variant === "hero";
  return (
    <svg className={`orbs orbs--${variant}`} viewBox={viewBoxes[variant]} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id("fill-a")} cx="50%" cy="42%" r="58%">
          <Stop at={0} color="p-inv-ink" alpha={0} />
          <Stop at={0.72} color="on-teal" alpha={0.05} />
          <Stop at={0.93} color="mist" alpha={0.16} />
          <Stop at={1} color="p-inv-ink" alpha={0.32} />
        </radialGradient>
        <radialGradient id={id("fill-b")} cx="50%" cy="60%" r="58%">
          <Stop at={0} color="p-inv-ink" alpha={0.05} />
          <Stop at={0.75} color="mist" alpha={0.12} />
          <Stop at={1} color="p-inv-ink" alpha={0.42} />
        </radialGradient>
        <linearGradient id={id("rim-a")} x1="0" y1="0" x2="0" y2="1">
          <Stop at={0} color="p-inv-ink" alpha={0.08} />
          <Stop at={0.6} color="p-inv-ink" alpha={0.25} />
          <Stop at={1} color="p-inv-ink" alpha={0.85} />
        </linearGradient>
        <linearGradient id={id("rim-b")} x1="0" y1="0" x2="0" y2="1">
          <Stop at={0} color="p-inv-ink" alpha={0.95} />
          <Stop at={0.35} color="p-inv-ink" alpha={0.35} />
          <Stop at={1} color="p-inv-ink" alpha={0.1} />
        </linearGradient>
        <linearGradient id={id("iris")} x1="0" y1="0" x2="1" y2="0">
          <Stop at={0} color="rim-cyan" alpha={0} />
          <Stop at={0.35} color="rim-cyan" alpha={0.7} />
          <Stop at={0.55} color="rim-gold" alpha={0.8} />
          <Stop at={0.75} color="rim-rose" alpha={0.55} />
          <Stop at={1} color="rim-rose" alpha={0} />
        </linearGradient>
        <radialGradient id={id("lens")} cx="50%" cy="50%" r="50%">
          <Stop at={0} color="rim-gold" alpha={0.55} />
          <Stop at={0.6} color="foil" alpha={0.18} />
          <Stop at={1} color="foil" alpha={0} />
        </radialGradient>
        <clipPath id={id("clip-a")}><circle cx="600" cy="250" r="430" /></clipPath>
        <filter id={id("soft")}><feGaussianBlur stdDeviation="1.2" /></filter>
        <filter id={id("glow")}><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <g className="orb orb--a">
        <Drift on={drift}>
          <g className="orb__drift">
            <circle cx="600" cy="250" r="430" fill={url("fill-a")} />
            <circle cx="600" cy="250" r="430" fill="none" stroke={url("rim-a")} strokeWidth="2" />
            <path d="M260 518 A430 430 0 0 0 940 518" fill="none" stroke={url("iris")} strokeWidth="3" filter={url("soft")} />
          </g>
        </Drift>
      </g>
      <g className="orb orb--b">
        <g className="orbs__lens" clipPath={url("clip-a")}>
          <circle cx="600" cy="930" r="390" fill={url("lens")} filter={url("glow")} />
        </g>
        <Drift on={drift}>
          <g className="orb__drift">
            <circle cx="600" cy="930" r="390" fill={url("fill-b")} />
            <circle cx="600" cy="930" r="390" fill="none" stroke={url("rim-b")} strokeWidth="2" />
            <path d="M300 685 A390 390 0 0 1 900 685" fill="none" stroke={url("iris")} strokeWidth="3" filter={url("soft")} />
          </g>
        </Drift>
      </g>
    </svg>
  );
}
