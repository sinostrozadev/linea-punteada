#!/bin/bash
cd /home/santiago/projects/yt/linea-punteada
while read id f h; do
  echo "=== $id $f $h"
  flock -w 1800 /tmp/piloto.lock bash salida/tmp/subir.sh "2026-11-26-frontera-$id" $f $h 2>&1 | tail -4
  npx tsx scripts/programados.mts 2>&1 | grep -E "$(date -d $f +%d-%m|sed 's/^0//;s/^/, 0?/')" | head -3
  python3 -c "import json;m=json.load(open('salida/bandeja/2026-11-26-frontera-$id.json'));print('ESTADO',m.get('estado'),m.get('videoId'))"
done <<L
isla-de-aves 2026-11-30 18:00
rey-de-la-araucania 2026-12-01 12:00
uruguay-reclama-a-brasil 2026-12-01 18:00
lago-con-dos-nombres 2026-12-02 12:00
ecuador-perdio-su-amazonia 2026-12-02 18:00
puerto-del-hambre 2026-12-03 12:00
bolivia-dos-capitales 2026-12-03 18:00
confederacion-peru-boliviana 2026-12-04 12:00
primer-bebe-antartico 2026-12-04 18:00
julius-popper-tierra-del-fuego 2026-12-05 12:00
ayacucho-1824 2026-12-05 18:00
salitre-pueblos-fantasma 2026-12-06 12:00
peru-1975-trailer 2026-12-06 18:00
L
