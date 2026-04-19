type InfoCardProps = {
  title: string;
  description: string;
  meta?: string;
};

export function InfoCard({ title, description, meta }: InfoCardProps) {
  return (
    <article className="glass-panel rounded-[1.75rem] p-6 md:p-7">
      {meta ? <p className="text-sm tracking-[0.18em] text-[var(--accent)] uppercase">{meta}</p> : null}
      <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-[var(--muted)] md:text-base">{description}</p>
    </article>
  );
}
