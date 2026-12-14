# ESTADO-RELEVO · Línea Punteada · semana 14→20-12 (escrito 2026-12-14 ~01:55 UTC = dom 13 22:55 CL)

## 1. Ranuras 14→20 (D = 12:00 directa 70–90 s · C = 18:00 clásica 110–140 s)
| Ranura | Guion (borrador en contenido/borradores/semana-1214/) | Ronda · nota revisor | Estado exacto |
|---|---|---|---|
| lun 14 12:00 | grau-prat | r2 · 4,0 | SUBIDO `CY28-6RNBlE`, publishAt 2026-12-14T15:00Z verificado, processing succeeded |
| lun 14 18:00 | libros-lima | r3 · 4,0 | SUBIENDO por Studio (PID 72355 subir.sh, log salida/tmp/subida-libros.log). Falta verificar publishAt 2026-12-14T21:00Z + cat fix. Si quedó "private sin fecha": `npx tsx scripts/reprogramar.mts <vid> 2026-12-14T18:00:00-03:00` |
| mar 15 12:00 | gracias-a-la-vida | r3 · 4,0 | SUBIDO `i5XhbhB_nCY`, publishAt 2026-12-15T15:00Z verificado, succeeded |
| mar 15 18:00 | — | — | VACÍA (titicaca premisa falsa; chilenos reserva) |
| mié 16 12:00 | copa-america-penales | r3 · 4,0 | RENDER nube run 49191704394 → auto-cola.sh lo baja y sube |
| mié 16 18:00 | — | — | VACÍA (gas reserva; puna repetido) |
| jue 17 12:00 | covadonga | r2 · 4,0 | RENDER nube run 49193243692 → auto-cola.sh |
| jue 17 18:00 | antofagasta | r1 3,57 → r2 ESCRITA | falta revisor r2 (Sonnet, REVISOR.md). Si ≥4 → encolar.sh |
| vie 18 12:00 | aconcagua | — | writer Opus escribiendo (a5d132caa46cf90b9) |
| vie 18 18:00 | futaleufu | — | writer Opus escribiendo (a1724d703a26b9f02) |
| sáb 19 12:00 | neruda-cruce-andes | r2 · 4,0 | RENDER nube run 49193004519 → auto-cola.sh |
| sáb 19 18:00 | — | — | VACÍA (chilenos-en-argentina 3,71 r2 → reserva) |
| dom 20 12:00 | — | — | VACÍA (abrazo 3,71 r2 → reserva) |
| dom 20 18:00 | tacna-arica-trailer | r2 3,86 sin bloq → r3 PEDIDA al writer a5907d031766f6fe9 | falta escritura r3 + revisor r3 |
| dom 20 19:00 | largo-tacna-arica (contenido/borradores/largo-tacna-arica.json) | r1 3,71 (bloq: 49 vs 46 años, equilibrio, hechos de 1 fuente) → r2 PEDIDA al mismo writer | falta r2 + revisor; luego carátula GPT (caratulas-con-gpt), producir-largo.yml, bajar-largo.mts, subir-largo.sh, metadatos/miniatura/cat, verificar processing≠P0D |

Reserva esta semana (contenido/reserva/): tren-arica-la-paz, sag-manzana, tren-trasandino, gas-argentina-chile, abrazo-del-estrecho, morro-de-arica, bariloche-chileno, chilenos-en-argentina, titicaca-PREMISA-FALSA, puna-de-atacama-REPETIDO. Veredictos en salida/revisiones/guiones/2026-12-14-frontera-<slug>.json.

## 2. Procesos de fondo vivos
- `salida/tmp/auto-cola.sh` (setsid, PID ~79418, log `salida/tmp/auto-cola.log`): espera runs 49191704394 → mié 16 12:00, 49193243692 → jue 17 12:00, 49193004519 → sáb 19 12:00; procesar + hoja + subir.sh + cat fix + VERIF. Las hojas de contacto quedan en salida/revisiones/hojas/ SIN mirar: revisarlas al despertar.
- Subida libros-lima (PID 72355, log salida/tmp/subida-libros.log).
- Otros agentes usan el piloto (retencion-studio, related-video): el flock serializa.

## 3. Siguiente paso de cada pieza
1. libros-lima: verificar publishAt/processing (`npx tsx salida/tmp/estado-video.mts <vid>`; vid en salida/bandeja/2026-12-13-frontera-libros-lima.json) → SendMessage main "lun 14 programado".
2. Leer auto-cola.log: VERIF de copa/covadonga/neruda; mirar sus hojas; si FALLO → reprogramar.
3. antofagasta r2 → revisor Sonnet. Aprobado → `bash salida/tmp/encolar.sh <borrador>` → agregar línea a una nueva auto-cola.
4. aconcagua y futaleufu: al volver writers → revisor r1.
5. Tacna: trailer r3 + largo r2 → revisores; largo aprobado → carátula GPT + producir-largo.yml (guion debe estar commiteado/pusheado en rama).
6. Ranuras vacías (mar 15 18, mié 16 18, sáb 19 18, dom 20 12): nuevos temas con ángulo "objeto/territorio de un país en manos del otro"; o quedan vacías (regla del coordinador: no subir rechazados).
7. Cierre: PLAN-SEMANAL.md, DECISIONES (ya tiene la regla r3), salida/revisiones/2026-12-13.md + ULTIMA.md, commit+push (git add -f veredictos), borrar mp4 subidos, SendMessage main con tabla final.

## 4. Decisiones vigentes
- Revisor independiente ≥ 4,0, ninguno < 3, sin bloqueantes; máx. 2 rondas; ronda 3 SOLO si ≥ 3,86, sin bloqueantes y con cambios concretos; si no llega → reserva. Umbral no baja. (DECISIONES 2026-12-13)
- Ángulo prioritario: "objeto o territorio de un país en manos del otro" (Huáscar 10,8k, Bolivia/Arica 5,5k, Puerto Williams 4,4k).
- No subir nada rechazado para tapar ranuras; vacía antes que mala.
- Gotchas: imagenes.mts salta EN SILENCIO imágenes < 1200 px; title ≤ 70 UTF-16; nube necesita ≥ 110 s voz real en C; Studio a veces deja "private sin fecha" → reprogramar.mts; encolar.sh solo tras validar-guion OK.
- Piloto solo con flock -w 1800 /tmp/piloto.lock; no tocar crontab; no borrar videos; no --force.
