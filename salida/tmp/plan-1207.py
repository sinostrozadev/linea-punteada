import json,re
R='/home/santiago/projects/yt/linea-punteada/'
def vid(i):
    try: return json.load(open(R+f'salida/bandeja/{i}.json')).get('videoId')
    except Exception: return None
S=[('2026-12-07','12:00','puerto-williams-vs-ushuaia','D'),('2026-12-07','18:00','santiago-punta-arenas-por-argentina','C'),
('2026-12-08','12:00','pisco-chile-peru','D'),('2026-12-08','18:00','huascar','C'),('2026-12-09','12:00','beagle-1978','D'),
('2026-12-09','18:00','bolivia-puerto-arica','C'),('2026-12-10','12:00','chiloe-1826','D'),('2026-12-10','18:00','valdivia-1960','C'),
('2026-12-11','12:00','ojos-del-salado','D'),('2026-12-11','18:00','patagonia-1881','C'),('2026-12-12','12:00','cruce-de-los-andes','D'),
('2026-12-12','18:00','compras-cordillera','C'),('2026-12-13','12:00','manjar-dulce-de-leche','D'),('2026-12-13','18:00','lima-1881-trailer','D')]
ran=[]
for f,h,slug,ab in S:
    if slug:
        i=f'2026-12-07-frontera-{slug}'; g=json.load(open(R+f'contenido/guiones/{i}.json')); v=vid(i) or vid(i.replace('2026-12-07','2026-12-09'))
        ran.append(dict(fecha=f,hora=h,formato='short',plantilla='frontera',tema=g['titulo'],tipo='evergreen',
          serie='La Guerra del Pacífico en el mapa' if 'lima' in slug else None,contingencia=None,
          estado='programado' if v else 'producido',guion=f'contenido/guiones/{i}.json',videoId=v,referente=g['props'].get('referente'),
          porQue=f'Chile + vecino · A/B duración 07-12: brazo {"D (directa 70–90 s, +18%)" if ab=="D" else "C (clásica 110–140 s, +8%)"}; medios[]; revisor aprobado',bloqueo=None))
    else:
        ran.append(dict(fecha=f,hora=h,formato='short',plantilla='frontera',tema=None,tipo='evergreen',serie=None,contingencia=None,estado='idea',
          guion=None,videoId=None,referente=None,porQue='ranura sin guion aprobado: Antártida, Malvinas, Tacna, Arica–Tacna, papa, cueca–marinera (3 rondas, 3,71), Silala (3,71) y compras Mendoza–Santiago (3,86) quedaron bajo el umbral y están en contenido/reserva/',
          bloqueo='sin guion aprobado (revisor)'))
v=vid('largo-lima-1881-v2')
ran.append(dict(fecha='2026-12-13',hora='19:00',formato='largo',plantilla='largo',tema='Chile tomó Lima en 3 días. A este general no lo atrapó nunca',tipo='evergreen',
  serie='La Guerra del Pacífico en el mapa',contingencia=None,estado='programado' if v else 'producido',guion='contenido/borradores/largo-lima-1881.json',videoId=v,
  referente=None,porQue='largo semanal (horas YPP); carátula GPT lima-1881-c; render producir-largo.yml run 47749560250',bloqueo=None))
p=R+'docs/PLAN-SEMANAL.md'; s=open(p).read()
m=re.search(r'```json\n([\s\S]*?)\n```',s); d=json.loads(m.group(1))
d['ranuras']=[r for r in d['ranuras'] if r['fecha']<'2026-12-07']+ran
d['semanas']=[{'inicio':'2026-12-07','fin':'2026-12-13','rol':'en-curso'},{'inicio':'2026-12-14','fin':'2026-12-20','rol':'siguiente'}]
d['actualizado']='2026-12-07T12:00:00.000Z'
s=s[:m.start(1)]+json.dumps(d,ensure_ascii=False,indent=1)+s[m.end(1):]
open(p,'w').write(s)
for r in ran: print(r['fecha'],r['hora'],r['videoId'],(r['tema'] or '-')[:55])
