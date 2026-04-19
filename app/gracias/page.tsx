import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  createWhatsAppLink,
  defaultWhatsAppMessage,
  leadMagnetPdfPath,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gracias",
  description:
    "Gracias por dejar tus datos. Desde acá podés seguir con la guía gratuita o abrir una conversación por WhatsApp.",
};

type GraciasPageProps = {
  searchParams?: Promise<{
    source?: string;
    type?: string;
    from?: string;
  }>;
};

export default async function GraciasPage({ searchParams }: GraciasPageProps) {
  const params = (await searchParams) ?? {};
  const isInvalid = params.from === "invalid";
  const isContact = params.type === "contacto";

  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <section className="glass-panel grid gap-10 rounded-[2rem] px-6 py-10 md:px-10 md:py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">{isInvalid ? "Revisá tus datos" : "Gracias"}</span>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {isInvalid
                ? "Faltó completar nombre y email para procesar el envío."
                : isContact
                  ? "Tu consulta ya entró y el siguiente paso puede ser una conversación directa."
                  : "Tu registro ya quedó listo y la guía gratuita está preparada para seguir avanzando."}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
              {isInvalid
                ? "Volvé al formulario, completá esos datos mínimos y lo retomamos sin agregar fricción."
                : isContact
                  ? "Desde acá podés volver al sitio, revisar la guía gratuita o escribir por WhatsApp para contar mejor tu caso."
                  : "Esta página cumple una función importante en el funnel: cerrar la conversión, entregar valor y ofrecer una segunda acción para quien ya tiene intención de avanzar."}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={isInvalid ? "/#lead-magnet" : "/guia/7-errores"}
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
              >
                {isInvalid ? "Volver al formulario" : "Ver la guía"}
              </Link>
              {!isInvalid ? (
                <Link
                  href={leadMagnetPdfPath}
                  className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  Descargar PDF
                </Link>
              ) : null}
              <Link
                href={createWhatsAppLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                Escribirme por WhatsApp
              </Link>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-white/8 bg-[#0b0f14] p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">
              Qué sigue ahora
            </p>
            <div className="mt-6 grid gap-4">
              {[
                "Revisar la guía para detectar errores frecuentes en tu comunicación.",
                "Descargar la versión PDF si querés usar el recurso fuera del sitio.",
                "Abrir una conversación por WhatsApp si ya querés bajar esto a tu caso.",
                "Dejar lista la base para después sumar secuencia de mails o automatizaciones.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4 text-sm leading-7 text-white"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-[var(--accent)]/20 bg-[var(--accent-soft)] p-5 text-sm leading-7 text-[#dffbf6]">
              En producción, esta página también puede mostrar una confirmación de envío, activar
              eventos de analítica y disparar la próxima etapa del funnel.
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
