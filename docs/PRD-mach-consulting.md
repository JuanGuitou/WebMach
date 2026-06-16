# PRD — Rediseño del sitio web de Mach Consulting

**Versión:** 1.0
**Fecha:** Junio 2026
**Autor:** Juan (Mach Consulting) + Claude
**Estado:** Borrador — con decisiones pendientes marcadas como `[A DEFINIR]`

---

## 1. Resumen

Rediseño completo del sitio `machconsultinghr.com`, migrando de WordPress a un stack moderno (Astro), con el objetivo de **aumentar la conversión** (llamadas agendadas) y posicionar a Mach como una agencia boutique de headhunting diferenciada, optimizada para buscadores tradicionales (SEO) y motores de respuesta con IA (AEO).

El sitio es bilingüe (español por defecto + inglés) y apunta a empresas de LATAM y Estados Unidos que necesitan cubrir roles estratégicos.

---

## 2. Objetivos y métricas de éxito

### Objetivo primario
Que más empresas **agenden una llamada** vía Calendly.

### Objetivo secundario
Que completen el **formulario de contacto** cuando no estén listas para agendar.

### Métricas de éxito
- Tasa de conversión visitante → llamada agendada (medir desde el día 1 con analítica).
- Tasa de conversión visitante → formulario enviado.
- Posicionamiento orgánico para keywords objetivo (ES/EN).
- Aparición/citación en respuestas de motores de IA (ChatGPT, Perplexity, Google AI).
- Core Web Vitals en verde (LCP, CLS, INP).

### Baseline
`[A DEFINIR]` — Hoy no hay analítica. Se instala desde el lanzamiento para establecer línea de base.

---

## 3. Audiencia

**Audiencia única: empresas que contratan.** Founders, Heads of People, hiring managers de startups y empresas en crecimiento.

- Mach hace **headhunting**, no publica vacantes → **no hay sección de candidatos**.
- Todo el recorrido del sitio está diseñado para el que contrata y paga.
- Mercados: LATAM + Estados Unidos.

---

## 4. Posicionamiento y mensaje

### Diferencial central
**"Headhunting con piel en el juego."** Mach combina tres activos poco comunes juntos:

1. **Founder-led:** Juan no es recruiter de carrera; es fundador (en Talent Acquisition y en consumo masivo). Entiende el dolor de contratar arriesgando plata propia.
2. **Modelo sin riesgo:** success-based, sin retainer, garantía de 3 meses, off-limits de 1 año. Incentivos alineados con el resultado del cliente.
3. **Track record de elite:** experiencia en proyectos de alta complejidad con marcas reconocidas `[A DEFINIR: nombres con permiso de publicar]`.

### Mensaje
No vender "boutique de talent acquisition" (categoría genérica). Vender: alineación de incentivos + empatía de operador + nombres pesados como prueba.

---

## 5. Alcance — mapa del sitio

| Página | Propósito | Prioridad |
|---|---|---|
| Home | Motor de conversión | P0 |
| Modelo / Cómo trabajamos | Vende el diferencial (success-based, garantías) | P0 |
| Verticales — Business | SEO para roles de negocio | P0 |
| Verticales — Tech | SEO para roles tech | P0 |
| Casos / Clientes | Prueba (logos, métricas, casos) | P1 |
| Sobre Mach | Historia founder-led | P1 |
| Contacto | Calendly embebido + formulario | P0 |
| Blog / Insights | Motor de SEO/AEO a largo plazo | P1 |

Todas las páginas en ES (default) y EN.

---

## 6. Estructura de la home

Orden de secciones (scroll de arriba hacia abajo):

1. **Hero** — posicionamiento founder-led + CTA primaria (Agendá una llamada → Calendly).
2. **Barra de confianza** — logos de clientes.
3. **El problema** — por qué las agencias tradicionales fallan (retainer, no entregan).
4. **Modelo sin riesgo** — 4 cards: success-based, sin retainer, garantía 3 meses, off-limits 1 año.
5. **Métricas** — time-to-hire, time-to-present, seniority, países.
6. **Verticales** — Business + Tech (links a sus páginas).
7. **Founder-led** — historia de Juan + foto + diferencial.
8. **Testimonios** — placeholder hasta tener reales.
9. **Cómo trabajamos** — proceso en pasos.
10. **FAQ** — preguntas con schema FAQPage (motor de AEO).
11. **CTA final** — Calendly + formulario de contacto.
12. **Footer** — bilingüe, contacto, LinkedIn.

---

## 7. Requisitos de contenido

- Todo el contenido editable en archivos Markdown (Content Collections) sin tocar el diseño.
- **Métricas reales** `[A DEFINIR]`: time-to-hire, time-to-present, seniority, países. (Placeholders hasta tenerlas.)
- **Logos de clientes** `[A DEFINIR]`: archivos + permiso de publicación.
- **Testimonios** `[A DEFINIR]`: 2-3 reales. Placeholder neutro hasta entonces — no se inventan citas atribuidas a personas reales.
- **Foto de Juan** `[A DEFINIR]`: retrato real para la sección founder-led. Marco con estilo de marca hasta tenerla.
- **Nombres de clientes destacados** `[A DEFINIR]`: confirmar cuáles se pueden nombrar públicamente.

---

## 8. Requisitos de SEO

- Meta title + description únicos por página e idioma.
- Open Graph + Twitter Card por página (con OG image de marca).
- Tags `canonical` + `hreflang` para ES/EN.
- `sitemap.xml` y `robots.txt` generados automáticamente.
- Jerarquía semántica de headings (un solo H1 por página).
- Imágenes optimizadas (formato moderno, lazy loading, alt descriptivos).
- Core Web Vitals en verde (Astro envía ~0 JS por defecto).
- URLs limpias y descriptivas.
- **Google Search Console** configurado + sitemap enviado.
- **Keywords objetivo** `[A DEFINIR]` — propuesta inicial por vertical y mercado, a validar.

