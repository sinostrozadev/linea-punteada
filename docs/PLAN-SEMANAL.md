# Línea Punteada — Plan semanal (rodante)

> **Desde 2026-12-17: lo que está en `contenido/semana/` lo sube SOLO la nube (GitHub Actions). Las sesiones locales no lo suben por Studio.** Lo aprobado se programa en el acto, con plan B fechado (ver `CLAUDE.md`).


## 🔁 Mejora diaria (desde 2026-12-01; el agente de cada día empieza AQUÍ)

Orden de Santiago (30-11): "encárgate de hacer virales, revisa cómo le ha ido a los nuevos… aplica mejoras cada día"; renders SOLO en
GitHub Actions. Regla "cerrar frentes" derogada. Detalle y umbral: `docs/DECISIONES.md` 2026-12-01.

**Lectura de partida (30-11):** la fórmula directa NO superó a la clásica (mediana 1.232 vs 1.433); el tema sí pesa (Chile + vecino 1.878,
lejano 1.243); todo se frena en 1.000–1.600; largos sin tráfico de la página principal.

| Día | Qué sale / qué se prueba | Qué hace el agente ese día |
|---|---|---|
| mar 01 | control (directa): Araucanía, Uruguay-Brasil | nada nuevo; comentarios |
| mié 02 | control: Lago General Carrera, Ecuador 1942 · **20:00 Ushuaia `V9r7aHUI6Is` (primer dinámico)** | fijar comentario de Ushuaia al salir; tokens OAuth vencen ~22:30 (los renueva Santiago o la sesión principal) |
| jue 03 | control: Puerto del Hambre, Bolivia dos capitales | **LECTURA 1** (abajo) + hito del jueves: guiones de la semana 07 → 13 |
| vie 04 | **dinámico:** Confederación, bebé antártico | mirar retención de Ushuaia a 48 h |
| sáb 05 | **dinámico:** Popper, Ayacucho (efeméride 9-12) | — |
| dom 06 | **dinámico:** Salitre · tráiler 1975 (sin tocar) · largo 1975 19:00 | related video tráiler → largo; comentario fijado del largo |
| lun 07 | — | **LECTURA 2** (abajo) |

**Lectura 1 · jue 03-12:** `npx tsx scripts/lectura.mts` (o copiarlo con fecha nueva). Mediana a 72 h del control (lun 30 + mar 01:
Cristo, Isla de Aves, Araucanía, Uruguay-Brasil) y Ushuaia a ~36 h. Anotar en DECISIONES.
**Lectura 2 · lun 07-12:** dinámicos vie 04 y sáb 05 a ≥ 48 h + Ushuaia a 5 días contra el control. Lectura final jue 10-12 (todos ≥ 72 h):
regla del umbral (dinámico ≥ 1,5× directo o uno ≥ 4.800 → pasa a fórmula; si no, se descarta como palanca de alcance).
Comparar también contra los fines de semana anteriores (el grupo dinámico sale vie–dom).

**Mejoras en cola (una por día, en este orden, si la lectura no cambia las prioridades):**
1. Guiones de la semana 07 → 13 con TEMA primero: 80 % Chile + vecino con outlier probado (la variable que sí movió); si el dinámico gana
   el jue/lun, escribirlos ya con `medios[]` y `vozRitmo +18%`.
2. Cuadro 0 más claro: hoy varios abren con océano oscuro (bebé antártico 0 s, Salitre); exigir país a color pleno llenando el cuadro.
3. Duración: probar 2 Shorts de 110–140 s con la fórmula clásica en temas Chile + vecino (la clásica Chile + vecino tiene la mejor mediana:
   2.555) contra 2 directos del mismo tipo.
4. Segunda cama musical + golpe de sonido en el remate (barato, sin evidencia medida aún).
5. Largos: ver la propuesta de canal solo de largos (`salida/revisiones/2026-12-01.md`, Pendiente); no ejecutar sin el OK de la sesión principal.

## 🎬 Largos del 03 al 31-01: nunca una semana sin largo (regla de Santiago, 22-12)
Duelos por rounds, corte lun 25-01 (los tres primeros; el cuarto se lee el 01-02): 1 sobre 1.000 vistas, o 2 sobre 500 impresiones con CTR ≥ 4 %. **Si no pasa, se cambia de formato; el largo no se
pausa.** Reservas ya elegidas: (1) caso con sospechosos, (2) la historia completa del Short que rompió. Detalle: `docs/DECISIONES.md` 2026-12-22.

| Fecha | Hora | Formato | Pieza | Estado |
|---|---|---|---|---|
| dom 03-01 | 12:00 | Short tráiler | ¿La papa es peruana o chilena? | `rPwOMcWDbSI` programado (publishAt verificado) · falta el "Related video" → `oNNvFGigAmE` el día de salida |
| dom 03-01 | 19:00 | duelo | Perú vs Chile: 6 rounds | `oNNvFGigAmE` programado (publishAt verificado) · mirar el sáb 02-01 si la Corte Suprema de India falló sobre el pisco |
| dom 10-01 | 19:00 | duelo | Chile vs Argentina: 8 rounds (9:10) | `OudepOxiBoE` programado (publishAt, carátula y créditos verificados) |
| dom 17-01 | 19:00 | duelo | Bolivia vs Chile | esquema en `docs/ESQUEMAS-DUELOS-ENERO.md`; guion en el hito del jue 31-12 |
| dom 24-01 | 19:00 | duelo | Perú vs Bolivia | esquema en `docs/ESQUEMAS-DUELOS-ENERO.md`; guion en el hito del jue 07-01 |
| dom 31-01 | 19:00 | reserva 1 o 5.º duelo | ¿Quién le quitó el mar a Bolivia? 4 sospechosos | decide la lectura del 25-01; guion en el hito del jue 21-01 |

- [ ] **Sáb 02-01-2027, antes del estreno:** ¿falló la Corte Suprema de India sobre el pisco (SLP(C) 26484/2026; audiencia del 12-10-2026)? Si falló, corregir la
      descripción del duelo `oNNvFGigAmE` y del round 6; si el fallo contradice la voz, desprogramar, corregir el guion y volver a producir.

## 🔒 Semana 04-01 → 10-01 · ritual en la nube jue 31-12 · SIN WEB: 14 ranuras vacías
Tercera vez (17-12, 24-12, 31-12): el entorno de la rutina no abre fuentes primarias (Memoria Chilena, BCN, Wikipedia: proxy 403 y
WebFetch sin resolver); solo hay resúmenes de búsqueda. Sin verificación no se aprueba nada (ranura vacía antes que guion malo).
**La sesión local debe escribir la semana antes del lun 04-01 12:00** (y el tráiler del dom 10 a las 18:00). El duelo del dom 10 sigue programado.

| Día | Hora | Formato | Pieza | Revisor | Estado |
|---|---|---|---|---|---|
| lun 04 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| lun 04 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| mar 05 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| mar 05 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| mié 06 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| mié 06 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| jue 07 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| jue 07 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| vie 08 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| vie 08 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| sáb 09 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| sáb 09 | 18:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| dom 10 | 12:00 | D | — | — | **vacía**: sin web para verificar (ver DECISIONES 2026-12-31) |
| dom 10 | 18:00 | Short tráiler | (tráiler del duelo Chile vs Argentina) | — | **vacía**: no existe guion del tráiler; lo escribe la sesión local |
| dom 10 | 19:00 | duelo | Chile vs Argentina: 8 rounds con documentos (el último lo decides tú) | ya aprobado | `OudepOxiBoE` programado (sin cambios) |

```json
{"semana": "2027-01-04/2027-01-10", "escritoPor": "ritual nube jue 2026-12-31", "aprobados": 0, "vacias": 14,
 "motivo": "sin acceso web a fuentes primarias", "programado": [{"fecha": "2027-01-10", "hora": "19:00", "formato": "largo", "id": "OudepOxiBoE"}]}
```

## 🔒 Semana 28-12 → 03-01 · escrita el dom 27-12 por la sesión local (con web) · revisor independiente ≥ 4,0
El ritual en la nube del jue 24-12 no tenía web y la dejó vacía. Todo en directa, con protagonista conocido (patrón Neruda / Gracias a la vida).
Lo aprobado está en `contenido/semana/`. Regenerar esta tabla: `python3 salida/tmp/plan-2812.py`.

| Día | Hora | Formato | Pieza | Revisor | Estado |
|---|---|---|---|---|---|
| lun 28 | 12:00 | D | Creían estar a un paso de los valles de Chile: Andes, 1972 🇺🇾🇨🇱 | 4.14 (r2) | `tZrXpSBYH_c` programado (publishAt y procesado verificados) |
| lun 28 | 18:00 | D | Disney dibujó a Chile como un avioncito. Pepo creó a Condorito 🇨🇱 | 4.0 (r1) | `rTW8L86v490` programado (publishAt y procesado verificados) |
| mar 29 | 12:00 | D | El arquero que Colo-Colo le prestó a Alianza Lima en 1987 🇨🇱🇵🇪 | 4.0 (r2) | `rb_3lqxzQ3U` programado (publishAt y procesado verificados) |
| mar 29 | 18:00 | D | Butch Cassidy fue estanciero en Argentina y huyó por Chile 🇦🇷🇨🇱 | 4.14 (r2) | `eR3_3ZM0_TA` programado (publishAt y procesado verificados) |
| mié 30 | 12:00 | D | Violeta Parra contestaba el teléfono con «Mar para Bolivia» 🇨🇱🇧🇴 | 4.28 (r2) | `Z1AobVB8Asc` programado (publishAt y procesado verificados) |
| mié 30 | 18:00 | D | El autor de El Principito no lo vio en los Andes. Un niño sí 🇨🇱🇦🇷 | 4.14 (r1) | `cY42R6GsSQ4` programado (publishAt y procesado verificados) |
| jue 31 | 12:00 | D | El himno de Valparaíso que llevó lejos un peruano del Callao 🇨🇱🇵🇪 | 4.14 (r2) | `qTdxLO-aYrg` programado (publishAt y procesado verificados) |
| jue 31 | 18:00 | D | A los hombres de Shackleton los salvó un chileno: Luis Pardo 🇨🇱🇦🇶 | 4.14 (r1) | `B7Bk5n5uzHk` programado (publishAt y procesado verificados) |
| vie 01 | 12:00 | D | El Dakar corrió 11 años en Sudamérica, lejos de Dakar 🇦🇷🇨🇱🇵🇪🇧🇴 | 4.0 (r2) | `q3MiTj7OwaI` programado (publishAt y procesado verificados) |
| vie 01 | 18:00 | D | Bolivia y Perú pelearon por un traje que Miss Chile usó antes 🇧🇴🇵🇪 | — (r?) | `VSGxUArouNI` programado (publishAt y procesado verificados) |
| sáb 02 | 12:00 | D | El Che entró a Chile en moto y siguió escondido en un baño 🇦🇷🇨🇱 | 4.14 (r1) | `g-_2TVYw4XQ` programado (publishAt y procesado verificados) |
| sáb 02 | 18:00 | D | Los Jaivas subieron un piano a Machu Picchu en helicóptero 🇨🇱🇵🇪 | 4.14 (r1) | `m08u6m5Ou9I` programado (publishAt y procesado verificados) |
| dom 03 | 12:00 | D | ¿La papa es peruana o chilena? La pista la recogió Darwin 🇵🇪🇨🇱 | 4.0 (r2) | `rPwOMcWDbSI` programado (publishAt y procesado verificados) |
| dom 03 | 18:00 | D | La lambada fue furor como brasileña. La canción era boliviana 🇧🇴🇧🇷 | 4.14 (r3) | `EfW8rIzKKFw` programado (publishAt y procesado verificados) |
| dom 03 | 19:00 | duelo | Perú vs Chile: 6 rounds con documentos (y el último lo decides tú) | 4 (r2) | `oNNvFGigAmE` programado (publishAt y procesado verificados) |

