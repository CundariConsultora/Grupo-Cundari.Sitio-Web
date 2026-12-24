"""Copia _partes/header.html y _partes/footer.html en todas las páginas.

Uso, desde la carpeta del sitio:  python _partes/sincronizar.py
Editá solo los archivos de _partes; esta carpeta no se publica en GitHub Pages.
"""
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PARTES = {p: (RAIZ / '_partes' / f'{p}.html').read_text(encoding='utf-8').strip() for p in ('header', 'footer')}
PATRONES = {
    'header': re.compile(r'<header class="site-header">.*?</header>', re.S),
    'footer': re.compile(r'<footer class="site-footer">.*?</footer>', re.S),
}


def preparar(parte, base, propia):
    html = PARTES[parte].replace('{{base}}', base)
    if parte == 'header':
        html = html.replace(f'href="{base}{propia}"', f'href="{base}{propia}" aria-current="page"')
        # El logo lleva al inicio: no se marca como página actual
        html = html.replace('class="brand" href="index.html" aria-current="page"', 'class="brand" href="index.html"')
        # Marca el grupo del menú que contiene la página actual
        def grupo(m):
            return m[0].replace('class="site-nav__toggle"', 'class="site-nav__toggle is-current"') if 'aria-current' in m[0] else m[0]
        html = re.sub(r'<button class="site-nav__toggle".*?</ul>', grupo, html, flags=re.S)
    return html


for ruta in sorted([*RAIZ.glob('*.html'), *RAIZ.glob('organismos/*.html')]):
    propia = ruta.relative_to(RAIZ).as_posix()
    base = '../' if '/' in propia else ''
    antes = texto = ruta.read_text(encoding='utf-8')
    for parte, patron in PATRONES.items():
        nuevo = preparar(parte, base, propia)
        texto, n = patron.subn(lambda _: nuevo, texto)
        if n != 1:
            print(f'ATENCIÓN {propia}: se esperaba 1 {parte}, hay {n}')
    if texto != antes:
        ruta.write_text(texto, encoding='utf-8', newline='\n')
        print('actualizada', propia)
