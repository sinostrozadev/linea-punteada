#!/bin/bash
# Reemplaza Shorts programados por su versión dinámica: sufijo al viejo → subir nuevo misma fecha → verificar publishAt → viejo sin fecha.
cd /home/santiago/projects/yt/linea-punteada
while read -r slug viejo fecha hora; do
  id=2026-12-01-frontera-$slug-dinamico
  echo "== $slug ($viejo → $fecha $hora)"
  npx tsx scripts/metadatos.mts "$viejo" --sufijo " (versión anterior)" | tail -1
  timeout 1900 flock -w 1800 /tmp/piloto.lock bash salida/tmp/subir.sh "$id" "$fecha" "$hora" 2>&1 | grep -E "✓|FALLO|manual" | tail -2
  nuevo=$(python3 -c "import json;print(json.load(open('salida/bandeja/$id.json')).get('videoId',''))")
  [ -z "$nuevo" ] && { echo "FALLO subida $slug: revierto título del viejo"; npx tsx scripts/metadatos.mts "$viejo" --titulo "$(python3 -c "import json;print(json.load(open('salida/bandeja/$id.json'))['titulo'])")" | tail -1; continue; }
  sleep 20
  esperado=$(TZ=UTC date -d "$fecha $hora -03:00" +%Y-%m-%dT%H:%M:%SZ)
  pa=$(npx tsx salida/tmp/ver-yt.mts "$nuevo" | python3 -c "import json,sys;d=json.loads(sys.stdin.readline());print(d['status'].get('publishAt',''))")
  if [ "$pa" = "$esperado" ]; then
    echo "✓ $nuevo publishAt=$pa"; npx tsx scripts/metadatos.mts "$viejo" --sin-fecha | tail -1
  else
    echo "⚠ $nuevo publishAt='$pa' (esperado $esperado): intento por API"
    npx tsx scripts/metadatos.mts "$nuevo" --publicar "${fecha}T${hora}:00-03:00" | tail -1
    pa=$(npx tsx salida/tmp/ver-yt.mts "$nuevo" | python3 -c "import json,sys;d=json.loads(sys.stdin.readline());print(d['status'].get('publishAt',''))")
    [ "$pa" = "$esperado" ] && { echo "✓ $nuevo publishAt=$pa (API)"; npx tsx scripts/metadatos.mts "$viejo" --sin-fecha | tail -1; } || echo "FALLO publishAt $nuevo: el viejo $viejo queda programado"
  fi
done <<'L'
salitre-pueblos-fantasma ELKwan-w5CA 2026-12-06 12:00
julius-popper-tierra-del-fuego k0EaY-e9muM 2026-12-05 12:00
ayacucho-1824 NuQ0EgEtXPk 2026-12-05 18:00
confederacion-peru-boliviana _Ne5HnKj0ZE 2026-12-04 12:00
L
echo FIN
