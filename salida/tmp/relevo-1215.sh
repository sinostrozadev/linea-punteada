#!/bin/bash
# Relevo 15-12 (tras reinicio del PC): sube por API (sin piloto) O'Higgins (programado), tráiler Tacna y largo Tacna (privados SIN fecha).
# uso: setsid nohup bash salida/tmp/relevo-1215.sh > salida/tmp/relevo-1215.log 2>&1 < /dev/null &
cd /home/santiago/projects/yt/linea-punteada
export YT_CANAL_ID=UCp05AZK18-TL8pp74ntbdUw
recorta() { python3 - "$1" <<'PY'
import json,re,sys
p=sys.argv[1]; d=json.load(open(p)); s=d.get('descripcion','')
if len(s.encode())>4800:
    i=s.find('\n\nFotos: «')
    if i>0: s=s[:i].rstrip()
    if len(s.encode())>4800: s=re.sub(r' \(https://creativecommons\.org/[^)]*\)','',s)
    d['descripcion']=s; json.dump(d,open(p,'w'),ensure_ascii=False,indent=2); print('descripción recortada a',len(s.encode()),'bytes')
PY
}
vid_de() { python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('videoId',''))" "salida/subidas/$1.json" 2>/dev/null; }
echo "== $(date -Is) inicio"
# 1) O'Higgins (sáb 19 18:00)
out=$(bash salida/tmp/procesar.sh 49226171148 2>&1); echo "$out" | tail -2
b=2026-12-14-frontera-ohiggins-lima
[ -f salida/bandeja/$b.mp4 ] && { recorta salida/bandeja/$b.json; npx tsx scripts/subir-nube.mts subir --meta salida/bandeja/$b.json --mp4 salida/bandeja/$b.mp4 --clave $b --publicar-en "2026-12-19 18:00" --tipo short --hoja salida/revisiones/hojas/$b.jpg 2>&1 | grep -v "^\s*at " | tail -6; }
echo "VERIF ohiggins: $(vid_de $b)"
# 2) Tráiler Tacna (privado sin fecha)
out=$(bash salida/tmp/procesar.sh 49227216261 2>&1); echo "$out" | tail -2
b=2026-12-14-frontera-tacna-arica-trailer
[ -f salida/bandeja/$b.mp4 ] && { recorta salida/bandeja/$b.json; npx tsx scripts/subir-nube.mts subir --meta salida/bandeja/$b.json --mp4 salida/bandeja/$b.mp4 --clave $b --publicar-en "2026-12-20 18:00" --tipo short --hoja salida/revisiones/hojas/$b.jpg 2>&1 | grep -v "^\s*at " | tail -6; v=$(vid_de $b); [ -n "$v" ] && npx tsx salida/tmp/sin-fecha.mts $v; }
echo "VERIF trailer: $(vid_de $b)"
# 3) Largo Tacna (privado sin fecha, con carátula)
npx tsx scripts/bajar-largo.mts 49227176197 2>&1 | tail -4
b=$(ls -t salida/bandeja/ | grep -E '^.*largo-tacna-arica.*\.json$' | head -1 | sed 's/\.json$//')
echo "largo bandeja: $b"
if [ -n "$b" ] && [ -f salida/bandeja/$b.mp4 ]; then
  recorta salida/bandeja/$b.json
  npx tsx scripts/subir-nube.mts subir --meta salida/bandeja/$b.json --mp4 salida/bandeja/$b.mp4 --clave largo-tacna-arica --publicar-en "2026-12-20 19:00" --tipo largo --miniatura salida/caratulas/tacna-arica.png 2>&1 | grep -v "^\s*at " | tail -8
  v=$(vid_de largo-tacna-arica); [ -n "$v" ] && npx tsx salida/tmp/sin-fecha.mts $v
fi
echo "VERIF largo: $(vid_de largo-tacna-arica)"
echo "== $(date -Is) fin"
