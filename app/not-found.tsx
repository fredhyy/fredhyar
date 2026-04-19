import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <section className="glass-panel rounded-[2rem] px-6 py-12 text-center md:px-10 md:py-16">
          <span className="eyebrow">404</span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Esta página no existe o cambió de lugar.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
            Puede pasar mientras el sitio sigue creciendo. Desde acá podés volver al inicio o ir a
            una sección que sí esté publicada.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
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
