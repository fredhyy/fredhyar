import Link from "next/link";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import {
  audiences,
  authorityHighlights,
  heroMetrics,
  painPoints,
  process,
  products,
  services,
  solutions,
} from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage, siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    url: "https://fredhy.ar",
    description: siteConfig.bio,
    areaServed: "Argentina",
    serviceType: [
      "Consultoría estratégica en comunicación digital",
      "Gestión y planificación de contenidos",
      "Capacitaciones y talleres",
      "Charlas y conferencias",
      "Estrategias para turismo, política y marcas",
    ],
  };

  return (
    <>
      <StructuredData data={organizationStructuredData} />
      <SiteHeader />

      <main>
        <section className="section-padding pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="container-shell grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="eyebrow">Comunicación estratégica para crecer con dirección</span>
              <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-tight text-white md:text-7xl">
                Estrategia, narrativa y posicionamiento para proyectos que necesitan comunicar
                mejor.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[var(--muted)] md:text-xl">
                Soy {siteConfig.publicName}. Trabajo como {siteConfig.role} para ayudar a marcas,
                destinos, equipos y profesionales a ordenar su mensaje, construir autoridad y
                transformar la comunicación en una herramienta concreta de crecimiento.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href={createWhatsAppLink(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
                >
                  Quiero conversar mi caso
                </Link>
                <Link
                  href="#lead-magnet"
                  className="rounded-full border border-[var(--line)] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  Descargar la guía gratuita
                </Link>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                Si sentís que tu comunicación está activa pero no termina de generar claridad,
                autoridad o resultados, probablemente no te falta contenido: te falta estrategia.
              </p>
            </div>

            <div className="glass-panel rounded-[2rem] p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-white/8 pb-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
                    Enfoque Fredhy
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">Pensar antes de publicar</p>
                </div>
                <div className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm text-[#dffbf6]">
                  Premium
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric}
                    className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4 text-sm text-[var(--foreground)]"
                  >
                    {metric}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
                  Diferencial
                </p>
                <p className="mt-3 text-lg leading-8 text-white">
                  No se trata solo de estar en redes. Se trata de construir mensaje, reputación y
                  posicionamiento con criterio.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding border-y border-white/8 bg-black/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Problema"
              title="Cuando la comunicación se improvisa, el proyecto pierde fuerza."
              description="Hay marcas, destinos, equipos y profesionales que hacen esfuerzos reales para comunicar, pero aun así no logran posicionarse con claridad ni sostener una presencia coherente."
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {painPoints.map((item) => (
                <article
                  key={item}
                  className="rounded-[1.5rem] border border-white/8 bg-white/3 p-6 text-base leading-7 text-[var(--muted)]"
                >
                  {item}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Solución"
              title="La comunicación funciona mejor cuando deja de ser una suma de acciones y pasa a tener sentido."
              description="Mi trabajo consiste en ayudarte a ordenar lo que hoy está disperso, fortalecer lo que ya existe y construir una estrategia alineada con lo que querés lograr."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {solutions.map((item) => (
                <article key={item.title} className="glass-panel rounded-[1.6rem] p-6">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)] md:text-base">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding border-y border-white/8 bg-black/10">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading
                eyebrow="Autoridad"
                title="Experiencia real, mirada estratégica y trabajo en territorio."
                description="A lo largo de mi recorrido trabajé en turismo, medios, eventos, consultoría, formación y comunicación digital. Esa trayectoria hoy se traduce en perspectiva, criterio y capacidad de lectura."
              />
            </div>

            <div className="grid gap-5">
              {authorityHighlights.map((item) => (
                <article
                  key={item}
                  className="rounded-[1.5rem] border border-white/8 bg-white/3 px-6 py-5 text-base leading-7 text-[var(--foreground)]"
                >
                  {item}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Servicios"
              title="Servicios pensados para ordenar, fortalecer y escalar tu comunicación."
              description="Trabajo con formatos flexibles según el tipo de proyecto, equipo u objetivo. Estas son las principales líneas de trabajo."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.title} title={service.title} description={service.description} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding border-y border-white/8 bg-black/10">
          <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Cómo trabajo"
                title="Del diagnóstico a la implementación, con una lógica simple y estratégica."
                description="La idea no es sumar complejidad, sino claridad. Cada proyecto necesita leer bien el contexto, definir prioridades y construir un camino posible."
              />

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {process.map((item) => (
                  <article key={item.step} className="glass-panel rounded-[1.7rem] p-6">
                    <p className="text-sm font-medium tracking-[0.25em] text-[var(--accent)]">
                      {item.step}
                    </p>
                    <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-7">
              <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">
                Públicos con los que trabajo
              </p>
              <div className="mt-6 space-y-4">
                {audiences.map((audience) => (
                  <div
                    key={audience}
                    className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4 text-sm leading-7 text-white"
                  >
                    {audience}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <SectionHeading
              eyebrow="Capacitaciones y productos"
              title="Una base pensada para crecer hacia recursos, formación y productos digitales."
              description="Además de los servicios, Fredhy.ar queda preparado para sumar ebooks, cursos, mentorías y servicios paquetizados sin rehacer la experiencia."
            />

            <div className="grid gap-4">
              {products.map((product) => (
                <article
                  key={product}
                  className="rounded-[1.5rem] border border-white/8 bg-white/3 px-6 py-5 text-base leading-7 text-[var(--foreground)]"
                >
                  {product}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lead-magnet" className="section-padding border-y border-white/8 bg-black/10">
          <div className="container-shell">
            <div className="glass-panel grid gap-10 rounded-[2.2rem] px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <span className="eyebrow">Lead magnet</span>
                <h2 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
                  {siteConfig.leadMagnetTitle}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
                  Preparé esta guía como punto de entrada para detectar fallas frecuentes que
                  debilitan el posicionamiento, confunden el mensaje y hacen que la comunicación
                  pierda impacto incluso cuando hay trabajo y esfuerzo detrás.
                </p>
                <div className="mt-8 grid gap-4">
                  {[
                    "Vas a identificar errores que muchas veces pasan desapercibidos.",
                    "Vas a entender por qué comunicar más no siempre mejora los resultados.",
                    "Vas a llevarte una mirada más estratégica para revisar tu caso.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4 text-sm leading-7 text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-white/8 bg-[#0b0f14] p-6 md:p-7">
                <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">
                  Captura de leads
                </p>
                <div className="mt-6">
                  <LeadCaptureForm source="landing" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="glass-panel rounded-[2rem] p-7 md:p-8">
              <span className="eyebrow">Testimonios</span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Un espacio listo para sumar experiencias y resultados.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                Dejé este bloque preparado para incorporar devoluciones, casos y testimonios sin
                romper la estructura visual. Cuando quieras, lo completamos con evidencia social
                concreta.
              </p>
            </div>

            <div
              id="cta"
              className="rounded-[2rem] border border-[var(--accent)]/30 bg-[linear-gradient(180deg,rgba(66,199,184,0.18),rgba(13,16,21,0.95))] p-7 md:p-8"
            >
              <span className="eyebrow">CTA principal</span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Si querés ordenar tu comunicación y pensarla con más estrategia, podemos hablar.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#d8f8f2]/80">
                Ya sea que necesites una consultoría, una capacitación o una mirada más clara para
                tu proyecto, el primer paso puede ser una conversación simple y concreta.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={createWhatsAppLink(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
                >
                  Hablar por WhatsApp
                </Link>
                <Link
                  href="#lead-magnet"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/6"
                >
                  Primero quiero la guía
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