## 🔒 Semana 21 → 27-12 · guiones escritos el jue 18-12 por la sesión local (con web) · revisor independiente ≥ 4,0
El ritual en la nube del jue 17-12 no tenía web; la sesión local escribió y verificó los guiones. Todo en **directa**
(DECISIONES 17-12). Lo aprobado está en `contenido/semana/` → la nube lo renderiza y lo programa. Regenerar esta tabla:
`python3 salida/tmp/plan-2127.py`.

| Día | Hora | Formato | Título | Revisor | Estado |
|---|---|---|---|---|---|
| lun 21 | 12:00 | D | Chile, 2.º comprador de yerba mate argentina. El 1.º: Siria 🇨🇱🇦🇷 | 4,00 (r1) | `8GhdOE9f3bw` programado (publishAt verificado) |
| lun 21 | 18:00 | D | Compuso el himno del Perú y vivió 40 años en Chile. ¿Por qué? 🇵🇪🇨🇱 | 4,00 (r2) | `q5byGc6rtjk` programado (publishAt verificado) |
| mar 22 | 12:00 | D | Constitución argentina: la inspiró un libro impreso en Chile 🇨🇱🇦🇷 | 4,00 (r2) | `HGfWtjQY_gk` programado (publishAt verificado) |
| mar 22 | 18:00 | D | Bolivia honra a Abaroa el día que Calama celebra ser chilena 🇧🇴🇨🇱 | 4,14 (r2) | `JouFpulcgtc` programado (publishAt verificado) |
| mié 23 | 12:00 | D | Perú dijo ganar 50 mil km² de mar y Chile, perder 20 mil 🇵🇪🇨🇱 | 4,00 (r2) | `r0CClRwoeXM` programado (publishAt verificado) |
| mié 23 | 18:00 | D | Bariloche empezó como el almacén de un chileno de Osorno 🇦🇷🇨🇱 | 4,00 (r4) | `E1m5sCWDh3U` programado (publishAt verificado) |
| jue 24 | 12:00 | D | Vetaron a Mercedes Sosa en Viña y cantó una canción chilena 🇨🇱🇦🇷 | 4,00 (r1) | `bV8ucrM0Sak` programado (publishAt verificado) |
| jue 24 | 18:00 | D | La independencia del Perú zarpó de Valparaíso, Chile 🇨🇱🇵🇪 | 4,14 (r2) | `gJoC1c5xeVA` programado (publishAt verificado) |
| vie 25 | 12:00 | D | El coro del himno de Chile lo escribió un nacido en Argentina 🇨🇱🇦🇷 | 4,00 (r2) | `w-waVjphZUg` programado (publishAt verificado) |
| vie 25 | 18:00 | D | 52 mil chilenos se atendieron en un hospital de Tacna, Perú 🇨🇱🇵🇪 | 4,00 (r3) | `F8-herEBgac` programado (publishAt verificado) |
| sáb 26 | 12:00 | D | José Miguel Carrera: prócer en Chile, fusilado en Mendoza 🇨🇱🇦🇷 | 4,14 (r2) | `HK4ADvmj76o` programado (publishAt verificado) |
| sáb 26 | 18:00 | D | Chile y Bolivia no tienen embajadores desde 1978. ¿Por qué? 🇨🇱🇧🇴 | 4,00 (r2) | `1fmV1mc4Q-g` programado (publishAt verificado) |
| dom 27 | 12:00 | D | Antofagasta era un puerto boliviano lleno de chilenos 🇧🇴🇨🇱 | 4,00 (r1) | `NoU3aiv9HB8` programado (publishAt verificado) |
| dom 27 | 18:00 | D | 1978: dos soldados, una boda y una guerra que no fue 🇦🇷🇨🇱 | 4,00 (r1) | `G7v5MmT0DSk` programado (publishAt verificado) |
| dom 27 | 19:00 | largo | A horas de la guerra: Chile y Argentina, diciembre de 1978 |  | `RrEzIyM2fiE` programado (publishAt verificado) |

## 🔒 Semana 14 → 20-12 (estado 15-12 09:40; manda sobre lo de abajo)
Fórmula: Chile + vecino, paradoja práctica + remate-dilema, escena humana al abrir; D 12:00 (70–90 s) / C 18:00 (110–140 s). Revisor independiente ≥ 4,0.

| Fecha | Hora | Tipo | Tema | Video | Estado |
|---|---|---|---|---|---|
| 2026-12-14 | 12:00 | D | Grau y Prat | `CY28-6RNBlE` | publicado |
| 2026-12-14 | 18:00 | C | Los libros de la Biblioteca de Lima | `IXH2dtVCeZM` | publicado |
| 2026-12-15 | 12:00 | D | Gracias a la vida | `i5XhbhB_nCY` | programado |
| 2026-12-15 | 18:00 | C | La iglesia de Eiffel en Arica | `vGxdSL8OpVw` | programado |
| 2026-12-15 | 19:00 | largo | LARGO: El Huáscar era del Perú. ¿Por qué lo tiene Chile? (plan B: Tacna vuF0hcjN88M) | — | en-produccion |
| 2026-12-16 | 12:00 | D | Copa América por penales | `L0ju6PKWHSE` | programado |
| 2026-12-16 | 18:00 | C | El Perú que quedó en Arica | `PiEilSxhUA8` | programado |
| 2026-12-17 | 12:00 | D | La Covadonga | `SJdfVwuofMQ` | programado |
| 2026-12-17 | 18:00 | C | Santiago y Mendoza: otra hora en invierno | — | en-guion |
| 2026-12-18 | 12:00 | D | Laguna del Desierto | `5aj77ilChmY` | privado-sin-fecha (ops lo programa) |
| 2026-12-18 | 18:00 | C | Futaleufú | `xaWyiQNUJCs` | programado |
| 2026-12-19 | 12:00 | D | Neruda cruza los Andes | `cDGv9O4T6XM` | programado |
| 2026-12-19 | 18:00 | C | O'Higgins murió en Lima | `3oS4mSQkoKM` | programado |
| 2026-12-20 | 12:00 | D | La Bandera de los Andes | `LZKuM6BMoQQ` | programado |
| 2026-12-20 | 11:00 | C | Tráiler Tacna (movido a 11:00: no choca con el largo de las 19:00) | `ZI1qRUH4TQw` | programado |
| 2026-12-20 | 19:00 | largo | LARGO: Tacna volvió al Perú y Arica no (v3, retratos enteros; `vuF0hcjN88M` = versión anterior sin fecha) | `_aVNqadN5X4` | programado |

Semana 21 → 27-12: se arma en el hito del jue 17-12 17:00 (guiones lun → dom).

## 🔒 Hito tardío lun 07-12 (cerrado mié 09-12) — semana 07 → 13-12 (manda sobre lo de abajo)
El ritual del jue 03 no corrió. Fórmula: Chile + vecino, `medios[]`, remate-dilema; A/B de duración D (12:00, 70–90 s) vs C (18:00, 110–140 s). Se lee el jue 17-12.
Todo verificado por API (`publishAt`, hora de Chile):

| Día | 12:00 | 18:00 | 19:00 |
|---|---|---|---|
| lun 07 | `TJkoZ0Rw8y0` Puerto Williams / Ushuaia (D) | `uVQ0nHO26JI` Punta Arenas por Argentina (C) | |
| mar 08 | `XFC4A-FJeLs` Pisco (D) | `SWR-tOLjGls` Huáscar (C) | |
| mié 09 | `vZ8gHNSf5Vc` Beagle 1978 (D) | `xFLCviU79qA` puerto de Bolivia en Arica (C) | |
| jue 10 | `vlmOYgApkUQ` Chiloé 1826 (D) | `8_ObWmfpg5Y` Valdivia 1960 (C) | |
| vie 11 | `cvcQZrIsbaI` Ojos del Salado (D) | `2fnKRmQHQ6M` Patagonia 1881 (C) | |
| sáb 12 | `0ACVBtp-Xrg` Cruce de los Andes (D) | `lHn0tXKi7do` compras Mendoza↔Santiago (C; ronda 3, 4,0) | |
| dom 13 | `PLlpNiP0TiE` manjar / dulce de leche (D) | `eFn2FvREkMg` tráiler Lima 1881 | `JKpJDX1lN6Q` largo Lima 1881 (10:15) |

El largo `F61d8dk1jak` (subida rota, P0D) quedó privado, sin fecha, con el sufijo "(versión anterior)".

## 🔒 Hito del jue 2026-11-26 — semana 30-11 → 06-12 (manda sobre lo de abajo)

Ritual del 26-11 (sesión de producción, Claude). Semana en curso (23 → 29-11): todo publicado o programado con `publishAt`
verificado por API a las 21:00 del 26-11 (`scripts/programados.mts`). Fórmula directa tal cual, sin `medios[]` ni `vozRitmo`
(regla "cerrar frentes"; el lote con medios va después de la lectura del 03-12). Banderas con ojos en 7 de 14 Shorts (A/B).
Contingencia revisada: CIJ Guyana c. Venezuela sin sentencia (fallo esperado ene-2027, sin fecha oficial); noticias de zanjas en
la frontera norte de Chile (tema migratorio y político: no entra); efeméride Ayacucho 202 años (9-12) → sáb 05-12 18:00.
Temas del lote propuesto el 26-11 (torpedera, muelle de Arica, Triple Alianza, Valdivia, Biobío, Chiloé, Ushuaia, Lima 1881)
**no se usaron**: quedan reservados para ese lote.
Guiones: 15 escritos por agentes Opus con web (tabla de hechos en `contenido/verificaciones/`), revisor independiente (Sonnet en
Shorts, Opus en el largo y su tráiler; veredictos en `salida/revisiones/guiones/`), umbral estricto (promedio ≥ 4, ninguno < 3).
"10 centavos" (lun 30 18:00) quedó en 3,86 tras 2 rondas → `contenido/reserva/`; lo reemplaza Isla de Aves.

| Día | 12:00 | 18:00 | 19:00 |
|---|---|---|---|
| lun 30-11 | Cristo Redentor de los Andes (bandera) | Isla de Aves | |
| mar 01-12 | Rey de la Araucanía | Uruguay reclama a Brasil (bandera) | |
| mié 02-12 | Lago General Carrera / Buenos Aires (bandera) | Ecuador 1942 | |
| jue 03-12 | Puerto del Hambre | Bolivia: dos capitales (bandera) | |
| vie 04-12 | Confederación Perú-Boliviana (bandera) | Primer bebé antártico | |
| sáb 05-12 | Julius Popper (bandera) | Ayacucho 1824 (contingente) | |
| dom 06-12 | Salitre | **Tráiler 1975** (bandera) | **LARGO "1975: Perú tenía más tanques. ¿Por qué no hubo guerra con Chile?"** (8:57) |

**2026-11-27 madrugada: los 14 Shorts de la semana subidos y programados** (privados con `publishAt` verificado por API; ids en el JSON). Falta solo el largo y su render.
**2026-12-01 madrugada: LARGO 1975 renderizado en la nube y programado** — `y4wxbNrVtVo`, dom 06-12 19:00 (`publishAt` 2026-12-06T22:00:00Z
verificado por API), carátula GPT, 6 capítulos. Render: `producir-largo.yml` run 46563613615 (12 tramos, 16 min de pared). **Semana 30-11 → 06-12
COMPLETA.** Pendiente el día de salida: comentario fijado, "related video" del tráiler `UJnyNDe-V-0` → `y4wxbNrVtVo` y pantalla final.
Estado y ids: ver el bloque JSON (manda). Lo que falta para el domingo está en "Pendiente" de `salida/revisiones/2026-11-26.md`.

