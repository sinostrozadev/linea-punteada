# ESTADO-RELEVO · Línea Punteada · semana 21→27-12 (escrito vie 18-12 ~01:00 CL) — MANDA SOBRE LO DE ABAJO

## Semana 21→27: 15/15 aprobadas y en `contenido/semana/` (la nube renderiza, sube y verifica)
- Ids y estado: `docs/PLAN-SEMANAL.md`. Para regenerarlo: `python3 salida/tmp/plan-2127.py`, lee `salida/subidas/`.
- Verificados por API (private + publishAt + succeeded):
  - yerba `8GhdOE9f3bw`, Alcedo `q5byGc6rtjk`
  - Abaroa `JouFpulcgtc`
  - La Haya `r0CClRwoeXM`, Bariloche `E1m5sCWDh3U`
  - Todo cambia `bV8ucrM0Sak`
  - Vera `w-waVjphZUg`, Arica–Tacna `F8-herEBgac`
  - Carrera `HK4ADvmj76o`, sin embajadores `1fmV1mc4Q-g`
  - Antofagasta `NoU3aiv9HB8`
- Faltaban al escribir esto:
  - mar 22 12:00 Alberdi y jue 24 18:00 Expedición: runs en cola.
  - dom 27 18:00 tráiler Beagle: run recién encolado.
  - dom 27 19:00 largo Beagle: espera la carátula.
- Carátula Beagle: pedido `contenido/urgente/PEDIDO-linea-punteada-beagle-1978.md` en entender-chile.
  - Salida: `contenido/caratulas/externos/linea-punteada/2026-12-27-beagle-1978.png`.
  - Al llegar: comprobar que es PNG completo (termina en IEND) y pesa ≤ 2 MB.
  - Copiarla a `contenido/caratulas/2026-12-27-1900-largo-beagle-1978.png` y hacer push. `semana.yml` sube el largo con ella.
  - Si no llega antes del sáb 26: pedirla de nuevo con el texto «3 ISLAS, CASI GUERRA» (recomendación del revisor).
- Después de subir el largo: correr `fotogramas.yml` con el run de producir-largo y revisar caras cortadas y mapas repetidos.
- Fechas a vigilar:
  - 25-12: reconfirmar que Chile y Bolivia no anunciaron embajadores. Si los anuncian, desprogramar `1fmV1mc4Q-g` con `"desprogramar"` en su registro.
  - Antes del 23-12: Bariloche (traspaso).
  - Yerba: revisar la foto de cosecha por rostros.
- Tacna: v3 `_aVNqadN5X4` programado dom 20 19:00; hoja de contacto OK. `vuF0hcjN88M` queda «(versión anterior)», sin fecha.
- Huáscar `IG41qTodIoA`: trabajo del piloto hecho. Studio a las ~5 h: 3 impresiones, 0 vistas.
- **Actualización 18-12 ~02:00 CL:**
  - El tráiler Beagle `G7v5MmT0DSk` está verificado por API: private, publishAt 2026-12-27T21:00Z, succeeded, 1:18.
  - La yerba usa la foto «Raído de Yerba Mate», que no muestra rostros. No hay que cambiar nada.
  - La carátula del 1.er pedido no llegó en 40 min, aunque el run «Pedido a GPT» terminó en success.
  - Re-pedida con «3 ISLAS, CASI GUERRA». El pedido es `contenido/urgente/PEDIDO-linea-punteada-beagle-1978-b.md` y la salida será `contenido/caratulas/externos/linea-punteada/2026-12-27-beagle-1978-b.png`. Sirve cualquiera de las dos que llegue.
  - **Si el sáb 26 sigue sin carátula, el largo se sube con carátula PROVISIONAL.** Para eso:
    1. Sacar un fotograma 1280×720 de la escena de apertura (mapa con las 3 islas y la tarjeta «3 ISLAS») del mp4 de producir-largo, o hacer un PNG con Remotion (still de la composición del largo).
    2. Commitearlo como `contenido/caratulas/2026-12-27-1900-largo-beagle-1978.png` y hacer push.
    3. Cuando llegue la carátula GPT, ponerla con `scripts/miniatura.mts`.
- Largo Beagle SUBIDO `RrEzIyM2fiE` (private, publishAt 2026-12-27T22:00Z, processed, 8:57) con carátula GPT «A HORAS DE GUERRA». El pedido -b de reintento quedó de más: ignorar su PNG si llega. Pendiente: correr fotogramas.yml con el run 50252318279 y revisar la hoja.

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

