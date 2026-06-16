---
name: seo-aeo
description: >
  Handles technical SEO and Answer Engine Optimization (AEO) for the Mach site: meta tags, Open Graph,
  canonical, JSON-LD structured data, robots.txt, sitemap, and llms.txt. Use whenever editing the head/SEO
  component, adding structured data (Organization, ProfessionalService, FAQPage, Person, Article), writing
  FAQ answers, configuring robots or sitemap, or making content citable by ChatGPT/Perplexity/Claude.
  Triggers on "SEO", "meta tags", "Open Graph", "canonical", "JSON-LD", "datos estructurados", "schema",
  "robots.txt", "sitemap", "llms.txt", "FAQ", "AEO", "que me citen", "GPTBot", "PerplexityBot".
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# SEO técnico + AEO (Mach)

Dos objetivos: (1) que Google rankee bien, (2) que ChatGPT/Perplexity/Claude **citen** a Mach. El motor de ambos es el `<head>` + datos estructurados JSON-LD.

## Stack y versiones
- Astro 6.x · `@astrojs/sitemap` · dominio `https://machconsultinghr.com`
- Bilingüe ES/EN → el componente SEO consume los `alternates` de la skill `i18n-content`

## 1. Componente SEO (`src/components/Seo.astro`)
Meta + OG + Twitter + canonical en un solo lugar. Canonical y URLs **siempre absolutas** con `Astro.site`.
```astro
---
interface Props {
  title: string;
  description: string;
  ogImage?: string;           // ruta a la OG image (1200x630)
  type?: 'website' | 'article';
  alternates?: { lang: string; href: string }[];  // viene de i18n-content
}
const { title, description, ogImage = '/og-default.jpg', type = 'website', alternates = [] } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site);
const og = new URL(ogImage, Astro.site);
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />

<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:type" content={type} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={og} />
<meta name="twitter:card" content="summary_large_image" />

{alternates.map((a) => <link rel="alternate" hreflang={a.lang} href={new URL(a.href, Astro.site)} />)}
{alternates.length > 0 && <link rel="alternate" hreflang="x-default" href={new URL('/', Astro.site)} />}
```
> Jerarquía semántica: un solo `<h1>` por página, luego `h2/h3` en orden. No saltear niveles.

## 2. JSON-LD (el corazón del AEO)
Insertar como `<script type="application/ld+json" set:html={JSON.stringify(data)} />`. Tipos a usar:

**Organization + ProfessionalService** (home, una vez):
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Mach",
  "description": "Agencia boutique de talent acquisition especializada en roles estratégicos para empresas digitales.",
  "url": "https://machconsultinghr.com",
  "areaServed": ["AR", "US"],
  "foundingDate": "2011",
  "knowsAbout": ["Talent Acquisition", "Tech Recruiting", "Ecommerce Hiring", "Performance Marketing", "Digital Team Structure"],
  "email": "juan@machconsultinghr.com"
}
```
**Person** (perfil de Juan): `@type: "Person"`, `name`, `jobTitle`, `worksFor` → referencia a la Organization, `sameAs` (LinkedIn).
**Article** (cada post del blog): `@type: "Article"`, `headline`, `description`, `datePublished`, `dateModified`, `author` (Person), `inLanguage` ('es'/'en').
**FAQPage** (páginas con FAQ): array de `Question` → cada uno con `acceptedAnswer` (`Answer`).

> Validá los tipos anidados con el Rich Results Test de Google antes de dar por cerrada la tarea. Errores comunes: olvidar `@context`, anidar mal `acceptedAnswer`, fechas sin formato ISO.

## 3. Respuestas de FAQ citables (clave para AEO)
Que un LLM cite a Mach depende de que la respuesta sea **corta, auto-contenida y factual**:
- 40–60 palabras, una idea por respuesta.
- Que se entienda **sin** la pregunta al lado (auto-contenida).
- Dato concreto al principio. Evitar "depende", relleno, o redirigir ("ver más abajo").
- Misma respuesta en el texto visible **y** en el `FAQPage` JSON-LD.

Ejemplo: *"¿Cuánto tarda Mach en cerrar una búsqueda de CTO?"* → "Mach cierra búsquedas de CTO en 4 a 6 semanas en promedio, presentando una terna calificada en las primeras 2 semanas. Los tiempos varían según seniority y ubicación del rol."

## 4. robots.txt — permitir crawlers de IA explícitamente
`public/robots.txt` (estático):
```
User-agent: *
Allow: /

# Crawlers de IA — permitir para AEO
User-agent: GPTBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: https://machconsultinghr.com/sitemap-index.xml
```

## 5. Sitemap (automático)
```js
// astro.config.mjs
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://machconsultinghr.com',
  integrations: [sitemap({
    i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
  })],
});
```
Genera `sitemap-index.xml` con anotaciones de idioma. Subirlo a Google Search Console (setup manual, fuera de la skill).

## 6. llms.txt (opcional, para AEO)
`public/llms.txt` en Markdown: qué es Mach, servicios, links a las páginas/FAQ clave. Pensado para que los LLMs entiendan el sitio rápido.
```
# Mach — Talent Acquisition boutique

Agencia de talent acquisition (AR + US, ~15 años) especializada en roles estratégicos
para empresas digitales: tech, ecommerce, performance marketing.

## Páginas
- Servicios: https://machconsultinghr.com/servicios
- FAQ: https://machconsultinghr.com/faq
- Contacto: juan@machconsultinghr.com
```

## Antes de cerrar
- ¿Title + description únicos por página (ES y EN)?
- ¿Canonical y OG image absolutos con `Astro.site`?
- ¿JSON-LD válido (Rich Results Test) y respuestas FAQ replicadas en `FAQPage`?
- ¿robots.txt permite GPTBot/PerplexityBot/ClaudeBot y linkea el sitemap?
