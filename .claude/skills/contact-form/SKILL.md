---
name: contact-form
description: >
  Implements the contact form and Calendly embed for the Mach static Astro site. Use whenever building
  or editing the contact page, wiring form submission, adding spam protection, handling form env vars, or
  embedding the Calendly scheduler. Triggers on "formulario", "contacto", "form", "Web3Forms", "Formspree",
  "honeypot", "spam", "Calendly", "agendar", "email a juan", or work on contacto.astro / contact.astro.
  Since Astro is static, the form must POST to an external service — never assume a backend exists.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Formulario de contacto + Calendly (Mach)

El sitio es **estático** → no hay backend propio. El form manda a un servicio externo que reenvía a **juan@machconsultinghr.com**. Recomendado: **Web3Forms** (gratis, sin backend). Alternativa: Formspree.

## Stack y versiones
- Astro 6.x estático · sin servidor · Web3Forms (default) · Calendly embed
- Env var pública: `PUBLIC_WEB3FORMS_KEY` (la access key se obtiene en web3forms.com y queda atada al email de destino)

## 1. Form con Web3Forms + honeypot + envío AJAX (sin recargar)
El destino (juan@) **no** va en el código: se configura al generar la access key en Web3Forms. El campo `botcheck` es el honeypot (oculto; si se llena, es bot). El submit es una isla mínima (`client:load`) solo en la página de contacto.
```astro
---
// src/pages/contacto.astro  (replicar en src/pages/en/contact.astro con textos EN)
const accessKey = import.meta.env.PUBLIC_WEB3FORMS_KEY;
---
<form id="contact-form" class="space-y-4">
  <input type="hidden" name="access_key" value={accessKey} />
  <input type="hidden" name="subject" value="Nuevo contacto desde machconsultinghr.com" />
  <input type="hidden" name="from_name" value="Web Mach" />

  <!-- Honeypot: oculto a humanos, los bots lo llenan -->
  <input type="checkbox" name="botcheck" class="hidden" style="display:none" tabindex="-1" autocomplete="off" />

  <input name="name" required placeholder="Nombre" class="w-full rounded-lg border p-3" />
  <input name="email" type="email" required placeholder="Email" class="w-full rounded-lg border p-3" />
  <textarea name="message" required placeholder="Mensaje" rows="4" class="w-full rounded-lg border p-3"></textarea>

  <button type="submit" class="rounded-lg bg-brand-700 px-6 py-3 font-medium text-white">Enviar</button>
  <p id="form-status" class="text-sm" aria-live="polite"></p>
</form>

<script>
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    status.textContent = 'Enviando…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) { form.reset(); status.textContent = '¡Gracias! Te contactamos pronto.'; }
      else { status.textContent = 'Hubo un error. Escribinos a juan@machconsultinghr.com.'; }
    } catch {
      status.textContent = 'Hubo un error. Escribinos a juan@machconsultinghr.com.';
    }
  });
</script>
```
> Este `<script>` inline en `.astro` es de los pocos casos donde una pizca de JS está justificada (interactividad real del form). Mantenerlo mínimo.

## 2. Env var
- Crear `.env` local: `PUBLIC_WEB3FORMS_KEY=xxxxxxxx`
- El prefijo `PUBLIC_` es obligatorio para que la key llegue al cliente en Astro.
- En Vercel: agregar la misma variable en *Project Settings → Environment Variables*.
- Si el proyecto usa `astro:env`, declararla como `client` + `string` en el schema de `env` (typed). Si no, `import.meta.env.PUBLIC_WEB3FORMS_KEY` alcanza.
- **Nunca** subir `.env` al repo (chequear `.gitignore`).

## 3. Alternativa: Formspree
Mismo patrón, cambia el endpoint y el honeypot:
- POST a `https://formspree.io/f/{FORM_ID}`
- Honeypot: campo de texto oculto llamado `_gotcha`.
- El destino se configura en el dashboard de Formspree.

## 4. Calendly embed (en la misma página de contacto)
Widget inline, además del botón de email. Cargar el script de Calendly y un div con `data-url`.
```astro
<!-- Bloque de Calendly en contacto.astro -->
<div class="calendly-inline-widget" data-url="https://calendly.com/USUARIO-MACH/intro" style="min-width:320px;height:700px"></div>
<script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
```
Reemplazar `USUARIO-MACH/intro` por el link real de Calendly de Mach. Para EN, mismo widget (Calendly maneja su propio idioma) o un link de evento distinto si existe.

## Antes de cerrar
- ¿Existe la versión ES (`contacto.astro`) **y** EN (`en/contact.astro`) con textos traducidos?
- ¿La access key viene de `PUBLIC_WEB3FORMS_KEY` (no hardcodeada) y está en Vercel?
- ¿El honeypot (`botcheck` / `_gotcha`) está oculto y presente?
- ¿El estado de envío (éxito/error) se muestra al usuario con `aria-live`?
- ¿El destino real (juan@) quedó configurado en el dashboard del servicio?
