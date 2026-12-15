# ESTADO-RELEVO · Línea Punteada · semana 14→20-12 (escrito 2026-12-14 ~01:55 UTC = dom 13 22:55 CL)

## 1. Ranuras 14→20 (D = 12:00 directa 70–90 s · C = 18:00 clásica 110–140 s)
| Ranura | Guion (borrador en contenido/borradores/semana-1214/) | Ronda · nota revisor | Estado exacto |
|---|---|---|---|
| lun 14 12:00 | grau-prat | r2 · 4,0 | SUBIDO `CY28-6RNBlE`, publishAt 2026-12-14T15:00Z verificado, processing succeeded |
| lun 14 18:00 | libros-lima | r3 · 4,0 | SUBIDO `IXH2dtVCeZM`, publishAt 2026-12-14T21:00Z verificado, succeeded |
| mar 15 12:00 | gracias-a-la-vida | r3 · 4,0 | SUBIDO `i5XhbhB_nCY`, publishAt 2026-12-15T15:00Z verificado, succeeded |
| mar 15 18:00 | eiffel-arica | r3 · 4,0 | SUBIDO `vGxdSL8OpVw` (rescatado por descripción >5000 B), publishAt 2026-12-15T21:00Z, succeeded, hoja OK |
| mié 16 12:00 | copa-america-penales | r3 · 4,0 | SUBIDO `L0ju6PKWHSE`, publishAt 2026-12-16T15:00Z, succeeded, hoja OK |
| mié 16 18:00 | peru-en-arica | r2 · 4,0 | SUBIDO `PiEilSxhUA8` (rescatado: descripción >5000 bytes → meta.mts + reprogramar), publishAt 2026-12-16T21:00Z, succeeded, hojas OK |
| jue 17 12:00 | covadonga | r2 · 4,0 | SUBIDO `SJdfVwuofMQ`, publishAt 2026-12-17T15:00Z, succeeded, hoja OK |
| jue 17 18:00 | — | — | VACÍA (Silala ya salió 11-11; sarmiento r2 3,71 → reserva; ángulo agotado para esta ranura) |
| vie 18 12:00 | laguna-del-desierto (D, ángulo bandera devuelta) | r2 · 4,0 | APROBADO; auto-cola-6.log sube a 2026-12-18 12:00 |
| vie 18 18:00 | futaleufu | r3 · 4,0 | SUBIDO `xaWyiQNUJCs`, publishAt 2026-12-18T21:00Z, succeeded, 113 s, hoja OK |
| sáb 19 12:00 | neruda-cruce-andes | r2 · 4,0 | SUBIDO `cDGv9O4T6XM`, publishAt 2026-12-19T15:00Z, succeeded, hoja OK |
| sáb 19 18:00 | ohiggins-lima | r2 · 4,14 | APROBADO (+2 ajustes de precisión de Claude); auto-cola-7.log sube a 2026-12-19 18:00 |
| dom 20 12:00 | bandera-de-los-andes (D) | r2 · 4,0 | SUBIDO `LZKuM6BMoQQ`, publishAt 2026-12-20T15:00Z, succeeded, hoja OK (~63 s) |
| dom 20 18:00 | tacna-arica-trailer | r3 · 4,0 | run 49227216261 → auto-cola-8.log sube a 2026-12-20 18:00 |
| dom 20 19:00 | largo-tacna-arica | r3 · 4,0 (excepción del coordinador; repaso total de hechos) | producir-largo run 49227176197; carátula GPT OK en salida/caratulas/tacna-arica.png; falta bajar-largo, hoja, subir-largo, miniatura, verificar processing≠P0D |

Reserva esta semana (contenido/reserva/): tren-arica-la-paz, sag-manzana, tren-trasandino, gas-argentina-chile, abrazo-del-estrecho, morro-de-arica, bariloche-chileno, chilenos-en-argentina, titicaca-PREMISA-FALSA, puna-de-atacama-REPETIDO. Veredictos en salida/revisiones/guiones/2026-12-14-frontera-<slug>.json.

## 2. Procesos de fondo vivos
- (TERMINADO 23:08) `salida/tmp/auto-cola.sh` (setsid, PID ~79418, log `salida/tmp/auto-cola.log`): espera runs 49191704394 → mié 16 12:00, 49193243692 → jue 17 12:00, 49193004519 → sáb 19 12:00; procesar + hoja + subir.sh + cat fix + VERIF. Las hojas de contacto quedan en salida/revisiones/hojas/ SIN mirar: revisarlas al despertar.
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

- 14-12 03:05: auto-cola.sh ahora lee COLA del entorno o de salida/tmp/auto-cola.txt; lanzar con `COLA="<run> <fecha> <hora>" setsid nohup bash salida/tmp/auto-cola.sh > salida/tmp/auto-cola-N.log 2>&1 < /dev/null &`.
- 14-12 03:35: subir.sh recorta la descripción si pasa de 4900 bytes (YouTube rechaza >5000). Rescate de subida a medias: `npx tsx salida/tmp/meta.mts <vid> <bandejaId>` + reprogramar.mts.
