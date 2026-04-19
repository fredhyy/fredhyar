type ServiceCardProps = {
  title: string;
  description: string;
};

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <article className="glass-panel rounded-[1.75rem] p-6 md:p-7">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-[var(--muted)] md:text-base">{description}</p>
    </article>
  );
}
