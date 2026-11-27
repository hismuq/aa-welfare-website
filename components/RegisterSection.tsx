type Props = { id: string; title: string; note?: string; children: React.ReactNode };

export function RegisterSection({ id, title, note, children }: Props) {
  return (
    <section className="reg" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="reg__side">
          <h2 id={`${id}-h`}>{title}</h2>
          {note && <p className="reg__note">{note}</p>}
        </div>
        <div className="reg__main">{children}</div>
      </div>
    </section>
  );
}
