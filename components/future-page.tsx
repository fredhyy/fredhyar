import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type FuturePageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function FuturePage({ eyebrow, title, description }: FuturePageProps) {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <section className="glass-panel rounded-[2rem] px-6 py-12 md:px-12 md:py-16">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-slate-950 transition hover:opacity-90"
            >
              Volver al inicio
            </Link>
            <Link
              href="/contacto"
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              Ir a contacto
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
