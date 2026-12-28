#!/usr/bin/env python3
"""Genera lexico-ar.json: palabras árabes vocalizadas de la app con su traducción.
El diccionario lo usa para mostrar la transliteración y para buscar por ella.
Volver a ejecutarlo desde la raíz del repositorio al añadir contenido árabe."""
import json, glob, re
HAR = re.compile('[\u064B-\u0652\u0670\u0640]')
AR = re.compile('[\u0600-\u06FF]')
out = {}
def add(t, g):
    if not t or not g or AR.search(g) or not AR.search(t): return
    for v in re.split(r'\s*[/،,؛]\s*', re.sub(r'\([^)]*\)', '', t)):
        v = re.sub(r'[.!؟?…«»:]', '', v).strip()
        if not v or re.search('[A-Za-z0-9]', v) or len(v.split()) > 3 or len(HAR.sub('', v)) < 2: continue
        # Sin la vocal final de caso (الصّورَةُ → الصّورَة); la acusativa -an se conserva
        v = re.sub('[\u064C\u064D\u064F\u0650]$', '', v) if not v.endswith('\u0651') else v
        g2 = re.sub(r'\s+', ' ', g).strip()
        e = out.setdefault(HAR.sub('', v), {})
        e.setdefault(v, g2)
def walk(o):
    if isinstance(o, dict):
        if o.get('type') == 'match':
            for p in o['pairs']:
                add(*(p if AR.search(p[0]) else p[::-1])[:2])
        if isinstance(o.get('word'), list) and len(o['word']) == 2 and isinstance(o['word'][0], str): add(*o['word'])
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
for f in sorted(glob.glob('lecciones/ar-*.json')) : walk(json.load(open(f, encoding='utf8')))
bx = open('basicos.js', encoding='utf8').read()
bx = bx[bx.index('const BX_AR = {'):]
bx = bx[:bx.index('const BX_', bx.index('const BX_AR_PAIS') + 10)] if 'const BX_' in bx[bx.index('const BX_AR_PAIS') + 10:] else bx
for a, g in re.findall(r"\['([\u0600-\u06FF ]+)', '[^'\u0600-\u06FF]+', '([^'\u0600-\u06FF]+)'", bx): add(a, g)
j = json.load(open('juegos/ar.json', encoding='utf8'))
for ths in j['themes'].values():
    for t in ths:
        for w in t['words']: add(w[0], w[1])
for f in sorted(glob.glob('casos-ar/ar-*.json')):
    d = json.load(open(f, encoding='utf8')); walk(d['scenes'])
    for a, g in d['rewards'].get('vocab', []): add(a, g)
    for x in d.get('glossary', []):
        if HAR.search(x[0]): add(x[0], x[1])
rows = []
for vs in out.values():
    best = {}
    for v, g in vs.items():
        k = HAR.sub('', v); m = len(HAR.findall(v))
        same = next((b for b in best if best[b][0] == g), None)
        if same and len(HAR.findall(same)) < m: best.pop(same); same = None
        if not same: best[v] = (g, m)
    rows += [[v, g] for v, (g, _) in best.items()]
rows.sort(key=lambda r: HAR.sub('', r[0]))
json.dump(rows, open('lexico-ar.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(rows), 'palabras')
