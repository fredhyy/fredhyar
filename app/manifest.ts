import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fredhy",
    short_name: "Fredhy",
    description:
      "Comunicación estratégica, turismo, formación digital y posicionamiento para marcas, proyectos, destinos y equipos.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d12",
    theme_color: "#42c7b8",
    lang: "es-AR",
  };
}
