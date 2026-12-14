#!/bin/bash
# Cola sin cupo (relevo 2026-12-14): espera cada render de la nube, lo baja, lo sube a su ranura y verifica.
# uso: setsid nohup bash salida/tmp/auto-cola.sh > salida/tmp/auto-cola.log 2>&1 &
# Cada línea de COLA: <run id> <fecha> <hora>. Los runs se procesan en orden; las subidas van en serie (flock del piloto dentro de subir.sh).
cd /home/santiago/projects/yt/linea-punteada
COLA="49191704394 2026-12-16 12:00
49193243692 2026-12-17 12:00
49193004519 2026-12-19 12:00"
echo "$COLA" | while read run fecha hora; do
  [ -z "$run" ] && continue
  echo "== $(date -Is) run $run → $fecha $hora"
  while true; do
    s=$(gh run view $run --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null || echo "?")
    case "$s" in completed\ success) break;; completed*) echo "run $run terminó MAL: $s"; continue 2;; esac
    sleep 120
  done
  out=$(bash salida/tmp/procesar.sh $run 2>&1); echo "$out" | tail -3
  id=$(echo "$out" | grep -o '✓ [0-9-]*-frontera-[a-z0-9-]*' | head -1 | sed 's/✓ //')
  [ -z "$id" ] && { echo "sin bandeja para run $run"; continue; }
  # hoja de contacto: queda para revisión humana/Claude al despertar (no bloquea la subida; el guion ya pasó revisor ≥ 4,0)
  [ -f salida/revisiones/hojas/$id.jpg ] || npx tsx scripts/hoja-contacto.mts salida/bandeja/$id.mp4 salida/revisiones/hojas/$id.jpg --cada 4 --columnas 10 --ancho 160 >/dev/null 2>&1
  bash salida/tmp/subir.sh $id $fecha $hora 2>&1 | tail -4
  vid=$(python3 -c "import json;print(json.load(open('salida/bandeja/$id.json')).get('videoId',''))")
  if [ -n "$vid" ]; then
    npx tsx salida/tmp/cat.mts $vid fix 2>&1 | tail -1
    echo "VERIF $id $vid: $(npx tsx salida/tmp/estado-video.mts $vid 2>&1 | grep -o '"processingStatus":"[a-z]*"\|"publishAt":"[^"]*"' | tr '\n' ' ')"
    rm -f salida/bandeja/$id.mp4
  else
    echo "FALLO subida $id (sin videoId): revisar Studio por un privado sin fecha y usar reprogramar.mts"
  fi
done
echo "== fin $(date -Is)"
