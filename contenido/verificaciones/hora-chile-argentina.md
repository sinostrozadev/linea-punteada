# Verificación: hora-chile-argentina (2026-12-07)

Guion: `contenido/borradores/semana-1207/2026-12-13-1200-frontera-hora-chile-argentina.json` (dom 13-12 12:00, D). Reemplaza al guion "frontera más larga", rechazado.

| Afirmación | Fuente 1 | Fuente 2 | Confianza |
|---|---|---|---|
| Santiago y Mendoza están a unos 180 km | Cálculo haversine (-70,65/-33,45 y -68,84/-32,89) = 179,6 km | Coordenadas de en.wikipedia (Santiago, Mendoza) | Alta (medido) |
| Menos de dos grados de longitud, unos siete minutos de diferencia solar | Aritmética: 70,65° − 68,84° = 1,81°; 4 min por grado → 7,2 min | — | Alta (cálculo) |
| La hora oficial de Chile continental es, en invierno, la de cuatro horas al oeste de Greenwich (régimen fijado por decreto) | Decreto 98/2026 (régimen de hora oficial de Chile continental; considerando 2) https://www.diariooficial.interior.gob.cl/publicaciones/2026/07/02/44489-B/01/2833942.pdf | 24horas.cl, "Cambio al horario de invierno: esta es la HORA OFICIAL de Chile" (Chile continental en UTC-4 desde el 4-04-2026) | Alta |
| Santiago usa esa hora en invierno y en septiembre adelanta una hora | Decreto 98/2026 (mantiene el adelanto entre septiembre de 2026 y abril de 2029) | T13 2026 (adelanto el sábado 5-09-2026 a las 24:00; vuelve el 3-04-2027) | Alta |
| Argentina vive todo el año en UTC-3 aunque por su longitud le correspondería UTC-4 | en.wikipedia Time in Argentina (UTC-3 todo el año, Ley 26.350; posición geográfica correspondería a UTC-4) | UADE, informe CIS sobre el huso horario (propuesta de volver a UTC-4) | Alta |
| De abril a septiembre, cruzar por el Cristo Redentor es mover el reloj una hora | Deducción de las dos filas anteriores (UTC-4 vs UTC-3) | Decreto 98/2026 + Ley 26.350 | Alta |
| Salir a las 8 en julio, viaje de "unas seis horas" (estimación) → llegar a las 15 en Mendoza | Aritmética (8 + 6 + 1) ; la voz lo plantea como hipótesis y estimación ("si… el viaje toma unas seis horas") | — | Alta (no afirma la duración real del viaje) |
| En verano, Santiago la alcanza (UTC-3 en ambos) | T13 2026 / Decreto 98 | en.wikipedia Time in Argentina | Alta |
| Magallanes en la hora UTC-3 todo el año desde 2016 | Decreto 98/2026, considerandos 6–7 (decretos 253 y 1.820 —este último fechado en 2016 y publicado en 2017— y decreto 1.286 de 2018, que reguló el régimen) | Ministerio de Energía, "Gobierno anuncia horario único para la Región de Magallanes" ; BCN idNorma=1125760 | Alta |
| Aysén en UTC-3 todo el año desde 2025 | Decreto 98/2026, considerando 9 (decreto 93 de 2025: Aysén y Magallanes permanentemente en UTC-3) | 24horas.cl 2026 ("estas son las regiones que no deben realizar modificación") ; BioBio 12-07-2026 | Alta |
| El decreto de julio de 2026 mantiene el cambio de hora en el resto de Chile hasta abril de 2029 | Decreto 98, Diario Oficial 2-07-2026 | T13 2026 ("rige entre 2026 y abril de 2029") | Alta |

No se dice: año en que Argentina pasó a UTC-3 (fuentes discrepan: 1969, 1970, 1993); el proyecto Cobos de volver a UTC-4 (sin ley).
Referente: Ushuaia de Línea Punteada https://www.youtube.com/shorts/V9r7aHUI6Is (9.927 vistas en 4 días, 88 % visto; paradoja práctica Chile–Argentina), por indicación del revisor.
Medios: File:Vista Santiago, Parque Metropolitano, Santiago 20210808.jpg (CC BY-SA 4.0; agosto 2021, invierno) · File:General San Martín Park, Mendoza 01.jpg (CC BY-SA 4.0) · VIDEO File:Mules on Aconcagua-csY7s2QWnvY.webm (CC BY 3.0, Alan Arnette, desde 5 s; pie "MULAS · ACONCAGUA") · File:Paso Internacional Los Libertadores en invierno desde silla Juncalillo.jpg (CC BY-SA 4.0) · File:Plaza Muñoz Gamero,Punta Arenas, Chile - panoramio.jpg (CC BY 3.0).

## Ronda 2 (2026-12-07, tras el revisor: 3,71)
| Afirmación | Fuente 1 | Fuente 2 | Confianza |
|---|---|---|---|
| En agosto de 2025, Diputados aprobó pasar Argentina a UTC-4 en invierno, 151 votos contra 66; falta el Senado | Chequeado, "Cambio de huso horario en la Argentina: qué dice el proyecto de ley que aprobó Diputados" | Diario de Cuyo 22-08-2025 (151 a favor, 66 en contra, 8 abstenciones; ahora define el Senado) ; La Nación 21-08-2025 | Alta en la votación; estado en el Senado: no se halló tratamiento (Sitio Andino lo da pendiente) |
- Gancho con la consecuencia práctica en los primeros ~8 s ("Quien cruza, cambia el reloj").
- Remate neutro: "¿Quién debería mover el reloj: Chile, Argentina, o nadie?".
- Fuentes: se quitó la mención a la Ley 8.777; la hora oficial se atribuye al decreto.
- 192 palabras, ~83 s estimados.

