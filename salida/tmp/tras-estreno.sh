#!/bin/bash
# Tras el estreno del largo Huáscar (mar 15-12 19:00): enlaces desde los Shorts, comentarios fijados y pantalla final.
# uso: setsid nohup bash salida/tmp/tras-estreno.sh [<largoId>] > salida/tmp/tras-estreno.log 2>&1 &
cd /home/santiago/projects/yt/linea-punteada
L=${1:-$(python3 -c "import json;print(json.load(open('salida/subidas/largo-huascar.json'))['videoId'])")}
[ -z "$L" ] && { echo "sin videoId del largo"; exit 1; }
echo "== $(date -Is) largo $L"
# 1) esperar a que sea público (hasta 20:30)
for i in $(seq 1 120); do
  P=$(npx tsx salida/tmp/estado-video.mts $L 2>/dev/null | grep -o '"privacyStatus":"[a-z]*"' | cut -d'"' -f4)
  [ "$P" = public ] && break; [ $(date +%H%M) -gt 2030 ] && { echo "✗ no se hizo público"; exit 1; }; sleep 60
done
echo "público $(date +%H:%M)"
LINEA="▶ Video completo: ¿De quién es el Huáscar? https://youtu.be/$L"
PUB="SWR-tOLjGls CY28-6RNBlE IXH2dtVCeZM"; TODOS="$PUB SJdfVwuofMQ"
# 2) línea en la descripción (API)
for S in $TODOS; do npx tsx salida/tmp/desc-linea.mts $S "$LINEA"; done
# 3) comentarios (API): en los Shorts públicos con el enlace; en el largo, la pregunta
declare -A CID
declare -A TXT
TXT[SWR-tOLjGls]="Este Short es la punta. En el video completo: cómo un barco que mandó construir el Perú terminó siendo museo de la Armada de Chile. https://youtu.be/$L"
TXT[CY28-6RNBlE]="Grau y Prat murieron en el mismo barco. La historia completa del Huáscar, de Iquique a Talcahuano: https://youtu.be/$L"
TXT[IXH2dtVCeZM]="Los libros no fueron lo único que cambió de manos en esa guerra. El caso del Huáscar, completo: https://youtu.be/$L"
for S in $PUB; do
  CID[$S]=$(npx tsx salida/tmp/ya-comentado.mts $S "youtu.be/$L") || CID[$S]=$(npx tsx scripts/comentar.mts $S "${TXT[$S]}" 2>&1 | grep -o 'publicado: [^ ]*' | cut -d' ' -f2); echo "comentario $S ${CID[$S]}"
done
CL=$(npx tsx salida/tmp/ya-comentado.mts $L "abrieron las válvulas") || CL=$(npx tsx scripts/comentar.mts $L "Los que defendían el Huáscar abrieron las válvulas para hundirlo, y los que lo atacaban las cerraron. ¿Tú qué harías hoy: dejarlo en Talcahuano, prestárselo al Perú o hundirlo, como quiso Gárezon? Cuéntame también desde qué país escribes." 2>&1 | grep -o 'publicado: [^ ]*' | cut -d' ' -f2); echo "comentario largo $CL"
# 3b) créditos CC completos en un comentario NO fijado (los que en la descripción quedaron sin enlace)
CRED=salida/bandeja/${BANDEJA:-largo-huascar}.creditos-cc.txt
if [ -s "$CRED" ]; then npx tsx salida/tmp/ya-comentado.mts $L "Créditos completos" >/dev/null || npx tsx scripts/comentar.mts $L "$(cat $CRED)" 2>&1 | grep -o 'publicado: [^ ]*'; fi
# 4) piloto en tandas cortas: fijar, pantalla final, related video
pil(){ timeout 900 flock -w 1800 /tmp/piloto.lock bash -c "node salida/tmp/canal-raiz.mjs && $1"; echo "  [$?] $1"; }
[ -n "$CL" ] && pil "node herramientas/navegador/fijar-comentario.mjs $L $CL @lineapunteada"
pil "node herramientas/navegador/pantalla-final.mjs $L"
for S in $PUB; do
  [ -n "${CID[$S]}" ] && pil "node herramientas/navegador/fijar-comentario.mjs $S ${CID[$S]} @lineapunteada"
  pil "node herramientas/navegador/related-video.mjs $S $L"
done
pil "node herramientas/navegador/related-video.mjs SJdfVwuofMQ $L"
echo "PENDIENTE jue 17 >12:00: comentar+fijar Covadonga SJdfVwuofMQ: La Covadonga y el Huáscar pelearon el mismo día en Iquique. El video completo del Huáscar: https://youtu.be/$L"
echo "== fin $(date -Is)"
