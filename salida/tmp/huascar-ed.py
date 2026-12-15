# editor: carga el JSON, aplica reemplazos de texto crudo (a->b exactamente 1 vez salvo n) y guarda
import json,sys
f='/home/santiago/projects/yt/linea-punteada/contenido/borradores/largo-huascar.json'
def editar(subs=(),fn=None):
    s=open(f).read()
    for a,b in subs:
        assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
    d=json.loads(s)
    if fn: fn(d)
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
    p=d['props'];t=[p['apertura']['texto']]+[b['texto'] for c in p['capitulos'] for b in c['bloques']+([c['siguiente']] if 'siguiente' in c else [])]+[p['cierre']['texto']]
    print(sum(len(x.split()) for x in t),'palabras')
