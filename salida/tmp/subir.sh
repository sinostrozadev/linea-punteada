#!/bin/bash
# uso: subir.sh <id> <fecha> <hora> — cambio de canal por la raíz + subida (mismo lock) + publishAt forzado por API + verificación
cd /home/santiago/projects/yt/linea-punteada
# YouTube rechaza descripciones > 5000 bytes (peru-en-arica, 14-12): se quita el párrafo duplicado "Fotos: «…»" y, si aún sobra, las URL de licencia.
python3 - "$1" <<'PY'
import json,re,sys
p=f'salida/bandeja/{sys.argv[1]}.json'; d=json.load(open(p)); s=d.get('descripcion','')
if len(s.encode())>4900:
    i=s.find('\n\nFotos: «')
    if i>0: s=s[:i].rstrip()
    if len(s.encode())>4900: s=re.sub(r' \(https://creativecommons\.org/[^)]*\)','',s)
    d['descripcion']=s; json.dump(d,open(p,'w'),ensure_ascii=False,indent=2); print('descripción recortada a',len(s.encode()),'bytes')
PY
timeout 1700 flock -w 1800 /tmp/piloto.lock bash -c "node salida/tmp/canal-raiz.mjs && LP_CANAL_ID=UCp05AZK18-TL8pp74ntbdUw node herramientas/navegador/subir-studio-largo.mjs '$1' '$2' '$3'" || { echo "FALLO subida $1"; exit 1; }
vid=$(python3 -c "import json;d=json.load(open('salida/bandeja/$1.json'));print(d.get('videoId') or d.get('youtubeId') or '')")
[ -z "$vid" ] && { echo "sin videoId en bandeja $1"; exit 1; }
npx tsx scripts/reprogramar.mts $vid "$2T$3:00-03:00" 2>&1 | grep -v notice | tail -1
npx tsx scripts/programados.mts 2>&1 | grep $vid
