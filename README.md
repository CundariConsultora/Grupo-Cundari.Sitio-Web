# Grupo Cundari

Este es el repositorio vigente del sitio. El anterior, `MauroCundariDLC/Web-Consultora`, queda como archivo.

Sitio institucional de **Grupo Cundari**, especialistas en habilitaciones y trámites de seguridad privada en Argentina.

HTML + CSS estático, sin frameworks ni build step. Se publica tal cual en GitHub Pages.

## Cómo verlo localmente

```bash
python _partes/servir.py
# abrir http://localhost:3000
```

## Estructura

```
Grupo-Cundari.Sitio-Web/
├── index.html                Home
├── organismos/               caba, pba, renar, pna, proteccion-datos
├── capacitacion.html         Servicio
├── desuscribir.html          Formulario para dejar un servicio
├── _ocultas/                 Páginas armadas sin publicar (cobertura nacional)
├── diagnostico.html          Herramienta: ¿Qué habilitaciones necesito?
├── enlaces.html              Links oficiales por organismo
├── _landing/                 "Próximamente" que muestra cundari.com.ar en Ferozo hasta el lanzamiento
├── _partes/                  Header y footer compartidos, scripts (no se publica)
├── calendario.html           Herramienta: vencimientos con fuente oficial
├── aranceles.html            Tablas + calculadora de aranceles
├── guia-vigilador.html       Guía para postulantes (para compartir)
├── novedades.html            Novedades + suscripción al boletín
├── quienes-somos.html · faq.html · privacidad.html
├── login.html                Portal (no habilitado) + vista de ejemplo del semáforo
├── opinion.html              Opinión de clientes, se comparte por link (noindex)
├── baja.html                 Baja de comunicaciones (noindex)
├── feed.xml                  RSS de novedades
├── assets/
│   ├── css/style.css         Tokens + componentes + páginas
│   ├── js/main.js            Navegación, formularios, pestañas, fechas, compartir
│   ├── js/datos.js           UT y fechas: lo único a editar cada trimestre
│   ├── js/valores.js         Muestra datos.js en las páginas
│   ├── js/diagnostico.js     Lógica del diagnóstico
│   ├── js/calculadora.js     Lógica de la calculadora
│   ├── img/                  Logos, fotos (.webp 480/960), og-cundari.jpg
│   └── downloads/            Guía PDF de CABA
├── site.webmanifest · sitemap.xml · robots.txt
```

## Mantenimiento periódico

| Qué | Dónde | Cuándo |
|---|---|---|
| Valor de la Unidad Tarifaria | `assets/js/datos.js` (único lugar) | Cada trimestre. Con `valor: null` el sitio muestra "En revisión" |
| Tasas de PBA | `aranceles.html`, `index.html`, `organismos/pba.html` | Cuando salga una resolución |
| Fechas límite nuevas | `assets/js/datos.js` (el .ics se genera solo) | Cuando un organismo publique un aviso |
| Sello "Contenido actualizado" | Cabecera de cada página de servicio, FAQ, aranceles, calendario | Al verificar el contenido contra la fuente oficial |
| Novedades | `novedades.html` **y** `feed.xml` | Con cada novedad |

El calendario calcula solo "Faltan N días" y pasa las fechas vencidas a "Fechas ya cumplidas".

## Sistema de diseño (resumen)

Todo está definido como variables al inicio de `assets/css/style.css`.

| Token | Valor | Uso |
|---|---|---|
| `--brand-deep` | `#1D4A5D` | Color principal: títulos y enlaces |
| `--brand-dark` | `#122E39` | Fondos oscuros |
| `--brand-aqua` | `#3B8EA5` | Acentos, íconos y foco |
| `--brand-copper` | `#9C5A36` | Botón primario y detalles |
| `--ink` | `#243B45` | Texto principal |

- **Tipografía:** Montserrat (400/500/600/700/800), escala de 7 pasos (`--fs-xs` a `--fs-2xl`).
- **Espaciado:** escala de 4px (`--sp-1` a `--sp-9`). **Radios:** 4 / 8 / 12px. **Sombras:** 3 niveles.
- **Breakpoints:** 600 / 900 / 1200px, mobile-first.
- **Botones:** `.btn` + `--primary` (cobre), `--secondary` (azul petróleo), `--tertiary` (contorno), `--on-dark`.
- **Accesibilidad:** todos los pares de color cumplen WCAG 2.1 AA; foco visible en todo; respeta `prefers-reduced-motion`.

## Editar header o footer

Editá `_partes/header.html` o `_partes/footer.html` y corré `python _partes/sincronizar.py`: copia el cambio en las 21 páginas.

## Revisar antes de publicar

`python _partes/verificar.py --externos` controla links internos, anclas, imágenes y links oficiales.

## Íconos

SVG embebidos en el HTML (sin Font Awesome):
- [Lucide](https://lucide.dev) — licencia ISC.
- [Simple Icons](https://simpleicons.org) (logo de WhatsApp) — CC0.

## Formularios

Contacto, baja y desuscripción de servicios se envían por [Web3Forms](https://web3forms.com). La lógica está en `main.js` (formularios con el atributo `data-web3forms`). El formulario de opinión (`opinion.html`) guarda además una copia en una planilla de Google, a través de un Google Form (atributos `data-planilla` y `data-planilla-campos`). El formulario de contacto acepta `?tramite=caba|pba|renar|pna|proteccion-datos|capacitacion|otras` para preseleccionar el trámite.

## Pendientes / a confirmar

- [ ] **Testimonios:** los tres de la portada son de ejemplo. Reemplazarlos por reales y autorizados.
- [ ] **Casos resueltos:** la sección está lista pero comentada en `index.html` (buscar `CASOS RESUELTOS`). Completar con casos reales y descomentar.
- [ ] **Política de privacidad:** completa desde el 1/1/2027 (razón social, CUIT y 2 años de conservación, definidos por Mauro). Sin revisión de asesoría legal.
- [ ] **Unidad Tarifaria del 1.er trimestre 2027:** cargarla en `assets/js/datos.js` cuando se publique.
- [ ] **Dictámenes técnicos:** falta toda la descripción del servicio (hoy muestra un aviso).
- [ ] **Capacitación:** modalidad, sedes y aranceles de los cursos.
- [ ] **Cobertura nacional:** oculta en `_ocultas/`. Para publicarla: moverla a la raíz, enlazarla en `_partes/header.html` y sumarla a `sitemap.xml`.
- [ ] **Boletín mensual:** las suscripciones llegan por mail vía Web3Forms. Hay que armar la lista y enviar el boletín (por ejemplo, con Mailchimp o Brevo).
- [ ] **Semáforo del portal:** hoy es una vista de ejemplo. Para datos reales hace falta un backend con autenticación.
- [ ] **Dominio:** no hay archivo `CNAME`; el canonical y el sitemap apuntan a `cundari.com.ar`.

## Publicar (GitHub Pages)

Settings → Pages → rama `main`, carpeta `/ (root)`.
