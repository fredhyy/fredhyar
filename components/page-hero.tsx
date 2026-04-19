import Link from "next/link";

type HeroAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: HeroAction[];
};

export function PageHero({ eyebrow, title, description, actions = [] }: PageHeroProps) {
  return (
    <section className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
        {description}
      </p>

      {actions.length ? (
        <div className="mt-8 flex flex-wrap gap-4">
          {actions.map((action) => (
            <Link
              key={`${action.href}-${action.label}`}
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noreferrer" : undefined}
              className={
                action.variant === "secondary"
                  ? "rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  : "rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-slate-950 transition hover:opacity-90"
              }
            >
              {action.label}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}