## Relevo lun 14-12 23:58 (PC reiniciado ~23:50; colas auto-cola-* MURIERON)
- Orden del coordinador: largo en LP mar 15 ~19:00 (Tacna adelantado u otro, lo decide un investigador). Tacna queda listo para ambos casos.
- `salida/tmp/relevo-1215.sh` (log `salida/tmp/relevo-1215.log`) sube por API (scripts/subir-nube.mts, SIN piloto):
  1) O'Higgins (run 49226171148) → programado sáb 19 18:00; 2) tráiler Tacna (run 49227216261) → privado SIN fecha;
  3) largo Tacna (run 49227176197, bajar-largo) → privado SIN fecha con carátula salida/caratulas/tacna-arica.png.
  Registro de cada subida en salida/subidas/<clave>.json (videoId). Programar luego: `npx tsx scripts/reprogramar.mts <vid> <ISO-03:00>`.
- Laguna `5aj77ilChmY` (privado sin fecha) la programa ops: vie 18 12:00.
- `salida/tmp/sin-fecha.mts <vid>`: deja privado sin fecha sin tocar título.
- NOTA para el agente de nube (subir-nube.mts): YouTube rechaza descripciones > 5000 BYTES; el `.slice(0, 4900)` de la línea 177 corta
  CARACTERES (con tildes/emojis puede pasar de 5000 bytes) y, si corta, se pierden créditos de fotos (licencia CC BY exige crédito).
  Causa: los créditos de fotos salen DOS veces (bloque "Videos y fotos de archivo" de scripts/lib/medios.mts + párrafo "Fotos: «…»"
  escrito en el guion). Arreglo en curso por LP: guion sin párrafo de créditos + validador de largo en bytes.

## Relevo mar 15-12 00:20 (LP)
- O'Higgins `3oS4mSQkoKM` sáb 19 18:00 (publishAt 2026-12-19T21:00Z, processed): HECHO.
- Tráiler Tacna `ZI1qRUH4TQw` privado SIN fecha (71 s, processed). Largo Tacna `FXzhfV9LT10` privado SIN fecha, PT9M1S, carátula puesta, processed.
- Plan B: título cambiado a "Tacna volvió al Perú y Arica no. ¿Qué pasó?" (en YouTube y en la bandeja/borrador). Descripción del largo compactada a 4873 bytes (créditos de dominio público en una línea).
  Carátula "¿Y ARICA?" solo mapa pedida a GPT 00:10 → llega a salida/caratulas/tacna-arica-mapa.png (log salida/tmp/caratula-tacna-mapa.log); ponerla con `npx tsx scripts/miniatura.mts FXzhfV9LT10 <png>`.
  Para publicar el plan B: `npx tsx scripts/reprogramar.mts FXzhfV9LT10 2026-12-15T19:00:00-03:00`.
- Lima 1881 (JKpJDX1lN6Q): la bandera "CHILE" estaba dibujada como franjas azul/blanco/rojo horizontales. Corregida (cantón azul + estrella) y re-puesta por API; original en salida/caratulas/lima-1881.v1-bandera-mal.png.
- sin-fecha.mts ahora manda `publishAt: null` (sin eso YouTube conservaba la fecha).
- Huáscar: carátulas + chequeo de plantilla delegados a un subagente Opus (salida/caratulas/huascar-a/b.png).
- 00:25 Carátula "¿Y ARICA?" (mapa) LLEGÓ, revisada y PUESTA en FXzhfV9LT10 → plan B completo (solo falta reprogramar si se usa).
- 00:25 Orden de main: re-render de Tacna con arranque nuevo (mapa rojo/azul + 46 AÑOS en cuadro 0, promesa < 10 s) y tramos planos re-dirigidos.
  Voz: 1 frase de apertura cambiada, aprobada por el revisor (Sonnet). Dirección visual delegada a un agente Opus (edita contenido/borradores/largo-tacna-arica.json).
  Al volver: validar → `gh workflow run producir-largo.yml` → hoja 60 s → subir privado sin fecha → FXzhfV9LT10 pasa a "(versión anterior)".
- Tras-estreno del Huáscar listo: `setsid nohup bash salida/tmp/tras-estreno.sh <largoId> > salida/tmp/tras-estreno.log 2>&1 &` (espera a que sea público).
- 01:30 CARÁTULA HUÁSCAR CERRADA: salida/caratulas/huascar-d3.png (GPT D2 + bandera del Perú encima). Descripción: 'Miniatura: ilustración generada con inteligencia artificial'. Respaldo: huascar-c.png.

