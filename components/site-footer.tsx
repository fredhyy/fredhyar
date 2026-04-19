import Link from "next/link";
import { navigation } from "@/data/site";
import { createWhatsAppLink, defaultWhatsAppMessage, siteConfig } from "@/lib/site-config";

const channels = [
  { label: "WhatsApp", href: createWhatsAppLink(defaultWhatsAppMessage), external: true },
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "LinkedIn", href: siteConfig.linkedin, external: true },
  { label: "Instagram", href: siteConfig.instagramUrl, external: true },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="container-shell grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.25em] text-white uppercase">
            {siteConfig.brandName}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--muted)]">{siteConfig.bio}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-white">Navegación</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-white">Contacto</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
            {channels.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container-shell mt-10 border-t border-white/8 pt-6 text-sm text-[var(--muted)]">
        © {siteConfig.domain}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
