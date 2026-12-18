# Regenera la sección y las ranuras JSON de la semana 21→27 desde contenido/semana + salida/subidas + veredictos.
import re, json, glob, os
os.chdir('/home/santiago/projects/yt/linea-punteada')
DIAS = {'21':'lun','22':'mar','23':'mié','24':'jue','25':'vie','26':'sáb','27':'dom'}
RAN = [('21','12:00'),('21','18:00'),('22','12:00'),('22','18:00'),('23','12:00'),('23','18:00'),('24','12:00'),('24','18:00'),
       ('25','12:00'),('25','18:00'),('26','12:00'),('26','18:00'),('27','12:00'),('27','18:00'),('27','19:00')]
PEND = {('22','12:00'):'Alberdi (Bases, Valparaíso 1852): ronda 2 del revisor en curso',
        ('27','18:00'):'tráiler del largo Beagle 1978: se escribe tras el largo',
        ('27','19:00'):'LARGO Beagle 1978: guion en redacción; carátula GPT por pedir'}
filas, ranuras = [], []
for dia, hora in RAN:
    fecha = f'2026-12-{dia}'; hhmm = hora.replace(':','')
    fs = glob.glob(f'contenido/semana/{fecha}-{hhmm}-*.json')
    formato = 'largo' if hora == '19:00' else 'short'
    if fs:
        f = fs[0]; clave = os.path.basename(f)[:-5]; g = json.load(open(f))
        slug = clave.split('-',4)[4] if formato=='short' else clave
        vf = glob.glob(f'salida/revisiones/guiones/2026-12-18-{slug}.json')
        nota = ''
        if vf:
            v = json.load(open(vf[0])); nota = f"{v['promedio']:.2f}".replace('.',',') + f" (r{v.get('ronda',1)})"
        sub = f'salida/subidas/{clave}.json'; vid = None; estado = 'en-produccion'
        if os.path.exists(sub):
            s = json.load(open(sub)); ver = s.get('verificado') or {}
            if ver.get('publishAt') and ver.get('privacyStatus') == 'private':
                vid = s['videoId']; estado = 'programado'
        filas.append(f"| {DIAS[dia]} {dia} | {hora} | {'D' if formato=='short' else 'largo'} | {g['titulo']} | {nota} | " +
                     (f"`{vid}` programado (publishAt verificado)" if vid else "en `contenido/semana/`, la nube renderiza y sube") + " |")
        ranuras.append(dict(fecha=fecha, hora=hora, formato=formato, plantilla=g['plantilla'], tema=g['titulo'], tipo='evergreen',
                            serie=None, contingencia=None, estado=estado, guion=f, videoId=vid,
                            referente='Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)', porQue='semana 21→27, todo directa (A/B 17-12)', bloqueo=None))
    else:
        tema = PEND[(dia,hora)]
        filas.append(f"| {DIAS[dia]} {dia} | {hora} | {'tráiler' if (dia,hora)==('27','18:00') else ('largo' if formato=='largo' else 'D')} | {tema} | — | en-guion |")
        ranuras.append(dict(fecha=fecha, hora=hora, formato=formato, plantilla='largo' if formato=='largo' else 'frontera', tema=tema,
                            tipo='contingente' if 'Beagle' in tema else 'evergreen', serie=None,
                            contingencia='aniversario Beagle 22/23-12-1978' if 'Beagle' in tema else None, estado='en-guion', guion=None,
                            videoId=None, referente=None, porQue='semana 21→27', bloqueo=None))
t = open('docs/PLAN-SEMANAL.md').read()
cab = ("## 🔒 Semana 21 → 27-12 · guiones escritos el jue 18-12 por la sesión local (con web) · revisor independiente ≥ 4,0\n"
       "El ritual en la nube del jue 17-12 no tenía web; la sesión local escribió y verificó los guiones. Todo en **directa**\n"
       "(DECISIONES 17-12). Lo aprobado está en `contenido/semana/` → la nube lo renderiza y lo programa. Regenerar esta tabla:\n"
       "`python3 salida/tmp/plan-2127.py`.\n\n"
       "| Día | Hora | Formato | Título | Revisor | Estado |\n|---|---|---|---|---|---|\n" + "\n".join(filas) + "\n\n")
t = re.sub(r'## 🔒 Semana 21 → 27-12.*?(?=## 🔒 Semana 14 → 20-12)', lambda m: cab, t, flags=re.S)
m = re.search(r'```json\n(.*?)\n```', t, re.S); d = json.loads(m.group(1))
d['ranuras'] = [x for x in d['ranuras'] if not ('2026-12-21' <= x['fecha'] <= '2026-12-27')] + ranuras
t = t[:m.start(1)] + json.dumps(d, ensure_ascii=False, indent=1) + t[m.end(1):]
open('docs/PLAN-SEMANAL.md','w').write(t)
print("\n".join(filas))
