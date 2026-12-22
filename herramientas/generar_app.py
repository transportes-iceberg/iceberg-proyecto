#!/usr/bin/env python3
"""Genera sw.js (app sin señal) con la lista de archivos de la Academia y su huella.
Ejecutar después de cada cambio:  python3 herramientas/generar_app.py
"""
import hashlib, json, os, re, datetime
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARPETAS = ['assets', 'img', 'app', 'modulo1', 'modulo2', 'modulo3', 'plan-padrino', 'formacion-continua', 'panel']
EXT = ('.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.mp4', '.mp3', '.webm', '.webmanifest', '.json', '.woff2', '.pdf')
files = {}
def agregar(rel):
    with open(os.path.join(R, rel), 'rb') as f: files[rel] = hashlib.sha1(f.read()).hexdigest()[:10]
agregar('index.html')
for c in CARPETAS:
    for d, _, fs in os.walk(os.path.join(R, c)):
        for f in fs:
            if f.lower().endswith(EXT):
                agregar(os.path.relpath(os.path.join(d, f), R).replace(os.sep, '/'))
huella = hashlib.sha1(json.dumps(files, sort_keys=True).encode()).hexdigest()[:6]
version = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-5))).strftime('%Y-%m-%d') + '-' + huella
tpl = open(os.path.join(R, 'herramientas', 'sw_plantilla.js'), encoding='utf-8').read()
out = tpl.replace('__VERSION__', version).replace('__FILES__', json.dumps(files, sort_keys=True, indent=0))
open(os.path.join(R, 'sw.js'), 'w', encoding='utf-8').write(out)
# etiquetas de app instalable en cada página
n = 0
for rel in [k for k in files if k.endswith('.html')]:
    p = os.path.join(R, rel); s = open(p, encoding='utf-8').read()
    if 'app/manifest.webmanifest' in s: continue
    up = '../' * rel.count('/')
    tags = (f'<link rel="manifest" href="{up}app/manifest.webmanifest">\n<link rel="apple-touch-icon" href="{up}app/apple-touch-icon.png">\n'
            '<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-title" content="Academia Iceberg">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">\n')
    s = s.replace('</head>', tags + '</head>', 1); open(p, 'w', encoding='utf-8').write(s); n += 1
tam = sum(os.path.getsize(os.path.join(R, k)) for k in files)
print(f'versión {version} · {len(files)} archivos · {tam/1e6:.1f} MB · etiquetas agregadas en {n} páginas')
sin_nav = [k for k in files if k.endswith('.html') and 'assets/nav.js' not in open(os.path.join(R, k), encoding='utf-8').read()]
if sin_nav: print('OJO, páginas sin nav.js:', sin_nav)
