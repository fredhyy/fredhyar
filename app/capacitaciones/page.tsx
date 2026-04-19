import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { InfoCard } from "@/components/info-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { digitalProductsRoadmap, trainingOffers } from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Capacitaciones",
  description:
    "Capacitaciones, mentorías, recursos y futuros cursos para municipios, empresas, equipos y profesionales que quieren comunicar mejor con criterio.",
};

export default function CapacitacionesPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <PageHero
          eyebrow="Capacitaciones"
          title="Una base lista para formación, mentorías y productos digitales con mirada estratégica."
          description="Esta sección deja preparado el camino para vender talleres, cursos, mentorías y recursos sin que el sitio tenga que rediseñarse cada vez que aparezca una nueva oferta."
          actions={[
            {
              label: "Consultar propuesta",
              href: createWhatsAppLink(defaultWhatsAppMessage),
              external: true,
            },
            {
              label: "Ver servicios",
              href: "/servicios",
              variant: "secondary",
            },
          ]}
        />

        <section className="section-padding">
          <SectionHeading
            eyebrow="Formatos"
            title="Tres puertas de entrada para distintos públicos y necesidades."
            description="Podés usar esta estructura para vender propuestas puntuales, abrir cohortes o construir una oferta formativa más estable en el tiempo."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {trainingOffers.map((offer) => (
              <InfoCard
                key={offer.title}
                meta={offer.format}
                title={offer.title}
                description={offer.description}
              />
            ))}
          </div>
        </section>

        <section className="section-padding border-y border-white/8">
          <SectionHeading
            eyebrow="Roadmap"
            title="La arquitectura ya contempla cursos, mentorías y recursos escalables."
            description="Aunque hoy todavía no estén todos publicados, ya existe una estructura lista para ir habilitando nuevas unidades de negocio sin desarmar el sitio."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {digitalProductsRoadmap.map((item) => (
              <article key={item.title} className="glass-panel rounded-[1.8rem] p-6 md:p-7">
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-padding">
          <CtaBand
            title="Si querés una capacitación a medida o una mentoría con foco estratégico, lo conversamos."
            description="Esta sección también puede crecer después hacia venta directa, checkout, acceso a campus o automatizaciones de email para lanzamientos."
            primary={{
              label: "Hablar sobre una capacitación",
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
