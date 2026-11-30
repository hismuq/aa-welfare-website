import { site } from "@/lib/site";

type Props = { id?: string; title: string; seal?: boolean; children: React.ReactNode };

export function RecordPanel({ id, title, seal, children }: Props) {
  return (
    <div className={`glass-panel${seal ? " glass-panel--sealed" : ""}`} id={id}>
      <h3 className="glass-panel__title">{title}</h3>
      {seal && <img className="glass-panel__seal" src="/seal.svg" alt={`Seal of ${site.name}`} width={104} height={104} />}
      <dl className="entries">{children}</dl>
    </div>
  );
}
