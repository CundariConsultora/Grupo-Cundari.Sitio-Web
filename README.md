# Web-Consultora — CUNDARI Consultoría & Gestión

Landing page de **CUNDARI Consultoría & Gestión**, especialistas en asesoramiento y gestión de seguridad privada en Argentina.

## Estructura del proyecto

```
Web-Consultora/
├── index.html              # Página principal
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos del sitio
│   └── img/
│       ├── logo-completo.png          # Isotipo + "CUNDARI" + leyenda
│       ├── isotipo.png                # Solo el isotipo (C+G)
│       ├── logo-leyenda-completa.png  # Isotipo + CUNDARI apilado (usado en el footer)
│       ├── leyenda.png                # Solo el texto "Consultoría & Gestión"
│       └── leyenda-alt.png            # Variante de la leyenda
└── README.md
```

## Cómo verlo localmente

No requiere instalación ni build. Alcanza con abrir `index.html` en el navegador, o levantar un servidor simple:

```bash
python3 -m http.server 8000
# luego abrir http://localhost:8000
```

## Stack

- HTML5 + CSS3 (sin frameworks ni dependencias de build)
- [Font Awesome 6](https://fontawesome.com/) vía CDN (íconos)
- Google Fonts: **Poppins** (títulos y marca) e **Inter** (texto de lectura)

## Paleta de colores (extraída del logo real)

| Color | Hex | Uso |
|---|---|---|
| Índigo (primary-dark) | `#282276` | Header oscuro, footer, degradados |
| Celeste (primary) | `#0093D9` | Acentos, degradados, hover |
| Dorado (accent) | `#E8A33D` | Botones CTA, complementario del azul |
| Negro cálido (text-primary) | `#1F1A17` | Texto principal |

## Pendientes / a personalizar

- [ ] Reemplazar el email y teléfono de contacto (actualmente son placeholders: `info@cundari.com.ar`, `+54 11 0000-0000`)
- [ ] Conectar los botones de CTA a un formulario real o a WhatsApp/mailto
- [ ] Revisar textos de los testimonios (son de ejemplo)
- [ ] Agregar dominio propio y favicon

## Publicar en GitHub

Desde esta misma carpeta:

```bash
git init
git add .
git commit -m "Primera versión de la landing de CUNDARI"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/Web-Consultora.git
git push -u origin main
```

(Si el repositorio en GitHub todavía no existe, crealo primero desde github.com → **New repository** → nombre `Web-Consultora`, sin agregar README/gitignore desde la web para evitar conflictos con el push inicial.)

## Publicar el sitio (GitHub Pages, gratis)

1. En el repo de GitHub, andá a **Settings → Pages**.
2. En "Source" elegí la rama `main` y la carpeta `/ (root)`.
3. Guardá. En un par de minutos el sitio queda publicado en `https://<tu-usuario>.github.io/Web-Consultora/`.

## Editar en Antigravity

Una vez clonado el repo, abrilo directamente como carpeta de proyecto en Antigravity. Al ser HTML/CSS plano sin build, los cambios se ven recargando el navegador — no hace falta ningún paso de compilación.
