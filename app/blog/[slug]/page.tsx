import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { blogPosts } from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    return {
      title: "Artículo no encontrado",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="container-shell section-padding">
        <article className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
            <span className="rounded-full border border-white/8 px-3 py-1">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-10 grid gap-6">
            {post.content.map((paragraph) => (
              <p key={paragraph} className="max-w-3xl text-base leading-8 text-white/88">
                {paragraph}
              </p>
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
              href="/blog"
              className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              Volver al blog
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
