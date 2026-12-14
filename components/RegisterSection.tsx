type Ground = "light" | "deep";
type Props = { id: string; index: string; title: string; note?: string; ground?: Ground; className?: string; children: React.ReactNode };

export function RegisterSection({ id, index, title, note, ground = "light", className, children }: Props) {
  const classes = ["reg", `reg--${ground}`, ground === "deep" ? "ground-inverse" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <section className={classes} id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="reg__head">
          <p className="sec-index">{index}</p>
          <h2 id={`${id}-h`}>{title}</h2>
          {note && <p className="reg__note">{note}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
