# Revisión 2026-12-07 · Línea Punteada (ritual del jueves atrasado: semana 07 → 13-12 escrita, revisada, renderizada y programada el lunes)

Formato fijo (lo lee el panel): Detectado · Mejorado · Herramientas exploradas · Agregado · Pendiente.
Decisiones con umbral: `docs/DECISIONES.md` (2026-12-07). Plan y ids: `docs/PLAN-SEMANAL.md` (manda el JSON).

## Detectado
- **Ushuaia `V9r7aHUI6Is` (mié 02, 20:00): 9.927 vistas a ~4 días, 88,6 % visto, 9 comentarios** = 8× el control (mediana 1.243). Los otros
  5 dinámicos (vie–dom) quedaron en mediana 1.062 (0,85× el control): el paquete visual no explica el salto; lo explica el tema (paradoja práctica
  Chile–Argentina en una frase) y el remate-dilema.
- Largos sin tráfico: 1975 `y4wxbNrVtVo` 3 vistas a 5 h; Iquique 16 en 8 días.
- **Bug de plantilla:** Remotion mezcla `defaultProps` con `--props`; un guion `frontera` clásico sin `tarjetaTitulo` heredaba la del ejemplo
  ("¿DE QUIÉN ES ESTA PLAYA?", triángulo terrestre) en el frame 0. Lo atrapó la hoja de contacto de Punta Arenas antes de subir.
- La nube es más estricta que `validar-guion`: título ≤ 70 unidades UTF-16 (bandera = 4), `tarjetas.tipo` solo cifra/barras/linea-tiempo/ranking,
  clásicos con ≥ 110 s de voz REAL (con 300 palabras y +12 % salen 109 s); el estimador local no aplica `vozRitmo`.
- Clips de Commons > 220 MB se omiten en silencio en la nube (Tacna y Arica 1925, 789 MB) y su crédito quedaba en la descripción.
- Cola de GitHub Actions: con LP + NR renderizando, los jobs `final` quedan en cola detrás de fragmentos nuevos (20 jobs por cuenta);
  cancelar lo no urgente destrabó lo del día.
- `subir-studio` no siempre pone la fecha (todos los Shorts de hoy salieron sin `publishAt` desde Studio) y el "Switch account" desde una
  URL de canal falla: entrar por la raíz de Studio sí funciona.
- Revisor independiente: 25 guiones revisados, 13 aprobados; 9 rechazados por "parecido_viral 3" (temas sin rivalidad Chile–vecino desde
  la primera frase). Dos revisores subieron una nota para llegar al umbral; se les pidió no hacerlo y se registró.

- **Largo Lima `F61d8dk1jak`: la subida por Studio quedó rota** (uploaded, pero en processing con P0D durante más de 48 h). Se volvió a subir el
  09-12 como `JKpJDX1lN6Q` (processed, 10:15, carátula GPT, capítulos, publishAt 2026-12-13T22:00Z); el roto queda privado, sin fecha y con
  el sufijo "(versión anterior)".
- Ranura sáb 12 18:00 **vacía**: cueca–marinera no pasó en 3 rondas (3,57 → 3,71 → 3,71; variedad 3, parecido_viral 3). No quedaron
  reservas aprobadas.

- 09-12, segundo intento para sáb 12 18:00: Silala (3,29 → 3,71) y el tour de compras Mendoza↔Santiago (3,43 → 3,86, sin bloqueantes) quedaron
  bajo el umbral en 2 rondas y están en reserva. Ronda 3 de compras (excepción del coordinador): **4,0, sin bloqueantes** → `lHn0tXKi7do`, sáb 12 18:00, publishAt 2026-12-12T21:00Z verificado. 14 de 16 rechazos de la semana tienen parecido_viral 3.

## Mejorado
- Fórmula de la semana: 100 % Chile + vecino, `medios[]` en todos, remate-dilema; A/B de duración directa (12:00) vs clásica 110–140 s (18:00).
- Plantilla `frontera`: `defaultProps` sin `tarjetaTitulo` (rama `semana-1207` y main).
- Largo Lima 1881: pasada de hechos (45 filas, 29 con 2 fuentes; cifras sin respaldo fuera), de 27 rechazos del validador a 0, 10:14.

## Herramientas exploradas
- Cola de render por rama (`semana-1207`) + `gh workflow run --ref` para no tocar main; `gh run download -p 'shorts-*'` (sin fragmentos).
- API de Commons (`generator=search` + `extmetadata`) para elegir fotos con licencia sin el piloto.

## Agregado
- `salida/tmp/canal-raiz.mjs` (pone el piloto en LP por la raíz de Studio), `salida/tmp/subir.sh` (canal + subida en el mismo lock +
  `reprogramar.mts` + verificación), `salida/tmp/procesar.sh` y `cola-procesar.sh` (bajar artifact, registrar, hoja de contacto).
- 13 Shorts + tráiler + largo con tabla de hechos (`contenido/verificaciones/`) y veredicto (`salida/revisiones/guiones/2026-12-07-*`).
- 9 guiones a `contenido/reserva/` (Antártida, Charaña, frontera larga, Malvinas 1982, Lauca, Tacna 1929, hora Chile–Argentina, Arica–Tacna, ZOFRI).

- Ids de la semana (verificados por API): lun `TJkoZ0Rw8y0` `uVQ0nHO26JI` · mar `XFC4A-FJeLs` `SWR-tOLjGls` · mié `vZ8gHNSf5Vc` `xFLCviU79qA` ·
  jue `vlmOYgApkUQ` `8_ObWmfpg5Y` · vie `cvcQZrIsbaI` `2fnKRmQHQ6M` · sáb `0ACVBtp-Xrg` 18:00 `lHn0tXKi7do` · dom `PLlpNiP0TiE` `eFn2FvREkMg` largo `JKpJDX1lN6Q`.
- `salida/tmp/subir-largo.sh`: igual que `subir.sh`, pero con un timeout de 3500 s para los largos de unos 500 MB.

## Pendiente
- Agregar a `subir-studio-largo` un control después de subir: `processingDetails.processingStatus = succeeded` y duración ≠ P0D.
- sáb 12 18:00 vacía: llenarla solo si aparece un guion aprobado antes del vie 11 (cola: `contenido/reserva/`, ninguno aprobado).
- Lectura del A/B de duración el jue 17-12 (72 h); lectura final de los dinámicos el jue 10-12.
- El día de salida: comentario fijado, related video del tráiler `→` largo Lima, pantalla final.
- Costuras de recortes satelitales en la plantilla `largo` (bandas en el océano a 0:00, rectángulo nevado ~5:07).
- `validar-guion` debería aplicar `vozRitmo`, el tope UTF-16 del título y los tipos de tarjeta de la nube; `videos.mts` debería bloquear clips > 220 MB al escribir.
- Disco C: ~9 GB; compactar el vhdx es de Santiago.