## 15-12 08:55 (tras apagón 00:32–08:40)
- Tacna v2 (re-render run 49455578029, 542 s): cuadro 0 = mapa Tacna rojo/Arica azul + "46 AÑOS" desde 2 s; promesa ("Ninguna de las dos votó nunca") a ~8 s; tramos planos con fotos/tarjetas/iconos.
  Subido **vuF0hcjN88M** privado SIN fecha, carátula "¿Y ARICA?", PT9M3S, processed. ESTE es el plan B: `npx tsx scripts/reprogramar.mts vuF0hcjN88M 2026-12-15T19:00:00-03:00`.
- FXzhfV9LT10 = "(versión anterior)", privado sin fecha.
- Hoy 12:00 i5XhbhB_nCY y 18:00 vGxdSL8OpVw verificados con su publishAt.
- Herramientas: salida/tmp/compactar-desc.py (descripción ≤ 4800 B sin perder créditos), titulo.mts, ya-comentado.mts (tras-estreno ya no duplica comentarios al reiniciar).
- 09:20 Áreas del largo más fuertes (`areasFuertes` en CapasMapa, solo Largo.tsx; Shorts igual). Still probado (Lima 1881).
- Créditos CC sin enlace → comentario NO fijado. Huáscar: lo hace tras-estreno.sh (lee salida/bandeja/largo-huascar.creditos-cc.txt). Si sale el PLAN B Tacna, cuando sea público:
  `npx tsx scripts/comentar.mts vuF0hcjN88M "$(cat salida/bandeja/largo-tacna-arica.creditos-cc.txt)"`
- 09:10 jue 17 18:00 (hora Chile–Argentina): r1 3,57 → r2 3,86 sin bloqueantes → ronda 3 escrita (apertura con aviso oficial del paso Cristo Redentor 9:00 AR = 8:00 CL). FALTA: revisor ronda 3 (mismo revisor). En pausa hasta que el Huáscar esté programado.
- 09:35 jue 17 18:00 hora Chile–Argentina APROBADO r3 4,14 (excepción ronda 3); render nube producir.yml run 49536591270. Después: procesar.sh 49536591270 → hoja → subir-nube --publicar-en '2026-12-17 18:00' --tipo short. Huáscar render run 49536422729 (8df73ef).

## jue 17-12 01:45 (tras caída de WSL 01:10)
- Huáscar v1 **IG41qTodIoA** private, publishAt 2026-12-17T22:00Z (hoy 19:00), processed, 9:25, carátula D3, descripción 4.031 B (fuentes primarias + línea IA). Hojas: salida/revisiones/hojas/largo-huascar-60s*.jpg y -resto*.jpg.
- Huáscar **v2 visual** en curso (agente Opus: retratos "contain", ritmo de mapas, zoom 22,5 s). Si queda mejor y verificada antes de 17:30 → subir con 19:00 y quitarle la fecha a IG41qTodIoA; si no, sale IG41qTodIoA. Si cambia el id: editar salida/tras-estreno/IG41qTodIoA.json (renombrar y reemplazar el id).
- Short hora Chile–Argentina **2IuwuozGc2o** hoy 18:00 (21:00Z), processed.
- Tacna **vuF0hcjN88M** dom 20 19:00 (22:00Z); tráiler **ZI1qRUH4TQw** dom 20 11:00 (14:00Z; su voz dice "hoy a las siete"); no choca con LZKuM6BMoQQ 12:00.
- Tras-estreno: lo de API va en la NUBE (tras-estreno.yml cada hora :07 → salida/tmp/tras-estreno-api.mts con salida/tras-estreno/<largo>.json: línea en 4 Shorts, comentario por tema en 4 Shorts, pregunta y créditos en el largo; Covadonga se comenta cuando esté pública). Lo de PILOTO (fijar, Related video, pantalla final) tras las 19:00: `setsid nohup bash salida/tmp/tras-estreno.sh <largoId> > salida/tmp/tras-estreno.log 2>&1 &` (reanudable).

## ☁ NUBE (agente de nube, jue 2026-12-17 ~01:40) — leer antes de subir nada
- **Lo que está en `contenido/semana/` lo sube SOLO la nube** (semana.yml → producir*.yml → subir-nube.mts, privado +
  publishAt + verificado; registro en `salida/subidas/`). Las sesiones locales NO lo suben por Studio. Interruptor: LINEA_SUBIR_API=prueba
  (`prueba` = 1 pieza hasta la 1.ª subida verificada; luego normal). Regla completa en `CLAUDE.md` del repo.
- **Nada queda "listo para programar"**: lo aprobado va a `contenido/semana/` con su ranura en el acto, con plan B fechado.
- Vigía diario 09:00 (`vigia.yml`) → issue si una ranura de las próximas 48 h no tiene video, no está processed o hay un
  privado reciente sin fecha. Compuerta opcional antes de subir: `scripts/revisar-antes-de-subir.mts --mp4 --guion` (exit≠0 = no sube).
