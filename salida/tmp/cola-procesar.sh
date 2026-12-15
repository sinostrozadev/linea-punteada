#!/bin/bash
# procesa (baja+registra+hoja) cada run en orden a medida que termina
cd /home/santiago/projects/yt/linea-punteada
for r in "$@"; do
  until s=$(gh run view $r --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null) && [[ $s == completed* ]]; do sleep 40; done
  if [[ $s == "completed success" ]]; then salida/tmp/procesar.sh $r 2>&1 | grep "✓" | head -1; else echo "RUN $r $s"; fi
done
echo FIN-COLA
