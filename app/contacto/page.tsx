import Link from "next/link";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
            <span className="eyebrow">Contacto</span>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Un espacio listo para activar consultas, WhatsApp y formularios más completos.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
              Desde acá ya podés capturar consultas y derivarlas al siguiente paso del funnel.
              Además, queda lista la estructura para conectar automatizaciones, email marketing o
              seguimiento comercial más adelante.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={createWhatsAppLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-slate-950 transition hover:opacity-90"
              >
                Escribirme por WhatsApp
              </Link>
              <Link
                href="/"
                className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                Volver al inicio
              </Link>
            </div>
          </div>

          <div id="formulario" className="glass-panel rounded-[2rem] p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">
              Formulario de consulta
            </p>
            <div className="mt-6">
              <LeadCaptureForm
                source="contacto"
                includeMessage
                submitLabel="Quiero que me contacten"
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
