"""Revisa el sitio: links internos, anclas, imágenes, ids repetidos y (con --externos) links a otros sitios.

Uso, desde la carpeta del sitio:  python _partes/verificar.py [--externos]
"""
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
paginas = {p: re.sub(r'<!--.*?-->', '', p.read_text(encoding='utf-8'), flags=re.S)
           for p in sorted([*RAIZ.glob('*.html'), *RAIZ.glob('organismos/*.html')])}
ids = {p.resolve(): re.findall(r'\sid="([^"]+)"', h) for p, h in paginas.items()}
errores, externos = [], {}

for p, h in paginas.items():
    nombre = p.relative_to(RAIZ).as_posix()
    for i in {i for i in ids[p.resolve()] if ids[p.resolve()].count(i) > 1}:
        errores.append(f'{nombre}: id repetido "{i}"')
    if '@@' in h or '{{' in h:
        errores.append(f'{nombre}: quedó una marca de plantilla sin completar')
    urls = re.findall(r'\s(?:href|src)="([^"]*)"', h)
    for ss in re.findall(r'\ssrcset="([^"]+)"', h):
        urls += [x.split()[0] for x in ss.split(',')]
    for u in map(unescape, urls):
        if u.startswith(('http://', 'https://')):
            if 'cundari.com.ar' not in u and 'wa.me' not in u:
                externos.setdefault(u, nombre)
            continue
        if u.startswith(('mailto:', 'tel:', 'data:', 'blob:')):
            continue
        ruta, _, ancla = u.partition('#')
        ruta = ruta.split('?')[0]
        destino = (p.parent / ruta).resolve() if ruta else p.resolve()
        if not destino.exists():
            errores.append(f'{nombre}: no existe {u}')
        elif ancla and destino in ids and ancla not in ids[destino]:
            errores.append(f'{nombre}: no existe el ancla {u}')


def probar(u):
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            return u, r.status
    except urllib.error.HTTPError as e:
        return u, e.code
    except Exception as e:
        return u, type(e).__name__


if '--externos' in sys.argv:
    with ThreadPoolExecutor(8) as pool:
        for u, estado in pool.map(probar, externos):
            if estado != 200:
                print(f'REVISAR A MANO [{estado}] {u} (en {externos[u]})')

sys.stdout.reconfigure(encoding="utf-8")
print('\n'.join(errores) if errores else f'Sin errores en {len(paginas)} páginas; {len(externos)} links externos.')
sys.exit(bool(errores))
