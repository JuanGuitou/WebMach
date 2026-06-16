---
name: i18n-content
description: >
  Manages bilingual content (ES default / EN) and Astro Content Collections for the Mach site.
  Use this skill whenever creating, editing, or translating pages or blog posts, adding a new
  language route, defining content schemas, or wiring hreflang. Triggers on "nueva pagina",
  "post del blog", "traducir", "agregar contenido", "content collection", "hreflang", "i18n",
  "version en ingles", or any work touching src/content, src/pages/en, or content.config.ts.
  This is the most fragile part of the project — ES and EN must always stay mirrored.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# i18n + Content (Mach)

Sitio bilingüe **ES (default, sin prefijo) + EN (prefijo `/en`)**. Dominio `machconsultinghr.com`.

## Stack y versiones (verificá con `npx astro info`)
- Astro 6.x (estable desde feb 2026) · Node 22.12+ · TypeScript
- Content Layer API (`glob()` loader) · config en `src/content.config.ts` · Zod 4
- Routing i18n nativo de Astro (`astro:i18n`)

## REGLA DE ORO (la que más se rompe)
**Todo contenido en ES debe tener su contraparte en EN y viceversa.** Se vinculan por un campo
`translationKey` idéntico en ambos archivos. Antes de terminar cualquier tarea de contenido,
corré el checklist del final. Si no podés crear la versión EN, **avisá explícitamente**, no la dejes huérfana.

## 1. Config de routing (`astro.config.mjs`)
```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://machconsultinghr.com',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false, // ES en "/", EN en "/en/..."
      redirectToDefaultLocale: false,
    },
  },
});
```
Esto da: `machconsultinghr.com/` (ES) y `machconsultinghr.com/en/` (EN). **No** crear carpeta `src/pages/es/` (el default no lleva prefijo). EN sí va en `src/pages/en/`.

## 2. Estructura de páginas (espejada)
```
src/pages/
├── index.astro          → /            (ES)
├── servicios.astro      → /servicios   (ES)
├── contacto.astro       → /contacto    (ES)
└── en/
    ├── index.astro      → /en          (EN)
    ├── services.astro   → /en/services (EN)
    └── contact.astro    → /en/contact  (EN)
```
Cada página EN debe existir como espejo de la ES. El nombre de archivo **puede** traducirse (servicios → services); guardá el mapeo en `src/i18n/routes.ts` para los links del Nav.

## 3. Content Collections (`src/content.config.ts`)
Blog con archivos separados por idioma en subcarpetas:
```
src/content/blog/
├── es/como-contratar-cto.md
└── en/how-to-hire-a-cto.md   ← mismo translationKey
```
```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),          // usado en <meta> y OG
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['es', 'en']),       // idioma del post
    translationKey: z.string(),       // ENLAZA el par ES/EN (igual en ambos)
    heroImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
```
> Astro 6 usa **Zod 4**. `z.coerce.date()` parsea fechas string del frontmatter. `getEntryBySlug` y `Astro.glob` **no existen más**: usá `getCollection` / `getEntry`.

## 4. Filtrar y rutear posts por idioma
```astro
---
// src/pages/blog/[...slug].astro  (ES) → replicar en src/pages/en/blog/[...slug].astro con lang 'en'
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const posts = await getCollection('blog', (p) => p.data.lang === 'es' && !p.data.draft);
  return posts.map((post) => ({
    params: { slug: post.id.replace(/^es\//, '') },
    props: { post },
  }));
}
const { post } = Astro.props;
const { Content } = await render(post);
---
<Content />
```

## 5. hreflang (para que Google sirva la versión correcta)
En el `<head>` del layout, generar el par a partir de `translationKey`. Helper sugerido:
```ts
// src/i18n/alternates.ts
import { getCollection } from 'astro:content';
export async function getAlternates(translationKey: string) {
  const all = await getCollection('blog');
  const pair = all.filter((p) => p.data.translationKey === translationKey);
  return pair.map((p) => ({
    lang: p.data.lang,                                  // 'es' | 'en'
    href: p.data.lang === 'es'
      ? `/blog/${p.id.replace(/^es\//, '')}`
      : `/en/blog/${p.id.replace(/^en\//, '')}`,
  }));
}
```
```astro
{alternates.map(a => <link rel="alternate" hreflang={a.lang} href={new URL(a.href, Astro.site)} />)}
<link rel="alternate" hreflang="x-default" href={new URL('/', Astro.site)} />
```
> El componente que pinta los meta tags vive en la skill `seo-aeo`. Esta skill solo provee los alternates.

## 6. Locale actual y links
```astro
---
import { getRelativeLocaleUrl } from 'astro:i18n';
const locale = Astro.currentLocale ?? 'es';   // 'es' | 'en'
const blogUrl = getRelativeLocaleUrl(locale, 'blog'); // '/blog' o '/en/blog'
---
<html lang={locale}>
```

## CHECKLIST antes de cerrar cualquier tarea de contenido
1. ¿Existe el archivo ES **y** el EN? (si falta uno, avisar)
2. ¿Comparten el mismo `translationKey`?
3. ¿Tienen el frontmatter con el **mismo shape** (todos los campos del schema)?
4. ¿`lang` correcto en cada uno?
5. ¿La página/ruta EN existe como espejo y está linkeada en el Nav (`src/i18n/routes.ts`)?
6. ¿Los hreflang apuntan a URLs absolutas con `Astro.site`?