## Ronda 3 — versión C (larga) para jue 17-12 18:00 (2026-12-15)
Guion: `contenido/borradores/semana-1214/2026-12-17-1800-frontera-hora-chile-argentina.json` (fórmula `clasica`, +8 %, 319 palabras, ~128,8 s estimados).

| Afirmación | Fuente 1 | Fuente 2 | Confianza |
|---|---|---|---|
| A mediados de julio (15-07-2026) el sol sale en Santiago a las 07:44 y en Mendoza a las 08:35 (hora local) | timeanddate.com/sun/chile/santiago y /argentina/mendoza (julio 2026): 07:44 y 08:35 | API sunrise-sunset.org (lat/lon de cada ciudad, 2026-07-15, tzid America/Santiago y America/Argentina/Mendoza): 07:44:16 y 08:35:46 | Alta (cálculo astronómico, dos calculadoras independientes) |
| Mendoza, más al este, ve el sol primero (en hora de Chile, 07:35 vs 07:44) | Deducción: 08:35 UTC-3 = 07:35 UTC-4; longitudes 68,84° O vs 70,65° O | Misma API (mediodía solar Mendoza 13:41 UTC-3 = 12:41 UTC-4; Santiago 12:48) | Alta |
| Argentina no cambia la hora desde 2009 (último horario de verano 2008-09; desde entonces UTC-3 todo el año) | Ley 26.350 (argentina.gob.ar; fija UTC-3) + en.wikipedia "Time in Argentina" (UTC-3 todo el año desde 2009) | El Cronista, "Cambio de hora en la Argentina: esta fue la última vez que se hizo en el país" ; informe UADE CIS | Alta (una fuente secundaria dice 2010: la voz dice "desde 2009", el año en que terminó el último horario de verano) |
| Túnel Cristo Redentor: unos 3 km, a más de 3.000 m, la frontera lo corta por la mitad | es.wikipedia "Túnel del Cristo Redentor" (3.080 m; 3.185 m s. n. m.; mitad en cada país) | PIARC, ponencia de Ramírez Torres y otros (túnel de 3.080 m a más de 3.000 m s. n. m.) | Alta |
| El proyecto Cobos (151–66, agosto 2025) sigue sin votarse en el Senado a diciembre de 2026 | Lista tz de IANA, M. Absatz 16-10-2025 ("yet to be approved in the Senate") | iProfesional y Sitio Andino ("resta su tratamiento en el Senado"); búsqueda del 15-12-2026 sin ninguna nota de tratamiento o sanción en el Senado | Media-alta (ausencia de evidencia; la voz dice "todavía no lo ha votado", no que esté caducado). Ojo: por la ley 13.640 la media sanción podría caducar a fines de feb-2027 |
| Decreto 98/2026: Chile continental cambia la hora hasta abril de 2029; Aysén y Magallanes en UTC-3 permanente | Diario Oficial 02-07-2026 (ver ronda 1) | T13 2026 ("entre 2026 y abril de 2029"); 24horas.cl 2026 (regiones sin cambio) | Alta (sin novedades al 15-12-2026) |

Quitado de la voz: años de Magallanes (2016) y Aysén (2025) — reduce fechas a 3 (2009, 2025, 2029); la tabla de ronda 1 los sigue respaldando.
No usado: privatización del complejo Horcones (Emol 27-11-2026): tema vivo y ajeno al reloj.
Medios nuevos: File:Tunel del Cristo Redentor - Chilean entrance.jpg (dominio público, 2008) · File:Switchbacks on the road up to Tunel del Cristo Redentor.jpg (dominio público, 2008). Sin video: `videos.mts buscar` no dio clips del paso/túnel con licencia.

## Ronda 2 de la versión C (2026-12-15, tras el revisor: 3,57)
- Sin hechos nuevos. "Por su longitud le correspondería la de cuatro" pasa a "según los especialistas, por su ubicación le correspondería una hora menos" (atribuido: informe UADE CIS y Chequeado; se dice de Argentina, no de Mendoza en particular).
- "En septiembre Chile adelanta y hasta abril Santiago y Mendoza marcan la misma hora": Decreto 98/2026 (adelanto de septiembre a abril) + Ley 26.350 (UTC-3 fija).
- "180 kilómetros en línea recta" (cálculo haversine, ronda 1). Viajero: 8:00 + unas 6 h = 14:00 en Chile = 15:00 en Mendoza.

## Ronda 3 de la versión C (2026-12-15) — apertura con hecho real
| Afirmación | Fuente 1 (primaria) | Fuente 2 | Confianza |
|---|---|---|---|
| En invierno el paso Cristo Redentor abre a las 9 en Argentina y a las 8 en Chile (misma apertura); horario de 9 a 21 hora argentina = 8 a 20 hora chilena, publicado por el gobierno argentino | argentina.gob.ar/node/503350, alerta oficial "Paso Internacional Cristo Redentor" del 31-05-2026: reapertura el 1-06 "a las 9 hs. de Argentina (8 hs. de Chile)"; horario "de 9 a 21 hs. de Argentina (8 a 20 hs. de Chile)" | iProfesional 29-05-2026 ("desde las 9:00 hasta las 21:00 (horario argentino)" / "a las 8:00 y cerrará a las 20:00 (horario chileno)"; la diferencia rige hasta septiembre); Los Andes, "¿Cuál es el nuevo horario del paso Cristo Redentor en invierno?" | Alta |
- La voz dice "en invierno" y "así lo publicó el gobierno argentino" (sin año, para no sumar fechas). El viajero hipotético salió del guion.
