# Fredhy.ar

Base modular para la landing y futura expansión de la marca personal de Fredhy, construida con `Next.js`, `TypeScript` y `Tailwind CSS`.

## Producción rápida

1. Crear `.env.local` a partir de [.env.example](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/.env.example)
2. Completar:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=543435170022
NEXT_PUBLIC_CONTACT_EMAIL=fredhy@gmail.com
LEAD_WEBHOOK_URL=https://tu-webhook-real.com/endpoint
```

3. Agregar imágenes y PDF en [public/README.md](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/public/README.md)
4. Verificar links de redes y formulario
5. Hacer deploy en Vercel

## Qué queda resuelto

- Landing principal con foco en posicionamiento, autoridad y conversión.
- Formulario de captura conectado a un endpoint interno.
- Página `/gracias` para cerrar el flujo de conversión.
- Botón flotante de WhatsApp y enlaces con mensaje prearmado.
- Guía gratuita publicada dentro del sitio en `/guia/7-errores`.
- Base comercial para `servicios`, `capacitaciones`, `cursos`, `blog` y `contacto`.
- SEO básico técnico con `metadata`, `robots`, `sitemap`, `manifest`, `icon` y Open Graph.

## Cómo editar rápido

- Configuración general de marca, contacto y lead magnet: [lib/site-config.ts](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/lib/site-config.ts)
- Contenido general y listados: [data/site.ts](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/data/site.ts)
- Landing principal: [app/page.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/page.tsx)
- Servicios: [app/servicios/page.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/servicios/page.tsx)
- Capacitaciones y cursos: [app/capacitaciones/page.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/capacitaciones/page.tsx)
- Blog y artículos: [app/blog/page.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/blog/page.tsx)
- Guía: [app/guia/7-errores/page.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/guia/7-errores/page.tsx)
- Footer y redes: [components/site-footer.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/components/site-footer.tsx)
- SEO global: [app/layout.tsx](C:/Users/Usuario/Documents/Codex/2026-04-19-quiero-que-act-es-como-arquitecto/app/layout.tsx)

## Dónde agregar imágenes reales

Todo lo visual va en `public/`.

Ejemplos recomendados:

- `public/portrait-fredhy.jpg`
- `public/brand-cover.jpg`
- `public/downloads/fredhy-guia-7-errores.pdf`

Después los podés usar con rutas como:

- `/portrait-fredhy.jpg`
- `/brand-cover.jpg`
- `/downloads/fredhy-guia-7-errores.pdf`

## Cómo configurar `.env.local`

Crear un archivo `.env.local` en la raíz del proyecto:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=543435170022
NEXT_PUBLIC_CONTACT_EMAIL=fredhy@gmail.com
LEAD_WEBHOOK_URL=https://tu-webhook-real.com/endpoint
```

## Deploy en Vercel paso a paso

1. Subir el proyecto a GitHub.
2. Entrar a [Vercel](https://vercel.com/).
3. Elegir `Add New Project`.
4. Importar el repositorio.
5. Confirmar que detecta `Next.js`.
6. Cargar estas variables en `Environment Variables`:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=543435170022`
   - `NEXT_PUBLIC_CONTACT_EMAIL=fredhy@gmail.com`
   - `LEAD_WEBHOOK_URL=https://tu-webhook-real.com/endpoint`
7. Hacer click en `Deploy`.
8. Cuando termine, agregar el dominio `fredhy.ar`.
9. Configurar DNS desde el proveedor del dominio según lo que indique Vercel.
10. Verificar en producción:
   - `/`
   - `/servicios`
   - `/capacitaciones`
   - `/blog`
   - `/contacto`
   - `/guia/7-errores`
   - `/robots.txt`
   - `/sitemap.xml`
   - `/manifest.webmanifest`

## Checklist final antes de publicar

- Crear `.env.local`
- Confirmar `LEAD_WEBHOOK_URL`
- Agregar PDF real en `public/downloads/fredhy-guia-7-errores.pdf`
- Agregar al menos una imagen real en `public/`
- Revisar si querés mostrar o esconder la sección de testimonios
- Reemplazar artículos demo del blog por artículos definitivos si vas a lanzar esa sección ahora
- Probar envío del formulario y redirección a `/gracias`
- Verificar que WhatsApp abra con el mensaje correcto
