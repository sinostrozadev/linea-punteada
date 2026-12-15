# Compacta la descripción de un json de bandeja a <= 4800 bytes sin perder créditos de licencia.
# uso: python3 salida/tmp/compactar-desc.py <bandeja.json> ["línea extra al final"]
import json, re, sys
p = sys.argv[1]; extra = sys.argv[2] if len(sys.argv) > 2 else ''
d = json.load(open(p)); P = d['descripcion'].split('\n\n')
es_cred = lambda b: bool(re.match(r'\s*(Imágenes|Fotos|Videos y fotos|Fotos y videos)', b))
otros = [b for b in P if not es_cred(b) and not b.startswith('Otras imágenes de dominio')]
items, vistos = [], set()
for b in P:
    if es_cred(b):
        for l in b.split('\n'):
            if l.startswith('- ') and l not in vistos: vistos.add(l); items.append(l)
pd = [l for l in items if re.search(r'Public domain|dominio público|CC0|No restrictions', l, re.I)]
cc = [re.sub(r' \(https://creativecommons\.org/[^)]*\)', '', l).replace(' · Wikimedia Commons ·', ' ·') for l in items if l not in pd]
def tit(l, n): return l[2:].split(' · ')[0][:n].rstrip()
def armar(cc, n):
    pdt = []; [pdt.append(tit(l, n)) for l in pd if tit(l, n) not in pdt]
    cred = []
    if cc: cred.append('Fotos y videos con licencia (Wikimedia Commons):\n' + '\n'.join(cc))
    if pdt: cred.append('Otras imágenes de dominio público (Wikimedia Commons): ' + '; '.join(pdt) + '.')
    final = otros[:-1] + cred + [otros[-1]] if otros else cred
    if extra: final.append(extra)
    return '\n\n'.join(final)
s = armar(cc, 60)
if len(s.encode()) > 4800: s = armar(cc, 36)
open(p.replace('.json','.creditos-cc.txt'),'w').write('Créditos completos de las fotos y videos con licencia CC (Wikimedia Commons):\n' + '\n'.join(cc) + '\n')
if len(s.encode()) > 4800:  # sin URL en los CC (queda título · autor · licencia)
    s = armar([re.sub(r' · https://\S+$', '', l) for l in cc], 36)
d['descripcion'] = s; json.dump(d, open(p, 'w'), ensure_ascii=False, indent=2)
print('descripción', len(s.encode()), 'bytes')
