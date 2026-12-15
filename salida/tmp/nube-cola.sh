#!/bin/bash
# Encola despachos de producir.yml de a uno: GitHub cancela los 'pending' intermedios del mismo grupo de concurrencia.
cd /home/santiago/projects/yt/linea-punteada
for g in por-que-un-frances-firmo-el-tratado por-que-mexico-recupero-tierra-de-texas; do
  while true; do
    activos=$(gh run list --workflow producir.yml -L 10 --json status --jq '[.[] | select(.status=="in_progress" or .status=="queued" or .status=="pending" or .status=="waiting")] | length')
    [ "${activos:-0}" -le 1 ] && break   # deja 1 corriendo y 0 en espera antes de encolar el siguiente
    sleep 180
  done
  gh workflow run producir.yml -f cuantos=1 -f guion="$g" && echo "$(date +%H:%M) despachado: $g"
  sleep 60
done
echo "$(date +%H:%M) cola terminada"
