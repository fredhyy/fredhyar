export const siteConfig = {
  brandName: "Fredhy",
  domain: "fredhy.ar",
  fullName: "Alfredo Javier Perotti",
  publicName: "Fredhy",
  role: "estratega en comunicación digital, turismo, política y formación",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "fredhy@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "543435170022",
  linkedin: "https://www.linkedin.com/in/fredhy/",
  instagramUrl: "https://www.instagram.com/fredhyperiodista/",
  instagramHandle: "@fredhyperiodista",
  bio:
    "Fredhy es una marca personal enfocada en comunicación estratégica, turismo, formación y posicionamiento digital para gobiernos, empresas, dirigentes, proyectos y marcas que necesitan comunicar con criterio y resultados.",
  leadMagnetTitle:
    "7 errores que están frenando la comunicación de destinos, marcas y proyectos",
};

export const defaultWhatsAppMessage =
  "Hola Fredhy, llegué desde tu web y quiero consultar por tus servicios.";

export const leadMagnetPdfPath = "/downloads/fredhy-guia-7-errores.pdf";

export function createWhatsAppLink(message: string) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}
