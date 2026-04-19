import Link from "next/link";

type CtaBandProps = {
  title: string;
  description: string;
  primary: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondary?: {
    label: string;
    href: string;
  };
};

export function CtaBand({ title, description, primary, secondary }: CtaBandProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--accent)]/30 bg-[linear-gradient(180deg,rgba(66,199,184,0.18),rgba(13,16,21,0.95))] p-7 md:p-8">
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-8 text-[#d8f8f2]/80">{description}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href={primary.href}
          target={primary.external ? "_blank" : undefined}
          rel={primary.external ? "noreferrer" : undefined}
          className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
        >
          {primary.label}
        </Link>
        {secondary ? (
          <Link
            href={secondary.href}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/6"
          >
            {secondary.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
