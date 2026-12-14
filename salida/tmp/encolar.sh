#!/bin/bash
# uso: encolar.sh <ruta-borrador.json>  → contenido/guiones/<props.id>.json + backlog de la rama semana-1207 + producir.yml
set -e
cd /home/santiago/projects/yt/linea-punteada
f="$1"; id=$(python3 -c "import json,sys;print(json.load(open('$f'))['props']['id'])"); slug=${id#*-frontera-}
cp "$f" contenido/guiones/$id.json
cd ../lp-semana-1207 && git pull -q --rebase
cp ../linea-punteada/contenido/guiones/$id.json contenido/backlog/frontera-$slug.json
git add contenido/backlog/frontera-$slug.json && git commit -q -m "semana 14-12: frontera-$slug al backlog (render en nube)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git push -q
gh workflow run producir.yml --ref semana-1207 -f guion=frontera-$slug -f fragmentos=10
sleep 6; gh run list --workflow producir.yml --limit 1 --json databaseId -q '.[0].databaseId'
