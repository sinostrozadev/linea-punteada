#!/bin/bash
# uso: subir.sh <id> <fecha> <hora> — cambio de canal por la raíz + subida (mismo lock) + publishAt forzado por API + verificación
cd /home/santiago/projects/yt/linea-punteada
timeout 1700 flock -w 1800 /tmp/piloto.lock bash -c "node salida/tmp/canal-raiz.mjs && LP_CANAL_ID=UCp05AZK18-TL8pp74ntbdUw node herramientas/navegador/subir-studio-largo.mjs '$1' '$2' '$3'" || { echo "FALLO subida $1"; exit 1; }
vid=$(python3 -c "import json;d=json.load(open('salida/bandeja/$1.json'));print(d.get('videoId') or d.get('youtubeId') or '')")
[ -z "$vid" ] && { echo "sin videoId en bandeja $1"; exit 1; }
npx tsx scripts/reprogramar.mts $vid "$2T$3:00-03:00" 2>&1 | grep -v notice | tail -1
npx tsx scripts/programados.mts 2>&1 | grep $vid
