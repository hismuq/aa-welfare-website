type Props = { size?: number; variant?: "color" | "white"; title?: string };

/** The A & A mark: two linked “A”s sharing one crossbar, with a dot above. */
export function LogoMark({ size = 48, variant = "color", title }: Props) {
  const main = variant === "white" ? "#FFFFFF" : "#0B5A55";
  const accent = variant === "white" ? "#E2B65C" : "#C8932E";
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="60" cy="15" r="7" fill={main} />
      <path d="M16 104 L44 30 L72 104" fill="none" stroke={main} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 104 L76 30 L104 104" fill="none" stroke={accent} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 78 H93" stroke={main} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
