import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  createWhatsAppLink,
  defaultWhatsAppMessage,
  leadMagnetPdfPath,
  siteConfig,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Guía gratuita: 7 errores",
  description:
    "Recurso gratuito para detectar los errores que están frenando la comunicación de destinos, marcas y proyectos.",
};

const items = [
  {
    title: "Comunicar sin una idea central",
    description:
      "Cuando cada pieza dice algo distinto, la audiencia no entiende con claridad qué representás ni por qué debería prestarte atención.",
  },
  {
    title: "Estar presente sin construir posicionamiento",
    description:
      "La actividad no reemplaza al criterio. Podés publicar seguido y aun así no ocupar un lugar claro en la mente del público.",
  },
  {
    title: "Hablarle a todos al mismo tiempo",
    description:
      "Cuanto más genérico es el mensaje, menos fuerza tiene. La comunicación necesita foco, no dispersión.",
  },
  {
    title: "Confundir contenido con estrategia",
    description:
      "Las piezas, los posteos y los formatos sirven si responden a una dirección. Sin eso, solo suman ruido.",
  },
  {
    title: "No ordenar prioridades",
    description:
      "Muchos proyectos quieren resolver todo junto. La estrategia empieza por decidir qué es lo más importante hoy.",
  },
  {
    title: "No traducir el valor en narrativa",
    description:
      "Podés tener una propuesta potente, pero si no sabés contarla bien, el mercado no la percibe completa.",
  },
  {
    title: "No convertir el interés en conversación",
    description:
      "Toda comunicación necesita una salida clara: consulta, registro, agenda o acción comercial concreta.",
  },
];

export default function Guia7ErroresPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <section className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <span className="eyebrow">Guía gratuita</span>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {siteConfig.leadMagnetTitle}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
            Esta versión funciona como entrega inmediata dentro del sitio y ya queda preparada para
            convivir con una versión PDF descargable. Así ganás posicionamiento con la página y
            percepción de valor con el recurso descargable.
          </p>

          <div className="mt-10 grid gap-5">
            {items.map((item, index) => (
              <article key={item.title} className="rounded-[1.6rem] border border-white/8 bg-white/3 p-6">
                <p className="text-sm font-medium tracking-[0.2em] text-[var(--accent)]">
                  Error {index + 1}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">{item.title}</h2>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={createWhatsAppLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
            >
              Quiero bajar esto a mi caso
            </Link>
            <Link
              href={leadMagnetPdfPath}
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              Descargar versión PDF
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              Volver al inicio
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
