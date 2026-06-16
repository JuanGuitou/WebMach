---
name: deploy-migration
description: >
  Handles deployment to Vercel and the WordPress-to-Astro migration for the Mach site, focused on 301
  redirects so existing Google rankings are not lost. Use whenever mapping old URLs to new ones, writing
  redirects, configuring the Vercel adapter, or planning the DNS cutover. Triggers on "redirect", "301",
  "migracion", "WordPress", "URLs viejas", "deploy", "Vercel", "DNS", "dominio", "vercel.json", "indexado".
  The DNS switch is one-time, but the URL redirect map is touched repeatedly during the build.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Deploy + Migración (Mach)

GitHub → Vercel (push y publica solo). Lo delicado: el dominio hoy apunta al WordPress actual. Hay que (a) mapear URLs viejas → nuevas con **301**, y (b) mover el DNS a Vercel. Perder lo indexado es caro → los 301 son lo más importante.

## Stack y versiones
- Astro 6.x estático · `@astrojs/vercel` adapter · dominio `machconsultinghr.com`
- Bilingüe: las URLs viejas (probablemente todas ES sin prefijo) mapean a las nuevas ES (`/...`)

## 1. Adapter de Vercel
```bash
npx astro add vercel
```
```js
// astro.config.mjs
import vercel from '@astrojs/vercel';
export default defineConfig({
  site: 'https://machconsultinghr.com',
  adapter: vercel(),
});
```
El sitio sigue siendo estático; el adapter permite que Astro emita **301 reales** (no meta-refresh) a partir del config `redirects`.

## 2. Redirects 301 (lo recurrente)
Usar el config nativo `redirects` de Astro (con el adapter de Vercel se emiten como 301 de verdad). Es lo más limpio y framework-native.
```js
// astro.config.mjs
export default defineConfig({
  redirects: {
    // viejo WordPress  →  nuevo Astro
    '/quienes-somos': '/nosotros',
    '/servicios-de-reclutamiento': '/servicios',
    '/blog/2023/[slug]': '/blog/[slug]',   // patrón dinámico
    '/?p=123': '/blog/como-contratar-cto', // permalinks numéricos de WP
  },
});
```
Por defecto Astro usa **301 (Moved Permanently)**, que es lo que querés para preservar ranking. Si en algún caso necesitás otro código:
```js
'/oferta-vieja': { status: 302, destination: '/promociones' },
```

### Cómo armar el mapa de URLs (metodología)
1. Exportar la lista de URLs indexadas: Google Search Console (Páginas) + sitemap viejo de WP + `screaming frog`/`wget --spider` del sitio actual.
2. Para **cada** URL vieja, decidir su equivalente nueva. Si no hay equivalente, redirigir a la sección más cercana (no a la home — eso Google lo trata como soft-404).
3. Cuidar permalinks típicos de WP: `/?p=ID`, `/categoria/...`, `/YYYY/MM/slug/`, trailing slash.
4. Documentar el mapa en `references/url-map.csv` (viejo,nuevo) y mantenerlo como fuente de verdad.

## 3. Alternativa / extras: `vercel.json`
Para reglas que no encajen en `redirects` (headers, etc.) o si preferís manejarlas en Vercel:
```json
{
  "redirects": [
    { "source": "/quienes-somos", "destination": "/nosotros", "permanent": true }
  ]
}
```
`"permanent": true` = 301. No dupliques la misma regla en los dos lados; elegí uno (preferir el config de Astro).

## 4. Checklist de cutover de DNS (one-time, hacelo en orden)
> El DNS es setup único, pero hacerlo mal tira el sitio abajo. Seguir el orden:
1. **Antes de tocar DNS**: deploy a Vercel funcionando en la URL `*.vercel.app`. Probar todo ahí.
2. Verificar **todos** los 301 con `curl -I https://PREVIEW.vercel.app/quienes-somos` → debe dar `301` + `location` correcto.
3. En Vercel: *Project → Settings → Domains* → agregar `machconsultinghr.com` y `www`.
4. En el DNS del registrador: apuntar según indique Vercel (típicamente `A 76.76.21.21` para el apex y `CNAME` para `www`, **confirmar los valores que muestra Vercel**).
5. Esperar propagación; verificar con `dig machconsultinghr.com`.
6. Confirmar que el SSL de Vercel quedó emitido (automático).

## 5. Post-deploy (verificación)
- Reenviar el `sitemap-index.xml` nuevo en Google Search Console.
- Spot-check de 301: `curl -I` sobre 10–15 URLs viejas clave.
- Revisar que los hreflang resuelvan (skill `i18n-content`) y que no haya cadenas de redirect (vieja → intermedia → final).
- Monitorear "Páginas" en GSC los días siguientes para detectar 404 que falten mapear.

## Antes de cerrar
- ¿Toda URL vieja relevante tiene su 301 (sin mandar todo a la home)?
- ¿Los redirects son 301 (`permanent`) y verificados con `curl -I`?
- ¿El mapa quedó documentado en `references/url-map.csv`?
- ¿El deploy se probó en `*.vercel.app` **antes** de tocar el DNS?
