import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { InfoCard } from "@/components/info-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { serviceDetails, serviceProcess } from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Consultoría, planificación, capacitaciones, charlas y estrategias para turismo, política, marcas y proyectos que necesitan comunicación con dirección.",
};

export default function ServiciosPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <PageHero
          eyebrow="Servicios"
          title="Una estructura clara para convertir experiencia en decisiones, estrategia y resultados."
          description="Esta página ya funciona como base comercial para profundizar líneas de trabajo, explicar formatos y mostrar cómo se traduce la mirada estratégica en soluciones concretas."
          actions={[
            {
              label: "Hablar por WhatsApp",
              href: createWhatsAppLink(defaultWhatsAppMessage),
              external: true,
            },
            {
              label: "Ver capacitaciones",
              href: "/capacitaciones",
              variant: "secondary",
            },
          ]}
        />

        <section className="section-padding">
          <SectionHeading
            eyebrow="Líneas de trabajo"
            title="Servicios pensados para distintos momentos del proceso."
            description="No todos los proyectos necesitan lo mismo. Algunos necesitan claridad. Otros, planificación. Otros, formación o acompañamiento para ordenar equipos y sostener una narrativa."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {serviceDetails.map((service) => (
              <article key={service.slug} className="glass-panel rounded-[1.85rem] p-6 md:p-7">
                <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{service.summary}</p>
                <p className="mt-5 text-sm leading-7 text-white/80">
                  <span className="font-medium text-white">Ideal para:</span> {service.idealFor}
                </p>
                <div className="mt-5 grid gap-3">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4 text-sm leading-7 text-[var(--foreground)]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-padding border-y border-white/8">
          <SectionHeading
            eyebrow="Cómo se activa"
            title="Una dinámica simple para no perder tiempo en vueltas innecesarias."
            description="La idea es mantener el proceso claro, profesional y flexible según el tipo de proyecto."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {serviceProcess.map((item, index) => (
              <InfoCard
                key={item}
                meta={`Paso 0${index + 1}`}
                title={item}
                description="Este paso puede adaptarse a un formato puntual, una consultoría más extensa o una propuesta formativa según el objetivo."
              />
            ))}
          </div>
        </section>

        <section className="section-padding">
          <CtaBand
            title="Si ya sabés que necesitás ordenar tu comunicación, lo mejor es empezar por una conversación."
            description="Con una primera charla podemos detectar si el problema está en el posicionamiento, en la narrativa, en la planificación o en la forma en que hoy se está sosteniendo la comunicación."
            primary={{
              label: "Quiero evaluar mi caso",
              href: createWhatsAppLink(defaultWhatsAppMessage),
              external: true,
            }}
            secondary={{ label: "Ir a contacto", href: "/contacto" }}
          />
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