## ✅ 2026-11-19 (ritual del jueves) — semana 23 → 29-11 ASEGURADA (manda sobre lo de abajo)

Todo programado y con `publishAt` verificado por API (`scripts/programados.mts` y `videos.list`). Guiones con fórmula directa,
hechos verificados (`contenido/verificaciones/`) y aprobados por el revisor independiente (Sonnet; veredictos en
`salida/revisiones/guiones/`). Render de los Shorts en la nube (`producir.yml`, 10 fragmentos); largo en local (`render-largo.mts`).

| Día | Hora | Video | id |
|---|---|---|---|
| lun 23 | 12:00 · 18:00 | Malvinas · Mendoza (lote) | `qiIzAO6oFqU` · `75pQ9Z-EiKc` |
| mar 24 | 12:00 · 18:00 | Tierra del Fuego · Antártida (lote) | `CjCF53JgcIY` · `L2FQ-4_oGeU` |
| mié 25 | 12:00 · 18:00 | Presidente Hayes (lote) · **Forma de Chile** (90 km) | `saWVBOhFN5U` · `cWbAjgCysMU` |
| jue 26 | 12:00 · 18:00 | **Esequibo** · **Estrecho de Magallanes (los dos Osborn)** | `BiZoEyHu2jM` · `t2H8xt9IU5Q` |
| vie 27 | 12:00 · 18:00 | **Virreinato del Perú** · **San Andrés** | `Wzkx2X0XuAU` · `yehzyCHwXxI` |
| sáb 28 | 12:00 · 18:00 | Namibia · **Isla Robinson Crusoe** | `OA10Y6KsnxM` · `c5I-8_Jh4Hc` |
| dom 29 | 12:00 · 18:00 · 19:00 | Finlandia · **Tráiler Iquique** · **LARGO Iquique 1879** | `iOL6dJBGA7U` · `hOaASeOx1Pk` · 3699jF6jxyg |

Pendiente el día de salida: comentario fijado (la API da 403 en privados) y "related video" del tráiler `hOaASeOx1Pk` → largo
cuando el largo sea público (dom 29 19:00): `flock -w 1800 /tmp/piloto.lock node herramientas/navegador/related-video.mjs hOaASeOx1Pk 3699jF6jxyg`.
Esequibo: reconfirmar el 26-11 que la CIJ no ha dictado sentencia (la voz dice "aún sin sentencia").

