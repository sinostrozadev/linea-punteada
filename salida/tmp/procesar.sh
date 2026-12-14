#!/bin/bash
# uso: procesar.sh <run>  — baja solo el artifact shorts-*, registra en bandeja y hace hoja de contacto (cada 4 s)
set -e; cd /home/santiago/projects/yt/linea-punteada; r=$1
gh run download $r -p 'shorts-*' -D salida/nube/$r
npx tsx scripts/registrar-nube.mts salida/nube/$r 2>&1 | grep -v notice
for m in salida/nube/$r/shorts-*/*.mp4; do id=$(basename $m .mp4); npx tsx scripts/hoja-contacto.mts salida/bandeja/$id.mp4 salida/revisiones/hojas/$id.jpg --cada 4 --columnas 10 --ancho 160 2>&1 | grep -v notice | tail -1; done
rm -f salida/nube/$r/shorts-*/*.mp4