---

## 9. Requisitos de AEO (Answer Engine Optimization)

- **Datos estructurados JSON-LD:** `Organization`, `ProfessionalService`, `FAQPage`, `Person` (Juan), `Article` (posts del blog).
- **FAQ con respuestas cortas y auto-contenidas** (citables por LLMs).
- **robots.txt** permitiendo crawlers de IA (GPTBot, PerplexityBot, ClaudeBot, etc.).
- Archivo `llms.txt` opcional con resumen de la empresa para modelos.
- Contenido de blog estructurado como respuestas a preguntas reales del buyer.

> Nota de expectativas: el rediseño da la **base técnica** para SEO/AEO. El ranking real se construye con contenido sostenido + autoridad de dominio en el tiempo. Es juego largo.

---

## 10. Requisitos técnicos

| Área | Decisión | Estado |
|---|---|---|
| Framework | Astro + TypeScript | Confirmado |
| Estilos | Tailwind CSS | Confirmado |
| Contenido | Content Collections (Markdown) | Confirmado |
| i18n | Routing nativo Astro, ES default + `/en/` | Confirmado |
| Formulario | Web3Forms o Formspree → juan@machconsultinghr.com | `[A DEFINIR]` (default recomendado) |
| Calendly | Embebido en Contacto + botones en CTAs (`calendly.com/machconsulting/30min`) | Confirmado |
| Analítica | Cookieless (Vercel Analytics o Plausible) — sin banner de cookies | `[A DEFINIR]` (default recomendado) |
| Hosting | Vercel | Confirmado |
| Repositorio | GitHub → deploy automático en push | Confirmado |
| Fonts | Auto-hospedadas en producción | Confirmado |
| Dominio/DNS | machconsultinghr.com → migrar a Vercel | `[A DEFINIR: registrar/host actual + acceso]` |

---

## 11. Dirección de diseño

- **Tema:** oscuro premium, mucho aire negativo.
- **Paleta:** fondos casi negros (`#070A0E`) + degradé de marca verde-teal → azul (`#18B093 → #1593AB → #1E63A6`), tomado del logo. **Confirmado por el cliente.**
- **Tipografías (preview):** Bricolage Grotesque (titulares) + Hanken Grotesk (texto). Ajustables.
- **Logo:** isologo + logotipo "Mach Consulting". Fondo negro convertido a transparente. `[A DEFINIR: versión SVG]`.
- **Sin fotos de stock de recruiting.** La credibilidad la dan logos, métricas y prueba.
- **Motivo gráfico:** geometría del isologo (M en círculo, líneas finas) como elemento recurrente de fondo.
- Animaciones sutiles de entrada (staggered fade-up), micro-interacciones en hover.

---

## 12. Internacionalización

- Español como idioma por defecto en la raíz (`/`).
- Inglés en `/en/`.
- Selector de idioma en nav y footer.
- Contenido duplicado por idioma en sus carpetas.
- `hreflang` correcto en cada página.

---

## 13. Migración

1. Obtener acceso al DNS actual `[A DEFINIR]`.
2. Inventariar todas las URLs del sitio WordPress actual `[A DEFINIR: lista o sitemap.xml]`.
3. Mapear URLs viejas → nuevas con **redirects 301** para preservar SEO.
4. Apuntar DNS a Vercel.
5. Verificar en Search Console que no haya errores de rastreo post-migración.

> La migración de DNS y los redirects son lo único que **bloquea producción** y requieren los datos pendientes. El desarrollo y diseño pueden avanzar sin ellos.

---

## 14. Fuera de alcance (v1)

- Sección o portal de candidatos.
- Sistema de carga de vacantes.
- Login / área privada de clientes.
- Integración con CRM (a evaluar en v2 según destino de leads).
- Multi-idioma más allá de ES/EN.

---

## 15. Fases del proyecto

| Fase | Entregable | Estado |
|---|---|---|
| 1 | Discovery + challenge | ✅ Completo |
| 2 | Dirección visual + estructura + preview | ✅ Completo |
| 3 | PRD | ✅ Este documento |
| 4 | Skills para Claude Code | ⏳ Siguiente |
| 5 | Desarrollo del código | ⏳ Pendiente |
| — | Carga de contenido real (métricas, logos, foto, testimonios) | ⏳ En paralelo |
| — | Migración DNS + redirects 301 | ⏳ Pre-producción |

---

## 16. Decisiones pendientes (checklist)

- [ ] Nombres de clientes con permiso de publicar
- [ ] Métricas reales (time-to-hire, time-to-present, seniority, países)
- [ ] Logos de clientes (archivos + permiso)
- [ ] 2-3 testimonios reales
- [ ] Foto retrato de Juan
- [ ] Logo en SVG
- [ ] Registrar/host del dominio + acceso al DNS
- [ ] Lista de URLs actuales (para redirects 301)
- [ ] Servicio de formulario o CRM destino
- [ ] Analítica: cookieless vs GA4
- [ ] Keywords objetivo validadas (ES/EN)

---

## 17. Criterios de aceptación

- El sitio carga en menos de 2.5s (LCP) en conexión móvil promedio.
- Todas las páginas existen en ES y EN con hreflang correcto.
- El botón "Agendá una llamada" abre el Calendly correcto desde cada CTA.
- El formulario envía correctamente a la casilla destino y bloquea spam.
- JSON-LD válido (verificado con Rich Results Test de Google).
- Sitemap + robots.txt accesibles y correctos.
- Logo nítido en todos los tamaños y dispositivos.
- Responsive impecable en mobile, tablet y desktop.
- Search Console sin errores de rastreo tras la migración.
