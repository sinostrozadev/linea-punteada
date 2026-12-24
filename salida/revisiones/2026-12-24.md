# Revisión 2026-12-24 · ritual del jueves en la nube · semana 28-12 → 03-01: 0 guiones aprobados, 13 vacías

## Detectado
- **Sin acceso web en el entorno de la rutina (segunda vez, tras el 17-12).** curl a Memoria Chilena, BCN, Wikipedia y Google: 403 del proxy;
  WebFetch: el host no resuelve. WebSearch responde, pero solo con resúmenes, que no son fuente primaria abierta. Sin verificación ni revisor
  que abra fuentes, no se aprueba nada (regla "ranura vacía antes que guion malo").
- Métricas (api.json 24-12), Shorts públicos del 17 al 23-12:

| Fecha | Título | Vistas | % visto | Subs |
|---|---|---|---|---|
| 12-17 | La Covadonga era española, peleó por Chile y yace en Perú | 1.386 | 89 | 1 |
| 12-17 | Santiago y Mendoza: a 180 km, y en invierno con otra hora | 1.063 | 35 | 2 |
| 12-18 | Argentina devolvió la bandera chilena, no Laguna del Desierto | 1.596 | 61 | 2 |
| 12-18 | El Futaleufú nace en una represa argentina y Chile lo protege | 2.122 | 64 | 0 |
| 12-19 | Neruda huyó de Chile a caballo y con el pasaporte de otro | 25.263 | 86 | 30 |
| 12-19 | El padre de la patria chilena vivió 19 años y murió en Lima | 3.052 | 74 | 4 |
| 12-20 | Tacna iba a votar si era chilena o peruana. Nunca votó | 1.314 | 59 | 4 |
| 12-20 | La bandera que liberó Chile la custodian soldados argentinos | 7.390 | 76 | 3 |
| 12-21 | Chile, 2.º comprador de yerba mate argentina | 1.461 | 67 | 0 |
| 12-21 | Compuso el himno del Perú y vivió 40 años en Chile | 1.485 | 64 | 1 |
| 12-22 | Constitución argentina: la inspiró un libro impreso en Chile | 1.019 | — | — |
| 12-22 | Bolivia honra a Abaroa el día que Calama celebra ser chilena | 1.498 | — | — |
| 12-23 | Perú dijo ganar 50 mil km² de mar y Chile, perder 20 mil | 1.841 | — | — |
| 12-23 | Bariloche empezó como el almacén de un chileno de Osorno | 219 (a ~0 h) | — | — |

- Mejor: Neruda (25,3 K, 86 % visto, 30 subs): persona famosa en fuga cruzando la frontera, escena humana desde el cuadro 0. Peor: Santiago y
  Mendoza (1,1 K, 35 % visto): dato administrativo (husos horarios) sin persona ni objeto en disputa. Largos: Huáscar 25 vistas, Tacna 5.
- YPP: 261/1.000 suscriptores, 5/4.000 horas, 206.886/10 M vistas de Shorts en 90 días.
- Patrón vigente sin cambio: Chile + vecino con persona u objeto concreto; las piezas con protagonista humano (Neruda, O'Higgins, bandera
  custodiada) superan a los datos abstractos.

## Mejorado
- Nada en código. El plan JSON marca las 13 ranuras como "vacía", así la vigía las reporta en los 7 días previos.

## Herramientas exploradas
- WebSearch (sí responde, solo resúmenes) y WebFetch (bloqueado por la red del entorno).

## Agregado
- `docs/PLAN-SEMANAL.md`: sección 🔒 de la semana 28-12 → 03-01 con 13 vacías, el tráiler `rPwOMcWDbSI` y el duelo `oNNvFGigAmE`.
- `docs/DECISIONES.md`: entrada 2026-12-24.

## Pendiente
- **Santiago:** dar acceso web al entorno de la rutina "LP · ritual del jueves", o el jueves en la nube seguirá sin producir.
- **Sesión local con web, antes del lun 28-12 12:00:** escribir y revisar los 13 Shorts. Partir de la reserva con 3,86 y verificación previa
  (`tren-arica-la-paz`, `tren-trasandino`, `sag-manzana`, `guerra-por-10-centavos`) y de temas con protagonista humano al estilo de Neruda.
- Sáb 02-01: fallo de la Corte Suprema de India sobre el pisco (duelo `oNNvFGigAmE`).
- Jue 31-12: el guion del duelo Bolivia vs Chile (dom 17-01) necesita web. Si el entorno no cambia, también debe hacerlo la sesión local.

## Cumplimiento
- No se produjo ninguna pieza nueva, así que no hay riesgo de contenido sin verificar ni repetido. Las piezas ya programadas para el 03-01
  pasaron el revisor el 22 y 23-12.
