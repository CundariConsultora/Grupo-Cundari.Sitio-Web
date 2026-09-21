# Web-Consultora — CUNDARI Consultoría & Gestión

Sitio institucional de **CUNDARI Consultoría & Gestión**, especialistas en habilitaciones y trámites de seguridad privada en Argentina.

HTML + CSS estático, sin frameworks ni build step. Se publica tal cual en GitHub Pages.

## Cómo verlo localmente

```bash
python -m http.server 8001
# abrir http://localhost:8001
```

## Estructura

```
Web-Consultora/
├── index.html                Home
├── organismos/               caba, pba, renar, pna, psa, proteccion-datos
├── capacitacion.html         Servicio
├── cobertura-nacional.html   Servicio: habilitación por provincia
├── dictamenes-tecnicos.html  Servicio (contenido a completar)
├── diagnostico.html          Herramienta: ¿Qué habilitaciones necesito?
├── calendario.html           Herramienta: vencimientos con fuente oficial
├── aranceles.html            Tablas + calculadora de aranceles
├── guia-vigilador.html       Guía para postulantes (para compartir)
├── novedades.html            Novedades + suscripción al boletín
├── quienes-somos.html · faq.html · privacidad.html (BORRADOR)
├── login.html                Portal (no habilitado) + vista de ejemplo del semáforo
├── baja.html                 Baja de comunicaciones (noindex)
├── feed.xml                  RSS de novedades
├── assets/
│   ├── css/style.css         Tokens + componentes + páginas
│   ├── js/main.js            Navegación, formularios, pestañas, fechas, compartir
│   ├── js/diagnostico.js     Lógica del diagnóstico
│   ├── js/calculadora.js     Lógica de la calculadora
│   ├── img/                  Logos, fotos (.webp 480/960), og-cundari.jpg
│   └── downloads/            Guía PDF de CABA, calendario-cundari.ics
├── site.webmanifest · sitemap.xml · robots.txt
```

## Mantenimiento periódico

| Qué | Dónde | Cuándo |
|---|---|---|
| Valor de la Unidad Tarifaria | `aranceles.html`: tabla **y** `<option>` de la calculadora | Cada trimestre |
| Fechas límite nuevas | `calendario.html` (lista de fechas) y `assets/downloads/calendario-cundari.ics` | Cuando un organismo publique un aviso |
| Sello "Contenido actualizado" | Cabecera de cada página de servicio, FAQ, aranceles, calendario | Al verificar el contenido contra la fuente oficial |
| Novedades | `novedades.html` **y** `feed.xml` | Con cada novedad |

El calendario calcula solo "Faltan N días" y pasa las fechas vencidas a "Fechas ya cumplidas".

## Sistema de diseño (resumen)

Todo está definido como variables al inicio de `assets/css/style.css`.

| Token | Valor | Uso |
|---|---|---|
| `--indigo` | `#282276` | Color principal: títulos, fondos de encabezado |
| `--indigo-deep` | `#1B1852` | Footer |
| `--celeste` | `#0093D9` | Íconos, bordes, foco. **No** para texto chico (no llega a 4,5:1) |
| `--link` | `#0072A8` | Celeste oscurecido para links de texto (5,3:1) |
| `--gold` | `#E8A33D` | **Solo** el botón primario (CTA) |
| `--ink` | `#1F1A17` | Texto principal |

- **Tipografía:** solo Poppins (400/500/600), escala de 7 pasos (`--fs-xs` a `--fs-2xl`).
- **Espaciado:** escala de 4px (`--sp-1` a `--sp-9`). **Radios:** 4 / 8 / 12px. **Sombras:** 3 niveles.
- **Breakpoints:** 600 / 900 / 1200px, mobile-first.
- **Botones:** `.btn` + `--primary` (dorado), `--secondary` (índigo), `--tertiary` (contorno), `--on-dark`.
- **Accesibilidad:** todos los pares de color cumplen WCAG 2.1 AA; foco visible en todo; respeta `prefers-reduced-motion`.

## Editar header o footer

El header y el footer están repetidos, idénticos, en las 13 páginas (no hay includes sin build step). Si cambiás uno, replicá el cambio en todas. En las páginas de `organismos/` las rutas llevan el prefijo `../`.

## Íconos

SVG embebidos en el HTML (sin Font Awesome):
- [Lucide](https://lucide.dev) — licencia ISC.
- [Simple Icons](https://simpleicons.org) (logo de WhatsApp) — CC0.

## Formularios

Contacto y baja se envían por [Web3Forms](https://web3forms.com). La lógica está en `main.js` (formularios con el atributo `data-web3forms`). El formulario de contacto acepta `?tramite=caba|pba|renar|pna|proteccion-datos|capacitacion` para preseleccionar el trámite.

## Pendientes / a confirmar

- [ ] **Testimonios:** los tres actuales son de ejemplo. Reemplazar por comentarios reales, con autorización.
- [ ] **Casos resueltos:** la sección está lista pero comentada en `index.html` (buscar `CASOS RESUELTOS`). Completar con casos reales y descomentar.
- [ ] **Política de privacidad:** borrador. Validar con asesoría legal; completar razón social, CUIT y plazo de conservación.
- [ ] **Unidad Tarifaria CABA del 3er trimestre 2026:** falta el valor (tabla y calculadora).
- [ ] **Dictámenes técnicos:** falta toda la descripción del servicio (hoy muestra un aviso).
- [ ] **PSA:** requisitos detallados para personas físicas y jurídicas (hoy remite a la página oficial).
- [ ] **Capacitación:** modalidad, sedes y aranceles de los cursos.
- [ ] **Cobertura nacional:** organismo de control y requisitos de las 22 provincias marcadas "A confirmar". El brief menciona 26 jurisdicciones; el país tiene 24 (23 provincias + CABA): confirmar qué incluye ese número.
- [ ] **Boletín mensual:** las suscripciones llegan por mail vía Web3Forms. Hay que armar la lista y enviar el boletín (por ejemplo, con Mailchimp o Brevo).
- [ ] **Semáforo del portal:** hoy es una vista de ejemplo. Para datos reales hace falta un backend con autenticación.
- [ ] **Dominio:** no hay archivo `CNAME`; el canonical y el sitemap apuntan a `cundari.com.ar`.

## Publicar (GitHub Pages)

Settings → Pages → rama `main`, carpeta `/ (root)`.