**Semana 30-11 → 06-12 (esqueleto):** 14 Shorts (12:00 y 18:00) en estado `idea` + largo dom 06-12 19:00 (candidato "Perú era
superior: ¿por qué no hubo guerra con Chile en 1975?" ← Factor Bélico 286 K) con Short tráiler dom 18:00. Se llena en el ritual
del jue 26-11 17:00 y se ajusta con la lectura del lote del jue 03-12 (si gana la fórmula directa, se mantiene; ver DECISIONES).

## ⚡ 2026-11-18 noche — cambio de fórmula y lote de prueba (manda sobre lo de abajo)

Decisiones en `docs/DECISIONES.md` (2026-11-18). Diagnóstico: `/home/santiago/projects/yt/_propuestas/2026-11-18-diagnostico-virales.md`.

**Semana en curso (lun 16 → dom 22-11), como quedó en YouTube (verificado por API con `scripts/programados.mts`):**
| Día | Hora | Short | Estado |
|---|---|---|---|
| jue 19 | 12:00 | Templo de Camboya `dNIhjwrpjQM` (fórmula vieja) | programado |
| jue 19 | 18:00 | **GTA 6 — "Vice City existe: la Florida real detrás del mapa de GTA 6"** (fórmula directa, contingente) `jnc7fW2GaT8` | programado (publishAt verificado) |
| vie 20 | 12:00 / 18:00 | Bir Tawil `3mOOPlFK1Og` · EE. UU.–Canadá `q0yKd9tZOfs` (vieja) | programado |
| sáb 21 | 12:00 / 18:00 | Paraguay–Brasil `PMZlRn8sJzU` · Golfo de Fonseca `D3-DI5qFfzs` (vieja, LatAm: se quedan) | programado |
| dom 22 | 12:00 | Brasil–español `2GG8WgFkypA` (vieja, LatAm) | programado |
| dom 22 | 18:00 | **Lote 1/6 Rapa Nui** `DT-JWRpuALo` | programado |
| dom 22 | 19:00 | Largo Bolivia `OA5sbBsUMHU` | programado |
Desplazados (no borrados): Namibia `OA10Y6KsnxM` → sáb 28 12:00; Finlandia–Suecia `iOL6dJBGA7U` → dom 29 12:00.

**Lote de prueba de la fórmula directa (6 Shorts, todos programados y verificados por API):** dom 22 18:00 Rapa Nui `DT-JWRpuALo` (bandera) · lun 23 12:00 Malvinas `qiIzAO6oFqU` · lun 23 18:00 Mendoza `75pQ9Z-EiKc` (bandera) · mar 24 12:00 Tierra del Fuego `CjCF53JgcIY` · mar 24 18:00 Antártida `L2FQ-4_oGeU` (bandera) · mié 25 12:00 Presidente Hayes `saWVBOhFN5U`. Cómo se lee:
- Umbral: **≥ 2 de 6 por encima de 3× la mediana actual del canal a los 7 días**. Mediana actual = 1.585 vistas (20 Shorts
  publicados hasta el 16-11) → umbral **≥ 4.800 vistas a 7 días**. Si 0 de 6: volver a 120 s y probar el personaje en todos.
- Métricas por video (Studio "se queda a ver" + Analytics API): vistas a 7 d, **% que se queda a ver** (hoy 70 %), **% visto**
  (meta ≥ 85 %), **compartidos por 1.000 vistas** (hoy 0–4) y **comentarios por 1.000 vistas** (hoy 0–6). A/B bandera con ojos:
  mismas métricas, mitad con (Mendoza, Rapa Nui, Antártida) vs mitad sin (Tierra del Fuego, Malvinas, Presidente Hayes).
- **Fecha de lectura: jue 03-12-2026** (7 días después del último del lote; mismo día que el corte de 14 días de GTA 6).
  Resultado → `docs/DECISIONES.md` + `salida/revisiones/2026-12-03.md`.

**🔒 Hito del jue 19-11 17:00 → semana 23 → 29-11 (ORDEN para el ritual):**
- Escribir TODOS los guiones de las ranuras libres de la semana con la **fórmula directa** (`docs/GUION.md` §2;
  `npx tsx scripts/generar-guiones.mts --plantilla frontera --n K` ya la usa por defecto) + revisor independiente + validación
  (`scripts/validar-guion.mts`, `scripts/camara.mts`). 80 % Chile o vecinos con outlier enlazado en `props.referente`.
- Ranuras ya ocupadas: lun 23 12/18, mar 24 12/18, mié 25 12:00 (lote), sáb 28 12:00 (Namibia), dom 29 12:00 (Finlandia).
  Libres: mié 25 18:00, jue 26 12/18, vie 27 12/18, sáb 28 18:00, **dom 29 18:00 = Short tráiler del largo**.
- **Largo dom 29-11 19:00 (los largos NO se pausan):** tema Chile/vecinos con outlier (candidato: "Combate naval de Iquique
  (1879)" ← Batallas en el Mapa 838 K https://www.youtube.com/watch?v=2gtM4uVoSl8; alternativa "Perú era superior: ¿por qué no
  hubo guerra con Chile en 1975?" ← Factor Bélico 286 K https://www.youtube.com/watch?v=XjDbQw-Qn7I). Reglas de `docs/GUION.md`
  §10: escena con fecha y lugar en los primeros 20–30 s, sin intro ni capítulos anunciados; título de rivalidad/paradoja;
  carátula GPT; Short tráiler del mismo tema el dom 29 18:00 con "related video" al largo. Medida frente a Bushby y
  Panamericana: impresiones y CTR a 7 d y % a los 30 s (metas ≥ 1.000, ≥ 4 %, ≥ 65 %).


> **2026-11-15 (agente de producción):** semana 16→22 producida y programada; ids verificados en YouTube/Studio según la tabla JSON. Revisor independiente aplicado a cada guion (veredictos en `salida/revisiones/guiones/`).

> Actualizado **2026-11-07 09:00** (America/Santiago) por Claude. Método: skill global `plan-semanal`.
> Regla: siempre hay plan de la semana en curso **y** de la siguiente. Cuando a la semana en curso le quedan < 3 ranuras
> futuras con guion, o termina, se hace el ritual de cierre y se arma la que viene. `scripts/estado.mts` avisa.
> **Manda el bloque JSON del final** (lo leen `estado.mts` y el panel de Santiago); la tabla es su vista legible.

## 🔒 Hito del mié 2026-11-11 → semana asegurada 2026-11-12 (jue) → 2026-11-18 (mié)

> Orden de Santiago (2026-11-08): el cupo del Max se renueva los **miércoles**. El miércoles en la noche quedan todos los guiones de
> la semana jue → mié escritos y dirigidos, arrancan los renders y el **jueves** todo está `programado` en Studio. Recién entonces el
> cupo sobrante va a mejoras. Regla completa: skill `plan-semanal` §5b · `operacion-diaria` §0 · `~/.claude/canales/calendario.json`.

| Ranuras jue 11-12 → mié 11-18 | Ya `programado` | Falta (al 2026-11-08 02:40) | Orden de producción el mié 11-11 |
|---|---|---|---|
| 14 Shorts (12:00 y 18:00) | 0 (lo programado llega al 11-09 12:00; el cron 04:45 cubre ~3/día hasta el miércoles) | 8 en el plan (2 `dirigido`, 3 `investigado`, 3 `idea`) + **6 sin ranura aún (11-16 → 11-18)**; lo que el cron no haya renderizado antes del miércoles | 1.º escribir/verificar/dirigir los ~14 guiones (Opus de a uno + revisor) → 2.º render: local en serie (~65 min c/u) + **nube `producir.yml` en paralelo** (la cola local sola no alcanza: 14 × 65 min ≈ 15 h) → 3.º Studio en orden de fecha |
| 1 largo (dom 11-15 19:00, El mar de Bolivia) | 0 (el largo de Bushby sale el dom 11-08 19:00) | guion del largo de Bolivia (plantilla `largo` ya existe) | `preparar-largo.mts` + `render-largo.mts` (tramos ≤ 3 min, ~9 min de render por minuto de video) antes del jueves |

Al cumplirse: anotar aquí "✅ asegurada hasta el mié 11-18 (fecha/hora)" y en `salida/revisiones/<fecha>.md`. El plan debe extenderse
hasta el 11-18 (hoy termina el 11-15): agregar las ranuras 11-16 → 11-18 en el ritual del miércoles.

Calendario: 2 Shorts/día (12:00 y 18:00) + largo dominical a las **19:00** (desde el 2026-11-08; plantilla `largo` 16:9 lista).
Rotación `frontera → lugar → ruta`. Cuota contingente de la semana siguiente: 3 de 14 Shorts + el largo (4 de 15 ranuras, ~27 %).

## Semana en curso: lun 2026-11-02 → dom 2026-11-08

| Día | Hora | Plantilla | Tema (provisional) | Tipo | Contingencia (fuente) | Estado | Referente | Por qué entra |
|---|---|---|---|---|---|---|---|---|
| jue 11-05 | 12:00 | frontera | La Haya repartió el mar entre Perú y Chile… menos 5 canchas de arena | evergreen | — | publicado ([xl1dVN0KX7Q](https://youtube.com/shorts/xl1dVN0KX7Q)) | Ñerd (Shorts de frontera 2–3 min) | lanzamiento: tema fuerte de Chile/Perú con disputa viva |
| jue 11-05 | 18:00 | frontera | Chile y Argentina pelearon un lago por una frase escrita en 1902 | serie · _La línea que falta_ | — | publicado ([8rm7lrivW0Q](https://youtube.com/shorts/8rm7lrivW0Q)) | Ñerd (Shorts de frontera 2–3 min) | abre la serie del laudo de 1902 (sigue Campo de Hielo) |
| vie 11-06 | 12:00 | frontera | ¿Por qué hay una isla argentina a solo 3,5 km de Uruguay? | evergreen | — | publicado ([6LgYD_Ae5qI](https://youtube.com/shorts/6LgYD_Ae5qI)) | Ñerd (Shorts de frontera 2–3 min) | audiencia AR/UY; tratado del 19-11-1973 cumple aniversario la semana del 16 |
| vie 11-06 | 18:00 | frontera | ¿Por qué en esta plaza cambias de país sin mostrar un solo papel? | evergreen | — | publicado ([p-0rgosOKdg](https://youtube.com/shorts/p-0rgosOKdg)) | Ñerd (Shorts de frontera 2–3 min) | audiencia UY/BR; frontera urbana (formato distinto a los anteriores) |
| sáb 11-07 | 12:00 | frontera | Chile y Argentina tienen un tramo de frontera que todavía no existe | serie · _La línea que falta_ | — | **programado** `o3yQPPqXoQA` | Ñerd (Shorts de frontera 2–3 min) | continúa Laguna del Desierto (mismo laudo 1902); demarcación sigue pendiente (T13, 2026-09-07) |
| sáb 11-07 | 18:00 | frontera | Bolivia tiene Armada… y no tiene mar | evergreen · _El mar de Bolivia_ | — | **programado** `FM9aJ326bHU` ([ver](https://youtube.com/shorts/FM9aJ326bHU)) | Ñerd (contradicciones de país) | audiencia BO/CL; contradicción en una frase (idea 14); adelantado del 11-15 porque lugar sigue sin revisión v2 |
| dom 11-08 | 19:00 | **largo** 16:9 | Caminó 28 años para volver a casa. ¿Qué lo frenó? | contingente · _Del estrecho al canal_ | Karl Bushby llega a Hull (fin de la caminata Punta Arenas → Hull) ([2026-11-02](https://www.emol.com/noticias/Tendencias/2026/11/02/1215855/karl-bushby-llega-ciudad-natal.html)) | programado `RMjYx4IUpjE` | GeoGlobeTales (Bushby, 61 M) | primer largo nativo 16:9 (ruta B 4.000 h; mid-rolls ~3:57 y ~6:40) |
| dom 11-08 | 12:00 | frontera | La guerra por un petróleo que no estaba | evergreen | — | **programado** `-c96F_ywLkM` ([ver](https://youtube.com/shorts/-c96F_ywLkM)) | Ñerd (guerras y límites) | audiencia BO/PY, línea de 1938 dibujable (idea 15); adelantado del 11-13 porque ruta sigue sin revisión v2 |
| dom 11-08 | 18:00 | frontera | Uruguay nació de un empate | evergreen | — | **programado** `fKFCTNMk7iQ` ([ver](https://youtube.com/shorts/fKFCTNMk7iQ)) | Ñerd (origen de países) | audiencia UY/AR que ya llegó con Martín García y Rivera (idea 18); adelantado del 11-10; guion renderizado en GitHub Actions |

## Semana siguiente: lun 2026-11-09 → dom 2026-11-15

| Día | Hora | Plantilla | Tema (provisional) | Tipo | Contingencia (fuente) | Estado | Referente | Por qué entra |
|---|---|---|---|---|---|---|---|---|
| lun 11-09 | 12:00 | frontera | La frontera más vigilada de Europa se abrió por un papel mal leído | contingente | 37 años de la caída del Muro de Berlín (9-11-1989): Schabowski anunció la apertura 'desde ya' ([2026-11-09](https://elordenmundial.com/hoy-en-la-historia/9-noviembre/9-de-noviembre-de-1989-caida-del-muro-de-berlin/)) | **programado** `VgecejtBkTo` ([ver](https://youtube.com/shorts/VgecejtBkTo)) | Ñerd (fronteras absurdas) | efeméride el mismo día; ángulo propio (el error de la conferencia), no 'cayó el muro' |
| lun 11-09 | 18:00 | frontera | Unos soldados entraron a un país sin ejército | evergreen | — | listo (render en la nube, en bandeja; programar cuando se libere el cupo de subida) | Ñerd (fronteras absurdas) | renderizado en GitHub Actions (40 min); `soldados-entraron-a-un-pais-sin-ejercito` |
| mar 11-10 | 12:00 | frontera | ¿Por qué estas dos islas están a 3,8 km… y a 21 horas de distancia? | evergreen | — | programado `Aa8tOCay-rk` | Ñerd (¿por qué está ahí?) | cola de la nube de a uno; `por-que-estas-dos-islas-estan-a-3-8-km` |
| mar 11-10 | 18:00 | frontera | ¿Por qué un francés firmó el tratado que partió a Panamá en dos? | evergreen | — | programado `sXHB8kRkrdo` | Ñerd (origen de países) | cola de la nube de a uno; `por-que-un-frances-firmo-el-tratado` |
| mié 11-11 | 12:00 | frontera | ¿Por qué México recuperó tierra de Texas moviendo un río? | evergreen | — | programado `yCkE5KOg-Ho` | Ñerd (fronteras absurdas) | cola de la nube de a uno; `por-que-mexico-recupero-tierra-de-texas`; protagonista México |
| mié 11-11 | 18:00 | lugar | La ciudad más alta del mundo existe por el oro | evergreen | — | investigado | Ñerd (¿por qué está ahí?) | audiencia PE; récord verificable con NASA (idea 16) |
| jue 11-12 | 12:00 | frontera | Venezuela reclama dos tercios de Guyana por un laudo de 1899 | contingente | La CIJ prepara el fallo Guyana c. Venezuela (audiencias terminadas en mayo de 2026; fallo esperado entre noviembre de 2026 y enero de 2027; consultado 2026-11-05) ([2026-11-05](https://oilnow.gy/featured/guyana-government-expects-world-court-ruling-as-early-as-november-2026-in-essequibo-border-case/)) | idea · ⚠ tema sensible: guion con revisión de neutralidad; si no hay novedad de la CIJ, entra el reemplazo (Bolivia tiene Armada… y no tiene mar) | Ñerd (disputas vivas) | si la CIJ anuncia fecha de lectura, se mueve al día del fallo; solo hechos, dos versiones |
| jue 11-12 | 18:00 | ruta | La Panamericana va de Alaska a Ushuaia… menos 100 km de selva | evergreen | — | idea · ⚠ verificar largo del Tapón del Darién con 2 fuentes | GeoGlobeTales (rutas imposibles) | ruta continental con contradicción clara; Bushby cruzó ese tramo (cruce con la serie) |
| vie 11-13 | 12:00 | lugar | Panamá se separó de Colombia y el tratado del canal lo firmó un francés | contingente · _Del estrecho al canal_ | Independencia de Panamá (3-11-1903) y tratado Hay–Bunau-Varilla (18-11-1903): 123 años ([2026-11-18](https://history.state.gov/milestones/1899-1913/panama-canal)) | investigado | Ñerd (origen de países) | entre los dos aniversarios; cierra la serie del estrecho al canal (idea 19) |
| vie 11-13 | 18:00 | ruta | Salió caminando de Punta Arenas y tardó 28 años en llegar a su casa | contingente · _Del estrecho al canal_ | Karl Bushby llega a Hull a pie tras 28 años (salió de Punta Arenas en 1998) ([2026-11-02](https://www.itv.com/news/calendar/2026-11-02/adventurer-arrives-back-in-home-city-after-28-year-walk-round-the-world)) | dirigido · ⚠ plantilla ruta debe pasar revisión v2 (hoja de contacto) antes del render | GeoGlobeTales (Bushby, 61 M) | contingencia ITV 2026-11-02 (se enfría; desplazado desde el 11-08); tema probado con 61 M; abre la serie y precede al largo del 11-15 |
| sáb 11-14 | 12:00 | ruta | El náufrago que inspiró a Robinson Crusoe: cómo lo encontraron en 1709 | serie · _Robinson_ | — | idea · ⚠ falta fuente primaria (diario de Woodes Rogers, 1712) | GeoGlobeTales (historias de náufragos) | ruta marítima Juan Fernández; abre mini-serie que cierra el 11-15 (idea 6) |
| sáb 11-14 | 18:00 | lugar | Dos países se pelean por cuál es la ciudad más austral del mundo | evergreen | — | investigado | Ñerd (récords con trampa) | audiencia CL/AR, la de los 2 primeros videos (idea 17) |
| dom 11-15 | 19:00 | **largo** 16:9 | El mar de Bolivia: 147 años sin costa, explicados en el mapa | serie · _El mar de Bolivia_ | — | idea | Ñerd / GeoGlobeTales | la discusión del Short de Bolivia (11-07) concentra los comentarios; plantilla `largo` ya existe |
| dom 11-15 | 12:00 | lugar | Los olvidaron en una isla 3 años: el rey de Clipperton | serie · _Clipperton_ | — | dirigido · ⚠ plantilla lugar debe pasar revisión v2 | Ñerd (historias humanas con mapa) | abre la serie Clipperton (desplazado desde el 11-07); orden intercambiado por plantilla pendiente |
| dom 11-15 | 18:00 | lugar | Selkirk nunca pisó la isla que lleva su nombre | serie · _Robinson_ | — | investigado | Ñerd (nombres con trampa) | cierra la mini-serie Robinson 30 h después (idea 6) |

## Contingencias revisadas (2026-11-05)

| Hecho | Fecha | Fuente | Decisión |
|---|---|---|---|
| Karl Bushby llega a Hull tras 28 años a pie desde Punta Arenas | 2026-11-02 | [ITV](https://www.itv.com/news/calendar/2026-11-02/adventurer-arrives-back-in-home-city-after-28-year-walk-round-the-world) · [Emol](https://www.emol.com/noticias/Tendencias/2026/11/02/1215855/karl-bushby-llega-ciudad-natal.html) | **Entra** 11-07 12:00 (Short `ruta`) + largo 11-15 + serie (Bering 11-09) |
| 37 años de la caída del Muro de Berlín | 2026-11-09 (1989) | [El Orden Mundial](https://elordenmundial.com/hoy-en-la-historia/9-noviembre/9-de-noviembre-de-1989-caida-del-muro-de-berlin/) | **Entra** 11-09 12:00 con ángulo propio (apertura por un comunicado mal leído) |
| CIJ: fallo Guyana c. Venezuela (Esequibo), esperado nov 2026–ene 2027 | consultado 2026-11-05 | [OilNOW](https://oilnow.gy/featured/guyana-government-expects-world-court-ruling-as-early-as-november-2026-in-essequibo-border-case/) · [JURIST, audiencias may-2026](https://www.jurist.org/news/2026/05/icj-opens-oral-hearings-as-guyana-asks-court-to-affirm-century-old-boundary-with-venezuela/) | **Entra en espera** 11-12 12:00; si la CIJ fija fecha, se mueve a ese día; si no, reemplazo |
| Independencia de Panamá (3-11-1903) y tratado Hay–Bunau-Varilla (18-11-1903) | 2026-11-03 / 2026-11-18 | [Office of the Historian](https://history.state.gov/milestones/1899-1913/panama-canal) | **Entra** 11-13 12:00 (entre los dos aniversarios) |
| Campo de Hielo Sur: demarcación aún pendiente | 2026-09-07 | [T13](https://www.t13.cl/noticia/nacional/no-tenemos-presencia-campos-hielo-sur-estrategico-territorio-olvidado-estado-7-9-2026) | Fuera de ventana (> 14 d): entra como **serie**, no contingente (11-08) |
| Inventario argentino de glaciares que incluye Campo de Hielo | 2018-10 | [CNN Chile](https://www.cnnchile.com/pais/argentina-se-adjudico-territorio-chileno-como-suyo-advierten-de-tres-hechos-de-este-tipo-en-menos-de-cuatro-meses/) | **No entra**: parecía reciente y es de 2018 |
| Tratado de Petrópolis (Acre, 17-11-1903) | 2026-11-17 | idea 3 de `IDEAS-INICIALES.md` | **No entra**: Ñerd ya hizo Acre |
| Tratado del Río de la Plata (Martín García, 19-11-1973) | 2026-11-19 | idea 7 | Ya cubierto (Short del 11-06) |

## Cola de reemplazos (si una ranura se cae)
1. `frontera` · Point Roberts · 2. `lugar` · Diómedes: 3,8 km y 21 horas
(sin Bushby) · 3. `lugar` · Chile tricontinental (decir "reclamo", no "territorio").


## Semana 2026-11-16 → 2026-11-22 (agregada 2026-11-13 por el agente de guiones)

Shorts: 13 guiones `frontera` en `contenido/backlog/` con hechos verificados (informes en `contenido/verificaciones/`, cámara 0 errores); **falta 1 Short** (dom 22 18:00). Largo dom 22 19:00: guion listo (esquema, cámara y ritmo OK). Los Shorts están asignados por orden alfabético: reordenar libremente (o el diario los promueve en el orden que toque).

| Día | Hora | Formato | Tema | Estado | Guion |
|---|---|---|---|---|---|
| 11-16 | 12:00 | short frontera | ¿Por qué Bolivia le cedió a Argentina una tierra que tenía Chile? | guion | contenido/backlog/frontera-por-que-bolivia-le-cedio-a-argentina.json |
| 11-16 | 18:00 | short frontera | ¿Por qué Brasil le regaló a Uruguay la mitad de una laguna? | guion | contenido/backlog/frontera-por-que-brasil-le-regalo-a-uruguay.json |
| 11-17 | 12:00 | short frontera | ¿Por qué Canadá y Dinamarca se pelearon 49 años con botellas? | guion | contenido/backlog/frontera-por-que-canada-y-dinamarca-se-pelearon.json |
| 11-17 | 18:00 | short frontera | ¿Por qué este campo era India dentro de Bangladesh dentro de India? | guion | contenido/backlog/frontera-por-que-este-campo-era-india-dentro.json |
| 11-18 | 12:00 | short frontera | ¿Por qué este pueblo es de España si está rodeado de Francia? | guion | contenido/backlog/frontera-por-que-este-pueblo-es-de-espana-si-esta.json |
| 11-18 | 18:00 | short frontera | ¿Por qué este pueblo fue de dos países y de ninguno durante 104 años? | guion | contenido/backlog/frontera-por-que-este-pueblo-fue-de-dos-paises.json |
| 11-19 | 12:00 | short frontera | ¿Por qué este templo es de Camboya si su escalera sube de Tailandia? | guion | contenido/backlog/frontera-por-que-este-templo-es-de-camboya-si-su.json |
| 11-19 | 18:00 | short frontera | ¿Por qué Namibia tiene un brazo de 450 km que apunta a una cascada? | guion | contenido/backlog/frontera-por-que-namibia-tiene-un-brazo-de-450-km.json |
| 11-20 | 12:00 | short frontera | ¿Por qué ningún país quiere estos 2.000 km² de desierto? | guion | contenido/backlog/frontera-por-que-ningun-pais-quiere-estos-2-000.json |
| 11-20 | 18:00 | short frontera | ¿Por qué para llegar a este pueblo de EE. UU. hay que cruzar Canadá? | guion | contenido/backlog/frontera-por-que-para-llegar-a-este-pueblo-de-ee.json |
| 11-21 | 12:00 | short frontera | ¿Por qué Paraguay y Brasil hundieron la frontera que se disputaban? | guion | contenido/backlog/frontera-por-que-paraguay-y-brasil-hundieron.json |
| 11-21 | 18:00 | short frontera | ¿Por qué tres países son dueños del mismo mar a la vez? | guion | contenido/backlog/frontera-por-que-tres-paises-son-duenos-del-mismo.json |
| 11-22 | 12:00 | short frontera | Un español llegó primero a Brasil. ¿Por qué Brasil habla portugués? | guion | contenido/backlog/frontera-un-espanol-llego-primero-a-brasil.json |
| 11-22 | 18:00 | short frontera | (vacío) | idea | — |
| 11-22 | 19:00 | largo largo | A Bolivia le ofrecieron el mar 5 veces. ¿Qué falló? (El mar de Bolivia) | **programado** `OA5sbBsUMHU` (private, publishAt 2026-11-22T19:00-03:00; sin carátula GPT: pendiente) | contenido/borradores/largo-bolivia-mar.json |

## Plan (JSON)

```json
{
 "version": 1,
 "canal": "linea-punteada",
 "zona": "America/Santiago",
 "actualizado": "2026-12-28T03:30:07.000Z",
 "semanas": [
  {
   "inicio": "2026-12-21",
   "fin": "2026-12-27",
   "rol": "cerrada"
  },
  {
   "inicio": "2026-12-28",
   "fin": "2027-01-03",
   "rol": "en-curso"
  },
  {
   "inicio": "2027-01-04",
   "fin": "2027-01-10",
   "rol": "en-curso"
  }
 ],
 "ranuras": [
  {
   "fecha": "2026-11-05",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La Haya repartió el mar entre Perú y Chile… menos 5 canchas de arena",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-05-frontera-triangulo-terrestre.json",
   "videoId": "xl1dVN0KX7Q",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "lanzamiento: tema fuerte de Chile/Perú con disputa viva",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-05",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile y Argentina pelearon un lago por una frase escrita en 1902",
   "tipo": "serie",
   "serie": "La línea que falta",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-05-frontera-laguna-del-desierto.json",
   "videoId": "8rm7lrivW0Q",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "abre la serie del laudo de 1902 (sigue Campo de Hielo)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-06",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué hay una isla argentina a solo 3,5 km de Uruguay?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-05-frontera-martin-garcia.json",
   "videoId": "6LgYD_Ae5qI",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "audiencia AR/UY; tratado del 19-11-1973 cumple aniversario la semana del 16",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-06",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué en esta plaza cambias de país sin mostrar un solo papel?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-05-frontera-rivera-livramento.json",
   "videoId": "p-0rgosOKdg",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "audiencia UY/BR; frontera urbana (formato distinto a los anteriores)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-07",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile y Argentina tienen un tramo de frontera que todavía no existe",
   "tipo": "serie",
   "serie": "La línea que falta",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-06-frontera-campo-de-hielo.json",
   "videoId": "o3yQPPqXoQA",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "continúa Laguna del Desierto (mismo laudo 1902); demarcación sigue pendiente (T13, 2026-09-07). Adelantado del 11-08: salió del diario del 11-06 y ruta aún no pasó revisión",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-07",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bolivia tiene Armada… y no tiene mar",
   "tipo": "evergreen",
   "serie": "El mar de Bolivia",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-07-frontera-bolivia-tiene-armada-y-no-tiene-mar.json",
   "videoId": "FM9aJ326bHU",
   "referente": "Ñerd (contradicciones de país)",
   "porQue": "audiencia BO/CL; contradicción en una frase (idea 14); adelantado del 11-15 porque lugar sigue sin revisión v2",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-08",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La guerra por un petróleo que no estaba",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-07-frontera-la-guerra-por-un-petroleo-que-no-estaba.json",
   "videoId": "-c96F_ywLkM",
   "referente": "Ñerd (guerras y límites)",
   "porQue": "audiencia BO/PY, línea de 1938 dibujable (idea 15); adelantado del 11-13 porque ruta sigue sin revisión v2",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-08",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Uruguay nació de un empate",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-07-frontera-por-que-ningun-uruguayo-firmo.json",
   "videoId": "fKFCTNMk7iQ",
   "referente": "Ñerd (origen de países)",
   "porQue": "audiencia UY/AR que ya llegó con Martín García y Rivera (idea 18); adelantado del 11-10; guion renderizado en GitHub Actions",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-08",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "Caminó 28 años para volver a casa. ¿Qué lo frenó?",
   "tipo": "contingente",
   "serie": "Del estrecho al canal",
   "contingencia": {
    "hecho": "Karl Bushby llega a Hull (fin de la caminata Punta Arenas → Hull)",
    "fecha": "2026-11-02",
    "url": "https://www.emol.com/noticias/Tendencias/2026/11/02/1215855/karl-bushby-llega-ciudad-natal.html"
   },
   "estado": "listo",
   "guion": "contenido/borradores/largo-bushby.json",
   "videoId": null,
   "referente": "GeoGlobeTales (Bushby, 61 M)",
   "porQue": "primer largo nativo 16:9 (ruta B 4.000 h; mid-rolls ~3:57 y ~6:40); render hecho 03:58, 8:44, 6 capítulos; subir 19:00",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-09",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La frontera más vigilada de Europa se abrió por un papel mal leído",
   "tipo": "contingente",
   "serie": null,
   "contingencia": {
    "hecho": "37 años de la caída del Muro de Berlín (9-11-1989): Schabowski anunció la apertura 'desde ya'",
    "fecha": "2026-11-09",
    "url": "https://elordenmundial.com/hoy-en-la-historia/9-noviembre/9-de-noviembre-de-1989-caida-del-muro-de-berlin/"
   },
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-07-frontera-la-frontera-mas-vigilada-de-europa-se.json",
   "videoId": "VgecejtBkTo",
   "referente": "Ñerd (fronteras absurdas)",
   "porQue": "efeméride el mismo día; ángulo propio (el error de la conferencia), no 'cayó el muro'",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-09",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Unos soldados entraron a un país sin ejército",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-08-frontera-soldados-entraron-a-un-pais-sin-ejercito.json",
   "videoId": null,
   "referente": "Ñerd (fronteras absurdas)",
   "porQue": "renderizado en GitHub Actions (40 min), en bandeja; programar cuando se libere el cupo de subida",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-10",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué estas dos islas están a 3,8 km… y a 21 horas de distancia?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (¿por qué está ahí?)",
   "porQue": "cola de la nube de a uno (producir.yml); por-que-estas-dos-islas-estan-a-3-8-km",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-10",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué un francés firmó el tratado que partió a Panamá en dos?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (origen de países)",
   "porQue": "cola de la nube de a uno (producir.yml); por-que-un-frances-firmo-el-tratado",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-11",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué México recuperó tierra de Texas moviendo un río?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (fronteras absurdas)",
   "porQue": "cola de la nube de a uno (producir.yml); por-que-mexico-recupero-tierra-de-texas; protagonista México",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-11",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "lugar",
   "tema": "La ciudad más alta del mundo existe por el oro",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "investigado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (¿por qué está ahí?)",
   "porQue": "audiencia PE; récord verificable con NASA (idea 16)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-12",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Venezuela reclama dos tercios de Guyana por un laudo de 1899",
   "tipo": "contingente",
   "serie": null,
   "contingencia": {
    "hecho": "La CIJ prepara el fallo Guyana c. Venezuela (audiencias terminadas en mayo de 2026; fallo esperado entre noviembre de 2026 y enero de 2027; consultado 2026-11-05)",
    "fecha": "2026-11-05",
    "url": "https://oilnow.gy/featured/guyana-government-expects-world-court-ruling-as-early-as-november-2026-in-essequibo-border-case/"
   },
   "estado": "idea",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (disputas vivas)",
   "porQue": "si la CIJ anuncia fecha de lectura, se mueve al día del fallo; solo hechos, dos versiones",
   "bloqueo": "tema sensible: guion con revisión de neutralidad; si no hay novedad de la CIJ, entra el reemplazo (Bolivia tiene Armada… y no tiene mar)"
  },
  {
   "fecha": "2026-11-12",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "ruta",
   "tema": "La Panamericana va de Alaska a Ushuaia… menos 100 km de selva",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "idea",
   "guion": null,
   "videoId": null,
   "referente": "GeoGlobeTales (rutas imposibles)",
   "porQue": "ruta continental con contradicción clara; Bushby cruzó ese tramo (cruce con la serie)",
   "bloqueo": "verificar largo del Tapón del Darién con 2 fuentes"
  },
  {
   "fecha": "2026-11-13",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "lugar",
   "tema": "Panamá se separó de Colombia y el tratado del canal lo firmó un francés",
   "tipo": "contingente",
   "serie": "Del estrecho al canal",
   "contingencia": {
    "hecho": "Independencia de Panamá (3-11-1903) y tratado Hay–Bunau-Varilla (18-11-1903): 123 años",
    "fecha": "2026-11-18",
    "url": "https://history.state.gov/milestones/1899-1913/panama-canal"
   },
   "estado": "investigado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (origen de países)",
   "porQue": "entre los dos aniversarios; cierra la serie del estrecho al canal (idea 19)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-13",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "ruta",
   "tema": "Salió caminando de Punta Arenas y tardó 28 años en llegar a su casa",
   "tipo": "contingente",
   "serie": "Del estrecho al canal",
   "contingencia": {
    "hecho": "Karl Bushby llega a Hull a pie tras 28 años (salió de Punta Arenas en 1998)",
    "fecha": "2026-11-02",
    "url": "https://www.itv.com/news/calendar/2026-11-02/adventurer-arrives-back-in-home-city-after-28-year-walk-round-the-world"
   },
   "estado": "dirigido",
   "guion": "contenido/borradores/ruta-bushby.v2.json",
   "videoId": null,
   "referente": "GeoGlobeTales (Bushby, 61 M)",
   "porQue": "contingencia ITV 2026-11-02 (se enfría; desplazado desde el 11-08); tema probado con 61 M; abre la serie y precede al largo del 11-15",
   "bloqueo": "plantilla ruta debe pasar revisión v2 (hoja de contacto) antes del render"
  },
  {
   "fecha": "2026-11-14",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "ruta",
   "tema": "El náufrago que inspiró a Robinson Crusoe: cómo lo encontraron en 1709",
   "tipo": "serie",
   "serie": "Robinson",
   "contingencia": null,
   "estado": "idea",
   "guion": null,
   "videoId": null,
   "referente": "GeoGlobeTales (historias de náufragos)",
   "porQue": "ruta marítima Juan Fernández; abre mini-serie que cierra el 11-15 (idea 6)",
   "bloqueo": "falta fuente primaria (diario de Woodes Rogers, 1712)"
  },
  {
   "fecha": "2026-11-14",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "lugar",
   "tema": "Dos países se pelean por cuál es la ciudad más austral del mundo",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "investigado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (récords con trampa)",
   "porQue": "audiencia CL/AR, la de los 2 primeros videos (idea 17)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-15",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "lugar",
   "tema": "Los olvidaron en una isla 3 años: el rey de Clipperton",
   "tipo": "serie",
   "serie": "Clipperton",
   "contingencia": null,
   "estado": "dirigido",
   "guion": "contenido/borradores/lugar-clipperton-1917.v2.json",
   "videoId": null,
   "referente": "Ñerd (historias humanas con mapa)",
   "porQue": "abre la serie Clipperton (desplazado desde el 11-07); orden intercambiado por plantilla pendiente",
   "bloqueo": "plantilla lugar debe pasar revisión v2"
  },
  {
   "fecha": "2026-11-15",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "lugar",
   "tema": "Selkirk nunca pisó la isla que lleva su nombre",
   "tipo": "serie",
   "serie": "Robinson",
   "contingencia": null,
   "estado": "investigado",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd (nombres con trampa)",
   "porQue": "cierra la mini-serie Robinson 30 h después (idea 6)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-15",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "El mar de Bolivia: 147 años sin costa, explicados en el mapa",
   "tipo": "serie",
   "serie": "El mar de Bolivia",
   "contingencia": null,
   "estado": "idea",
   "guion": null,
   "videoId": null,
   "referente": "Ñerd / GeoGlobeTales",
   "porQue": "la discusión del Short de Bolivia (11-07) concentra los comentarios; plantilla largo ya existe",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-16",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Bolivia le cedió a Argentina una tierra que tenía Chile?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-bolivia-le-cedio-a-argentina.json",
   "videoId": "3h3TrcAovjo",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-16",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Brasil le regaló a Uruguay la mitad de una laguna?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-brasil-le-regalo-a-uruguay.json",
   "videoId": "O_KDr4jde5I",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-17",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Canadá y Dinamarca se pelearon 49 años con botellas?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-canada-y-dinamarca-se-pelearon.json",
   "videoId": "BeCwdH7LNTE",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-17",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué este campo era India dentro de Bangladesh dentro de India?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-este-campo-era-india-dentro.json",
   "videoId": "MEF86DU9LJU",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-18",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué el aeropuerto de Basilea, en Suiza, está en Francia? (reemplaza a Llívia, rechazado por el revisor)",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-el-aeropuerto-de-basilea.json",
   "videoId": "ZKqxq-MNFOQ",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-18",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué este pueblo fue de dos países y de ninguno durante 104 años?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-este-pueblo-fue-de-dos-paises.json",
   "videoId": "H_GCB9B5Uc0",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-19",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué este templo es de Camboya si su escalera sube de Tailandia?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-este-templo-es-de-camboya-si-su.json",
   "videoId": "dNIhjwrpjQM",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-19",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Vice City existe: la Florida real detrás del mapa de GTA 6",
   "tipo": "contingente",
   "serie": null,
   "contingencia": {
    "texto": "Lanzamiento de GTA 6 (19-11-2026)",
    "url": "https://www.rockstargames.com/VI",
    "fecha": "2026-11-19"
   },
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-vice-city-existe-gta6.json",
   "videoId": "jnc7fW2GaT8",
   "referente": "https://www.youtube.com/shorts/9Y5bltTFVZI",
   "porQue": "fórmula directa + ola de GTA 6 (cero material de Rockstar)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-20",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué ningún país quiere estos 2.000 km² de desierto?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-ningun-pais-quiere-estos-2-000.json",
   "videoId": "3mOOPlFK1Og",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-20",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué para llegar a este pueblo de EE. UU. hay que cruzar Canadá?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-para-llegar-a-este-pueblo-de-ee.json",
   "videoId": "q0yKd9tZOfs",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-21",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Paraguay y Brasil hundieron la frontera que se disputaban?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-paraguay-y-brasil-hundieron.json",
   "videoId": "PMZlRn8sJzU",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-21",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué tres países son dueños del mismo mar a la vez?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-tres-paises-son-duenos-del-mismo.json",
   "videoId": "D3-DI5qFfzs",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-22",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Un español llegó primero a Brasil. ¿Por qué Brasil habla portugués?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-un-espanol-llego-primero-a-brasil.json",
   "videoId": "2GG8WgFkypA",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "evergreen verificado (contenido/verificaciones/); sin contingencia esta semana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-22",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Rapa Nui está a 3.500 km de Chile. ¿Por qué es chilena?",
   "tipo": "evergreen",
   "serie": "lote fórmula directa 1/6 (bandera: sí)",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-rapa-nui-chilena.json",
   "videoId": "DT-JWRpuALo",
   "referente": "https://www.youtube.com/shorts/Fijc7yJXIz8",
   "porQue": "lote de prueba de la fórmula directa",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-22",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "A Bolivia le ofrecieron el mar 5 veces. ¿Qué falló?",
   "tipo": "serie",
   "serie": "El mar de Bolivia",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/borradores/largo-bolivia-mar.json",
   "videoId": "OA5sbBsUMHU",
   "referente": null,
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-23",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Malvinas: a 500 km de Argentina y 12.700 de Londres",
   "tipo": "evergreen",
   "serie": "lote 2/6 (bandera: no)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-malvinas-500-km.json",
   "videoId": "qiIzAO6oFqU",
   "referente": "https://www.youtube.com/shorts/F2VoOweP8DA",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-23",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Mendoza fue chilena 215 años. ¿Por qué hoy es argentina?",
   "tipo": "evergreen",
   "serie": "lote 3/6 (bandera: sí)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-mendoza-fue-chilena.json",
   "videoId": "75pQ9Z-EiKc",
   "referente": "https://www.youtube.com/shorts/9Y5bltTFVZI",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-24",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Tierra del Fuego está cortada con regla?",
   "tipo": "evergreen",
   "serie": "lote 4/6 (bandera: no)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-tierra-del-fuego-regla.json",
   "videoId": "CjCF53JgcIY",
   "referente": "https://www.youtube.com/shorts/AQFGqi3t73o",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-24",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Tres países reclaman la misma Antártida hasta el Polo Sur",
   "tipo": "evergreen",
   "serie": "lote 5/6 (bandera: sí)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-antartida-tres-reclamos.json",
   "videoId": "L2FQ-4_oGeU",
   "referente": "https://www.youtube.com/shorts/9Y5bltTFVZI",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-25",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Paraguay tiene un departamento con nombre de presidente de EE. UU.",
   "tipo": "evergreen",
   "serie": "lote 6/6 (bandera: no)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-presidente-hayes-paraguay.json",
   "videoId": "saWVBOhFN5U",
   "referente": "https://www.youtube.com/shorts/EDCfVGL8NzI",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-25",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile mide 4.270 km de largo y solo 90 km en su parte más angosta",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: sí)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-forma-de-chile.json",
   "videoId": "cWbAjgCysMU",
   "referente": "https://www.youtube.com/shorts/9Y5bltTFVZI",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-26",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Venezuela reclama dos tercios de Guyana: el Esequibo",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: no)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-esequibo-dos-tercios.json",
   "videoId": "BiZoEyHu2jM",
   "referente": "https://www.youtube.com/shorts/yhyz06uBbw0",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-26",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué dos Osborn mediaron por el Estrecho de Magallanes?",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: sí)",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-11-19-frontera-estrecho-de-magallanes-1881.json",
   "videoId": "t2H8xt9IU5Q",
   "referente": "https://www.youtube.com/shorts/XGmIcyDKEzY",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-27",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Todo esto era el Virreinato del Perú. ¿Cómo se partió?",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: no)",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-virreinato-del-peru.json",
   "videoId": "Wzkx2X0XuAU",
   "referente": "https://www.youtube.com/shorts/Z51DtnpA9K8",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-27",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "San Andrés es de Colombia, pero La Haya repartió su mar",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: sí)",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-san-andres-islas-y-mar.json",
   "videoId": "yehzyCHwXxI",
   "referente": "https://www.youtube.com/shorts/jO245y7O5u0",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-28",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Namibia tiene un brazo de 450 km que apunta a una cascada?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-namibia-tiene-un-brazo-de-450-km.json",
   "videoId": "OA10Y6KsnxM",
   "referente": "Ñerd (Shorts de frontera 2–3 min)",
   "porQue": "desplazado 18-11 por GTA 6 (tema extranjero)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-28",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Robinson Crusoe no existió, pero su isla está a 670 km de Chile",
   "tipo": "evergreen",
   "serie": "ritual 19-11 (bandera: no)",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-isla-robinson-crusoe.json",
   "videoId": "c5I-8_Jh4Hc",
   "referente": "https://www.youtube.com/watch?v=OvC__4eDylU",
   "porQue": null,
   "bloqueo": null
  },
  {
   "fecha": "2026-11-29",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Por qué Finlandia y Suecia torcieron su frontera por un faro?",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/backlog/frontera-por-que-finlandia-y-suecia-torcieron-su.json",
   "videoId": "iOL6dJBGA7U",
   "referente": "Ñerd",
   "porQue": "desplazado 18-11 por el lote (tema extranjero)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-29",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Iquique 1879: Perú ganó el combate, ¿y Chile lo celebra? (tráiler del largo)",
   "tipo": "evergreen",
   "serie": "Iquique 1879 (bandera: sí)",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-19-frontera-iquique-1879-trailer.json",
   "videoId": "hOaASeOx1Pk",
   "referente": "https://www.youtube.com/watch?v=2gtM4uVoSl8",
   "porQue": "Short tráiler del largo de las 19:00; related video al largo cuando sea público",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-29",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "Iquique 1879: el combate que Perú ganó y Chile celebra",
   "tipo": "evergreen",
   "serie": "Iquique 1879",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/borradores/largo-iquique-1879.json",
   "videoId": "3699jF6jxyg",
   "referente": "https://www.youtube.com/watch?v=2gtM4uVoSl8",
   "porQue": "GUION.md §10 (apertura con escena); carátula GPT salida/caratulas/iquique-1879.png; medir vs Bushby y Panamericana",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-30",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Cristo de los Andes celebra una guerra que nunca ocurrió 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-cristo-redentor-andes.json",
   "videoId": "NDmX-aLQ2Ng",
   "referente": "https://www.youtube.com/shorts/dMVhf5379s4",
   "porQue": "Chile+Argentina (80 %); bandera con ojos (A/B) · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-11-30",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Isla de Aves: 4 hectáreas y 200 millas de mar. ¿Isla o roca? 🇻🇪🇩🇲",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-isla-de-aves.json",
   "videoId": "9izEEli7_g4",
   "referente": "https://www.youtube.com/shorts/jO245y7O5u0",
   "porQue": "20 % LatAm no chileno; reemplaza a \"10 centavos\" (revisor 3,86 → reserva) · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-01",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Un francés se proclamó rey de la Araucanía. Chile lo declaró loco 🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-rey-de-la-araucania.json",
   "videoId": "r4oylwCW6IM",
   "referente": "https://www.youtube.com/watch?v=9xdaFZl_zwk",
   "porQue": "Chile; anécdota + humor seco · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-01",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Uruguay todavía reclama dos pedazos que administra Brasil 🇺🇾🇧🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-uruguay-reclama-a-brasil.json",
   "videoId": "8Zy4BvGSUaU",
   "referente": "https://www.youtube.com/watch?v=KopaQVi4LVc",
   "porQue": "disputa viva LatAm; bandera con ojos · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-02",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El lago más grande de Chile se llama distinto en Argentina 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-lago-con-dos-nombres.json",
   "videoId": "hhYHnBXFPjE",
   "referente": "https://www.youtube.com/shorts/TquxttS76_Q",
   "porQue": "Chile+Argentina; bandera con ojos · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-02",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Ecuador se dice amazónico. ¿Por qué no llega al Amazonas? 🇪🇨🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-ecuador-perdio-su-amazonia.json",
   "videoId": "nM5kAOPMiaY",
   "referente": "https://www.youtube.com/shorts/9YgSOT0Ce4w",
   "porQue": "vecinos LatAm con demanda (177 K) · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-02",
   "hora": "20:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Para llegar en auto a Ushuaia hay que salir de Argentina",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/borradores/frontera-ushuaia-por-chile.json",
   "videoId": "V9r7aHUI6Is",
   "referente": "https://www.youtube.com/shorts/izJ7BzH8uwc",
   "porQue": "ranura extra: prototipo 26-11 con medios + vozRitmo, primer dinámico del A/B 01-12",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-03",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Puerto del Hambre: la fundó España, la bautizó un inglés 🇨🇱🇬🇧",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-puerto-del-hambre.json",
   "videoId": "Lfupc3DEhCc",
   "referente": "https://www.youtube.com/shorts/7N0LQwZIPII",
   "porQue": "Chile; día de la lectura del lote · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-03",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bolivia: capital en Sucre, gobierno en La Paz. ¿Por qué? 🇧🇴",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-bolivia-dos-capitales.json",
   "videoId": "5BgMFoY3ms8",
   "referente": "https://www.youtube.com/shorts/XcZV6DpldlU",
   "porQue": "vecino; bandera con ojos · A/B 01-12: grupo DIRECTO (control)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-04",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Perú y Bolivia fueron un solo país. ¿Quién lo deshizo? 🇵🇪🇧🇴🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-12-01-frontera-confederacion-peru-boliviana-dinamico.json",
   "videoId": "dxS-KE4SVdk",
   "referente": "https://www.youtube.com/shorts/Llin2lpS2d4",
   "porQue": "Chile+vecinos, outlier 3,8 M; bandera con ojos · A/B 01-12: versión DINÁMICA (medios + vozRitmo +18%); la anterior _Ne5HnKj0ZE quedó privada sin fecha",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-04",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El primer bebé de la Antártida nació en 1978. ¿Para qué? 🇦🇷🇨🇱🇦🇶",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-12-01-frontera-primer-bebe-antartico-dinamico.json",
   "videoId": "w-Q-GXt6CtM",
   "referente": "https://www.youtube.com/shorts/POGA2KBk01I",
   "porQue": "Chile+Argentina; outlier Ñerd 377 K · A/B 01-12: versión DINÁMICA (medios + vozRitmo +18%); la anterior XXujy4zU1CQ quedó privada sin fecha",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-05",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Tierra del Fuego: un rumano tuvo su propia moneda de oro 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-12-01-frontera-julius-popper-tierra-del-fuego-dinamico.json",
   "videoId": "upHkpRxwCmY",
   "referente": "https://www.youtube.com/shorts/AQFGqi3t73o",
   "porQue": "Chile+Argentina; bandera con ojos · A/B 01-12: versión DINÁMICA (medios + vozRitmo +18%); la anterior k0EaY-e9muM quedó privada sin fecha",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-05",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Ayacucho: España cayó en horas, pero la paz tardó 55 años 🇵🇪🇪🇸",
   "tipo": "contingente",
   "serie": null,
   "contingencia": {
    "hecho": "Batalla de Ayacucho (9-12-1824), 202 años",
    "fecha": "2026-12-09",
    "url": "https://es.wikisource.org/wiki/Capitulaci%C3%B3n_de_Ayacucho"
   },
   "estado": "programado",
   "guion": "contenido/guiones/2026-12-01-frontera-ayacucho-1824-dinamico.json",
   "videoId": "M_887cU1K7M",
   "referente": "https://www.youtube.com/shorts/Z51DtnpA9K8",
   "porQue": "efeméride 202 años (9-12), justo antes de la fecha · A/B 01-12: versión DINÁMICA (medios + vozRitmo +18%); la anterior NuQ0EgEtXPk quedó privada sin fecha",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-06",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El salitre pagó casi la mitad de Chile. ¿Por qué hoy son ruinas? 🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-12-01-frontera-salitre-pueblos-fantasma-dinamico.json",
   "videoId": "E7PSdktMw3k",
   "referente": "https://www.youtube.com/watch?v=j-oIDQ6iLSU",
   "porQue": "Chile · A/B 01-12: versión DINÁMICA (medios + vozRitmo +18%); la anterior ELKwan-w5CA quedó privada sin fecha",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-06",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile contó 400 tanques peruanos contra 40. ¿Y la guerra? 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": "La Guerra del Pacífico en el mapa",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/guiones/2026-11-26-frontera-peru-1975-trailer.json",
   "videoId": "UJnyNDe-V-0",
   "referente": "https://www.youtube.com/shorts/hYzFaRO0_C8",
   "porQue": "Short tráiler del largo (GUION §10); related video → largo",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-06",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "1975: Perú tenía más tanques. ¿Por qué no hubo guerra con Chile?",
   "tipo": "evergreen",
   "serie": "La Guerra del Pacífico en el mapa",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/borradores/largo-peru-1975.json",
   "videoId": "y4wxbNrVtVo",
   "referente": "https://www.youtube.com/watch?v=XjDbQw-Qn7I",
   "porQue": "largo dominical (horas YPP); apertura con escena (Tacna, 29-8-1975); 8:57",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-07",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Puerto Williams o Ushuaia: ¿cuál es la ciudad más austral? 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-puerto-williams-vs-ushuaia.json",
   "videoId": "TJkoZ0Rw8y0",
   "referente": "https://www.youtube.com/watch?v=4vNyBy_Bfm0",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-07",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "En auto a Punta Arenas sin barco hay que salir de Chile 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-santiago-punta-arenas-por-argentina.json",
   "videoId": "uVQ0nHO26JI",
   "referente": "https://www.youtube.com/shorts/izJ7BzH8uwc",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-08",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Pisco es ciudad en Perú y pueblo en Chile: ¿de quién es? 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-pisco-chile-peru.json",
   "videoId": "XFC4A-FJeLs",
   "referente": "https://www.youtube.com/shorts/V9r7aHUI6Is",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-08",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Huáscar es peruano, pero flota en Chile desde 1879 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-huascar.json",
   "videoId": "SWR-tOLjGls",
   "referente": "https://www.youtube.com/shorts/V9r7aHUI6Is",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-09",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "1978: Chile y Argentina a horas de la guerra por el Beagle 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-beagle-1978.json",
   "videoId": "vZ8gHNSf5Vc",
   "referente": "https://www.youtube.com/shorts/hYzFaRO0_C8",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-09",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bolivia no tiene mar, pero tiene puerto: está en Arica, Chile 🇧🇴🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-bolivia-puerto-arica.json",
   "videoId": "xFLCviU79qA",
   "referente": "https://www.youtube.com/shorts/JdUCY8-PSU8",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-10",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chiloé era de España cuando Bolivia ya era independiente 🇨🇱🇪🇸",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-chiloe-1826.json",
   "videoId": "vlmOYgApkUQ",
   "referente": "https://www.youtube.com/shorts/Z51DtnpA9K8",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-10",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Valdivia 1960: el terremoto que mató gente en Argentina 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-valdivia-1960.json",
   "videoId": "8_ObWmfpg5Y",
   "referente": "https://www.youtube.com/watch?v=kLklN9-qllA",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-11",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Ojos del Salado: ¿el volcán más alto del mundo? 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-ojos-del-salado.json",
   "videoId": "cvcQZrIsbaI",
   "referente": "https://www.youtube.com/shorts/9Y5bltTFVZI",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-11",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile firmó en 1881 y la Patagonia quedó del lado argentino 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-patagonia-1881.json",
   "videoId": "2fnKRmQHQ6M",
   "referente": "https://www.youtube.com/shorts/XGmIcyDKEzY",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-12",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El ejército que liberó Chile se armó en Mendoza 🇦🇷🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-cruce-de-los-andes.json",
   "videoId": "0ACVBtp-Xrg",
   "referente": "https://www.youtube.com/watch?v=2gtM4uVoSl8",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-12",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Antes los chilenos compraban en Mendoza. Ahora, al revés 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-compras-cordillera.json",
   "videoId": "lHn0tXKi7do",
   "referente": "https://www.youtube.com/watch?v=PDNiypHrvns",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo C (clásica 110–140 s, +8%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-13",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿Manjar o dulce de leche? Chile y Argentina se lo pelean 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-manjar-dulce-de-leche.json",
   "videoId": "PLlpNiP0TiE",
   "referente": "https://www.youtube.com/shorts/V9r7aHUI6Is",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-13",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile tomó Lima en 3 días. A él no lo atrapó en 3 años 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": "La Guerra del Pacífico en el mapa",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/guiones/2026-12-07-frontera-lima-1881-trailer.json",
   "videoId": "eFn2FvREkMg",
   "referente": "https://youtube.com/watch?v=cBHvE-Cv3g0",
   "porQue": "Chile + vecino · A/B duración 07-12: brazo D (directa 70–90 s, +18%); medios[]; revisor aprobado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-13",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "Chile tomó Lima en 3 días. A este general no lo atrapó nunca",
   "tipo": "evergreen",
   "serie": "La Guerra del Pacífico en el mapa",
   "contingencia": null,
   "estado": "publicado",
   "guion": "contenido/borradores/largo-lima-1881.json",
   "videoId": "JKpJDX1lN6Q",
   "referente": null,
   "porQue": "largo semanal (horas YPP); carátula GPT lima-1881-c; render producir-largo.yml run 47749560250",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-14",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Grau y Prat",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": null,
   "videoId": "CY28-6RNBlE",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-14",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Los libros de la Biblioteca de Lima",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "publicado",
   "guion": null,
   "videoId": "IXH2dtVCeZM",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-15",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Gracias a la vida",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "i5XhbhB_nCY",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-15",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La iglesia de Eiffel en Arica",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "vGxdSL8OpVw",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-15",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "LARGO: El Huáscar era del Perú. ¿Por qué lo tiene Chile? (plan B: Tacna vuF0hcjN88M)",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "en-produccion",
   "guion": null,
   "videoId": null,
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "largo semanal",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-16",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Copa América por penales",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "L0ju6PKWHSE",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-16",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Perú que quedó en Arica",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "PiEilSxhUA8",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-17",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La Covadonga",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "SJdfVwuofMQ",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-17",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Santiago y Mendoza: otra hora en invierno",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "en-guion",
   "guion": null,
   "videoId": null,
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-18",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Laguna del Desierto",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "privado-sin-fecha (ops lo programa)",
   "guion": null,
   "videoId": "5aj77ilChmY",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-18",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Futaleufú",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "xaWyiQNUJCs",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-19",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Neruda cruza los Andes",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "cDGv9O4T6XM",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-19",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "O'Higgins murió en Lima",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "3oS4mSQkoKM",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-20",
   "hora": "11:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Tráiler Tacna",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "ZI1qRUH4TQw",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-20",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La Bandera de los Andes",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "LZKuM6BMoQQ",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "fórmula Chile+vecino; A/B D vs C",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-20",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "LARGO: Tacna volvió al Perú y Arica no (v3)",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": null,
   "videoId": "_aVNqadN5X4",
   "referente": "Ushuaia V9r7aHUI6Is / Huáscar SWR-tOLjGls",
   "porQue": "largo semanal",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-21",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile, 2.º comprador de yerba mate argentina. El 1.º: Siria 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-21-1200-frontera-yerba-mate-chile.json",
   "videoId": "8GhdOE9f3bw",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-21",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Compuso el himno del Perú y vivió 40 años en Chile. ¿Por qué? 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-21-1800-frontera-alcedo-himno-peru.json",
   "videoId": "q5byGc6rtjk",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-22",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Constitución argentina: la inspiró un libro impreso en Chile 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-22-1200-frontera-alberdi-bases-valparaiso.json",
   "videoId": "HGfWtjQY_gk",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-22",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bolivia honra a Abaroa el día que Calama celebra ser chilena 🇧🇴🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-22-1800-frontera-abaroa-calama.json",
   "videoId": "JouFpulcgtc",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-23",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Perú dijo ganar 50 mil km² de mar y Chile, perder 20 mil 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-23-1200-frontera-la-haya-2014-ambos-ganaron.json",
   "videoId": "r0CClRwoeXM",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-23",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bariloche empezó como el almacén de un chileno de Osorno 🇦🇷🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-23-1800-frontera-bariloche-chileno.json",
   "videoId": "E1m5sCWDh3U",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-24",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Vetaron a Mercedes Sosa en Viña y cantó una canción chilena 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-24-1200-frontera-todo-cambia-numhauser.json",
   "videoId": "bV8ucrM0Sak",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-24",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La independencia del Perú zarpó de Valparaíso, Chile 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-24-1800-frontera-expedicion-libertadora-valparaiso.json",
   "videoId": "gJoC1c5xeVA",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-25",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El coro del himno de Chile lo escribió un nacido en Argentina 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-25-1200-frontera-vera-y-pintado-himno.json",
   "videoId": "w-waVjphZUg",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-25",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "52 mil chilenos se atendieron en un hospital de Tacna, Perú 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-25-1800-frontera-arica-tacna-cruce.json",
   "videoId": "F8-herEBgac",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-26",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "José Miguel Carrera: prócer en Chile, fusilado en Mendoza 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-26-1200-frontera-carrera-fusilado-mendoza.json",
   "videoId": "HK4ADvmj76o",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-26",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Chile y Bolivia no tienen embajadores desde 1978. ¿Por qué? 🇨🇱🇧🇴",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-26-1800-frontera-chile-bolivia-sin-embajadores.json",
   "videoId": "1fmV1mc4Q-g",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-27",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Antofagasta era un puerto boliviano lleno de chilenos 🇧🇴🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-27-1200-frontera-antofagasta-boliviana.json",
   "videoId": "NoU3aiv9HB8",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-27",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "1978: dos soldados, una boda y una guerra que no fue 🇦🇷🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-27-1800-frontera-beagle-1978-trailer.json",
   "videoId": "G7v5MmT0DSk",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-27",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "A horas de la guerra: Chile y Argentina, diciembre de 1978",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-27-1900-largo-beagle-1978.json",
   "videoId": "RrEzIyM2fiE",
   "referente": "Ushuaia V9r7aHUI6Is (paradoja práctica Chile+vecino)",
   "porQue": "semana 21→27, todo directa (A/B 17-12)",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-28",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Creían estar a un paso de los valles de Chile: Andes, 1972 🇺🇾🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-28-1200-frontera-andes-1972-arriero.json",
   "videoId": "tZrXpSBYH_c",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-28",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Disney dibujó a Chile como un avioncito. Pepo creó a Condorito 🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-28-1800-frontera-condorito-disney.json",
   "videoId": "rTW8L86v490",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-29",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El arquero que Colo-Colo le prestó a Alianza Lima en 1987 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-29-1200-frontera-alianza-colo-colo-1987.json",
   "videoId": "rb_3lqxzQ3U",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-29",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Butch Cassidy fue estanciero en Argentina y huyó por Chile 🇦🇷🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-29-1800-frontera-butch-cassidy-cholila.json",
   "videoId": "eR3_3ZM0_TA",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-30",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Violeta Parra contestaba el teléfono con «Mar para Bolivia» 🇨🇱🇧🇴",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-30-1200-frontera-violeta-parra-run-run-bolivia.json",
   "videoId": "Z1AobVB8Asc",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-30",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El autor de El Principito no lo vio en los Andes. Un niño sí 🇨🇱🇦🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-30-1800-frontera-guillaumet-andes.json",
   "videoId": "cY42R6GsSQ4",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-31",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El himno de Valparaíso que llevó lejos un peruano del Callao 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-31-1200-frontera-joya-del-pacifico-lucho-barrios.json",
   "videoId": "qTdxLO-aYrg",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2026-12-31",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "A los hombres de Shackleton los salvó un chileno: Luis Pardo 🇨🇱🇦🇶",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2026-12-31-1800-frontera-piloto-pardo-shackleton.json",
   "videoId": "B7Bk5n5uzHk",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-01",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Dakar corrió 11 años en Sudamérica, lejos de Dakar 🇦🇷🇨🇱🇵🇪🇧🇴",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-01-1200-frontera-dakar-sin-africa.json",
   "videoId": "q3MiTj7OwaI",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-01",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Bolivia y Perú pelearon por un traje que Miss Chile usó antes 🇧🇴🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-01-1800-frontera-diablada-bolivia-peru-chile-v2.json",
   "videoId": "VSGxUArouNI",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-02",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "El Che entró a Chile en moto y siguió escondido en un baño 🇦🇷🇨🇱",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-02-1200-frontera-che-guevara-moto-chile.json",
   "videoId": "g-_2TVYw4XQ",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-02",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "Los Jaivas subieron un piano a Machu Picchu en helicóptero 🇨🇱🇵🇪",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-02-1800-frontera-jaivas-machu-picchu.json",
   "videoId": "m08u6m5Ou9I",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-03",
   "hora": "12:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "¿La papa es peruana o chilena? La pista la recogió Darwin 🇵🇪🇨🇱",
   "tipo": "evergreen",
   "serie": "Duelo por rounds",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-03-1200-frontera-duelo-papa-darwin.json",
   "videoId": "rPwOMcWDbSI",
   "referente": "Iqcuriosus, Perú vs Chile; Mapas Rotos (mecánica)",
   "porQue": "tráiler del duelo de las 19:00",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-03",
   "hora": "18:00",
   "formato": "short",
   "plantilla": "frontera",
   "tema": "La lambada fue furor como brasileña. La canción era boliviana 🇧🇴🇧🇷",
   "tipo": "evergreen",
   "serie": null,
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-03-1800-frontera-llorando-se-fue-kjarkas.json",
   "videoId": "EfW8rIzKKFw",
   "referente": null,
   "porQue": "semana 28-12→03-01; ritual del 24-12 sin web, nada verificado",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-03",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "Perú vs Chile: 6 rounds con documentos (y el último lo decides tú)",
   "tipo": "evergreen",
   "serie": "Duelo por rounds",
   "contingencia": "recurso de Perú ante la Corte Suprema de India (pisco): revisar el 02-01",
   "estado": "programado",
   "guion": "contenido/semana/2027-01-03-1900-largo-duelo-peru-chile.json",
   "videoId": "oNNvFGigAmE",
   "referente": "Iqcuriosus, Perú vs Chile; Mapas Rotos (mecánica)",
   "porQue": "prueba de 4 duelos, corte 25-01",
   "bloqueo": null
  },
  {
   "fecha": "2027-01-10",
   "hora": "19:00",
   "formato": "largo",
   "plantilla": "largo",
   "tema": "Chile vs Argentina: 8 rounds con documentos (el último lo decides tú)",
   "tipo": "evergreen",
   "serie": "Duelo por rounds",
   "contingencia": null,
   "estado": "programado",
   "guion": "contenido/semana/2027-01-10-1900-largo-duelo-chile-argentina.json",
   "videoId": "OudepOxiBoE",
   "referente": "Iqcuriosus, Perú vs Chile; Mapas Rotos (mecánica)",
   "porQue": "prueba de 4 duelos, corte 25-01",
   "bloqueo": null
  }
 ]
}
```
