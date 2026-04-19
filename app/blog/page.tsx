import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { blogPosts } from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos y columnas sobre comunicación estratégica, turismo, política, posicionamiento y formación digital.",
};

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <PageHero
          eyebrow="Blog"
          title="Un espacio preparado para construir autoridad con contenido propio."
          description="La lógica del blog no es publicar por publicar. Es sostener una columna editorial que refuerce posicionamiento, mejore SEO y funcione como activo comercial."
          actions={[
            {
              label: "Consultar estrategia de contenidos",
              href: createWhatsAppLink(defaultWhatsAppMessage),
              external: true,
            },
          ]}
        />

        <section className="section-padding">
          <div className="grid gap-5">
            {blogPosts.map((post) => (
              <article key={post.slug} className="glass-panel rounded-[1.85rem] p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
                  <span className="rounded-full border border-white/8 px-3 py-1">{post.category}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-white md:text-3xl">{post.title}</h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  Leer artículo
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section-padding">
          <CtaBand
            title="El blog también puede ser una pieza comercial si se piensa con estrategia."
            description="Además de posicionar en buscadores, puede ayudarte a calificar mejor al visitante, sostener autoridad y abrir conversaciones más maduras."
            primary={{
              label: "Quiero una estrategia de contenidos",
              href: createWhatsAppLink(defaultWhatsAppMessage),
              external: true,
            }}
            secondary={{ label: "Ver servicios", href: "/servicios" }}
          />
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
