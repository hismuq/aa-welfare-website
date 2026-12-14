import { site } from "@/lib/site";

type Props = { id?: string; title: string; seal?: boolean; children: React.ReactNode };

export function RecordPanel({ id, title, seal, children }: Props) {
  return (
    <div className="record" id={id}>
      <div className="record__head">
        <h3 className="record__title">{title}</h3>
        {seal && <img className="record__seal" src="/seal.svg" alt={`Seal of ${site.name}`} width={88} height={88} />}
      </div>
      <dl className="entries">{children}</dl>
    </div>
  );
}
