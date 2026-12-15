#!/bin/bash
# Render final del largo de Bushby con reintentos: render-largo toma el candado por tramo con flock -w 1800 y
# Números Rojos puede tenerlo más de 30 min. El script retoma desde el tramo que faltó.
cd /home/santiago/projects/yt/linea-punteada
G=contenido/borradores/largo-bushby.json
echo "$(date '+%F %T') inicio"
if npx tsx scripts/render-largo.mts "$G"; then echo "$(date '+%F %T') ✓ listo en el 1er intento"; exit 0; fi
for i in 2 3 4 5 6 7 8 9 10; do
  echo "$(date '+%F %T') reintento $i (sin preparar)"; sleep 120
  if npx tsx scripts/render-largo.mts "$G" --sin-preparar; then echo "$(date '+%F %T') ✓ listo en el intento $i"; exit 0; fi
done
echo "$(date '+%F %T') ✗ agotados los reintentos"; exit 1
