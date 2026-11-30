type Ground = "light" | "mist" | "deep";
type Props = { id: string; title: string; note?: string; ground?: Ground; children: React.ReactNode };

export function RegisterSection({ id, title, note, ground = "light", children }: Props) {
  return (
    <section className={`reg reg--${ground}${ground === "deep" ? " ground-inverse" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="reg__head">
          <h2 id={`${id}-h`}>{title}</h2>
          {note && <p className="reg__note">{note}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
