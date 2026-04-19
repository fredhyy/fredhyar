import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fredhy.ar"),
  title: {
    default: "Fredhy | Comunicación estratégica, turismo y formación digital",
    template: "%s | Fredhy",
  },
  description:
    "Estrategia digital, turismo, capacitación y comunicación con criterio para marcas, gobiernos, proyectos y profesionales.",
  applicationName: "Fredhy.ar",
  keywords: [
    "comunicación estratégica",
    "turismo",
    "formación digital",
    "posicionamiento",
    "consultoría",
    "marca personal",
    "política",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  publisher: siteConfig.brandName,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://fredhy.ar",
    siteName: "Fredhy",
    title: "Fredhy | Comunicación estratégica, turismo y formación digital",
    description:
      "Estrategia digital, turismo, capacitación y comunicación con criterio para marcas, gobiernos, proyectos y profesionales.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fredhy | Comunicación estratégica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fredhy | Comunicación estratégica, turismo y formación digital",
    description:
      "Estrategia digital, turismo, capacitación y comunicación con criterio para marcas, gobiernos, proyectos y profesionales.",
    images: ["/opengraph-image"],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="site-shell">{children}</body>
    </html>
  );
}
