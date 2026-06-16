---
name: astro-ui
description: >
  Builds and styles UI components for the Mach Astro site (Nav, Hero, Card, FAQ, Footer, layouts)
  using Tailwind v4 and the Astro 6 Fonts API. Use whenever creating or editing a .astro component,
  styling with Tailwind, optimizing images, configuring fonts, or building pages/layouts. Triggers on
  "componente", "Nav", "Hero", "Card", "FAQ", "Footer", "estilos", "Tailwind", "layout", "imagen",
  "tipografia", "fonts", or any work under src/components, src/layouts, or global.css. Enforces the
  zero-JavaScript-by-default rule that protects Core Web Vitals.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Astro UI (Mach)

Componentes reutilizables y estilos del sitio. Prioridad absoluta: **cero JavaScript por defecto** → así los Core Web Vitals salen bien solos.

## Stack y versiones (verificá con `npx astro info`)
- Astro 6.x · Tailwind **v4** (vía `@tailwindcss/vite`, **NO** `@astrojs/tailwind`) · TypeScript
- Fonts API nativa de Astro 6 (`fontProviders`) · `astro:assets` para imágenes

## REGLA: cero JS por defecto
- Por defecto todo es `.astro` puro → 0 KB de JS al cliente.
- Solo usar una **isla** (componente con directiva client) cuando hay interactividad *real* en el navegador (toggle, form submit, slider). Nada de islas para cosas estáticas.
- Si hace falta isla, preferir `client:visible` o `client:idle` antes que `client:load`.
- Para un menú mobile o detalles, intentar primero HTML/CSS (`<details>`, checkbox hack) antes de meter JS.

## Tailwind v4 — setup correcto
`@tailwindcss/vite` va en `vite.plugins`, **no** en `integrations`. No existe `tailwind.config.js`; la config va en CSS.
```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```
```css
/* src/styles/global.css — importar UNA vez en el layout base */
@import "tailwindcss";

@theme {
  /* Design tokens de Mach (ajustar a la marca) */
  --color-brand-500: oklch(0.55 0.15 250);
  --color-brand-700: oklch(0.42 0.14 250);
  --font-sans: var(--font-inter), system-ui, sans-serif;
}
```
> En `<style>` scoped que use `@apply`, agregar `@reference "tailwindcss";` arriba del bloque, o no resuelve los tokens.

## Fonts API (Astro 6) — auto-hospedaje sin esfuerzo
Astro descarga, cachea (self-host) y hace preload solo. Reemplaza el CDN de Google y el self-host manual.
```js
// astro.config.mjs
import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
  fonts: [{
    provider: fontProviders.google(),
    name: 'Inter',
    cssVariable: '--font-inter',
    weights: [400, 500, 600, 700],
    subsets: ['latin'],
    fallbacks: ['system-ui', 'sans-serif'],
  }],
});
```
> Según la versión 6.x instalada, esto puede estar en el nivel superior `fonts:` o aún bajo `experimental: { fonts: [...] }`. Si el build se queja, mové el bloque a `experimental`. Luego usá `var(--font-inter)` en el `@theme` de Tailwind (ver arriba). Para fonts propias de Mach: `provider: fontProviders.local()` con `variants` apuntando a `src/assets/fonts/*.woff2`.

## Imágenes — siempre optimizadas
Nunca `<img>` crudo para assets locales. Usar `astro:assets`:
```astro
---
import { Image } from 'astro:assets';
import logo from '../assets/logo.svg';   // SVG queda nítido en todo tamaño
import hero from '../assets/hero.jpg';
---
<Image src={hero} alt="Equipo de Mach en reunión de estrategia" width={1200} height={630} loading="eager" />
```
`alt` es **obligatorio** y descriptivo (suma SEO + accesibilidad). Para SVG (logo) se puede importar inline o usar `<Image>`.

## Patrón de componente (props tipadas)
Interface TS en el frontmatter. Ejemplo `Card.astro`:
```astro
---
interface Props {
  title: string;
  body: string;
  href?: string;
  variant?: 'default' | 'highlight';
}
const { title, body, href, variant = 'default' } = Astro.props;
const cls = variant === 'highlight' ? 'border-brand-500' : 'border-gray-200';
---
<article class={`rounded-2xl border ${cls} p-6`}>
  <h3 class="text-lg font-semibold text-gray-900">{title}</h3>
  <p class="mt-2 text-gray-600">{body}</p>
  {href && <a href={href} class="mt-4 inline-block font-medium text-brand-700">Ver más →</a>}
</article>
```

## Estructura de componentes
```
src/
├── components/   Nav.astro Hero.astro Card.astro Faq.astro Footer.astro
├── layouts/      BaseLayout.astro  (importa global.css, mete <head> de la skill seo-aeo)
└── styles/       global.css
```
Componentes base a mantener consistentes: **Nav, Hero, Card, FAQ, Footer**. Reusar, no duplicar variantes nuevas cada vez.

## Antes de cerrar
- ¿El componente quedó en `.astro` puro? Si metiste una isla, ¿estaba justificada y con `client:visible`/`idle`?
- ¿Toda imagen usa `<Image>` con `alt` descriptivo?
- ¿Usaste tokens de `@theme` (brand) en vez de hex sueltos?
