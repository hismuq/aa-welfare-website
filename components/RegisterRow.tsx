type Props = { label: string; children: React.ReactNode };

export function RegisterRow({ label, children }: Props) {
  return (
    <div className="entry">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
