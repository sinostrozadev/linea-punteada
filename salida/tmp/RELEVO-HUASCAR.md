# Relevo Huáscar (15-12 00:08)
- Empezado. Leyendo docs; siguiente: verificar hechos en web.
- 00:30 Hallazgos (fuentes ya bajadas): parte oficial de Garezón (El Peruano 3-11-1879, https://elperuano.pe/noticia/105098-partes-oficiales-de-los-sucesos-del-combate-de-angamos): la tripulación ABRIÓ LAS VÁLVULAS para hundirlo, "cuatro pies de agua en la sentina", chilenos "revólver en mano" obligan a cerrarlas = GIRO central. 2010 (Emol): vicepresidente peruano Giampietri (vicealmirante r) propone HUNDIRLO para "terminar lo que quiso hacer la dotación" = cierre. 1866 llega a Ancud, aliado de Chile contra España (El Comercio). Arica 27-2-1880 Thomson (La Tercera/Mellafe/Bulnes). 2010 Ravinet, 2016 moción, 2021 Lescano/Prokurica.
- 00:55 Partes oficiales en Wikisource: Latorre ("rendirse… habiendo arriado definitivamente su bandera a las 10.55"; "resistencia tenaz i vigorosa"), Riveros ("muy sentida en esta Escuadra"; "ha dado a la república un excelente buque de guerra"), Garezón (válvulas; driza rota → DESACUERDO: ¿se rindió?) y Memorando Garezón 1890 (restos de Grau envueltos en pabellón de bote; concuñado chileno Óscar Viel los lleva al mausoleo de su familia en Santiago). Pacocha: Hansard 7/11-8-1877 (primaria). Rímac: La Tercera 16-11-2022 (258 hombres, 215 caballos) + Little 1994 (Scientia Militaria). Torpedo Lay/Díez Canseco: Little + Wikipedia. 1888 el Huáscar lleva a Prat de Iquique a Valparaíso (Revista de Marina 2017/1969 por extracto; Wikipedia). RPP 2016: vicealm. (r) Montoya: "es un trofeo de guerra y para nosotros terminó cuando Miguel Grau dejó de ser su comandante".
- Caldera: 1896 vs 1897 → sin año en la voz.

## Recursos visuales disponibles (del productor LP, 15-12 01:00)

### Foto real a pantalla completa en la apertura
**YA SE PUEDE EN EL CUADRO 0** (15-12 01:00): pon `"formula": "directa"` en `props` (al lado de `id`) y un medio con `"aparecerEn": 0` en la apertura. Probado con un still del cuadro 0: la foto ocupa la pantalla completa.
```json
"apertura": { "texto": "…", "planos": [{ "centro": [-73.10, -36.70], "zoom": 13, "entrada": "corte" }],
  "medios": [
    { "tipo": "foto", "buscar": "Monitor Huascar Talcahuano", "archivo": "File:RH monitor Huascar.JPG", "pie": "MONITOR HUÁSCAR · TALCAHUANO, HOY", "aparecerEn": 0, "duracionSeg": 4 },
    { "tipo": "foto", "buscar": "Huascar Talcahuano", "archivo": "File:Huascar actual.jpg", "pie": "LA BANDERA EN LA POPA · HOY", "duracionSeg": 3.5 } ] }
```
- Fotos: 4 s máximo y 3 s mínimo cada una.
- Hasta 4 medios por bloque.
- `pie`: máximo 46 caracteres, y tiene que nombrar lo que se ve.
- `planos` es obligatorio.

### Persecución naval: SÍ se puede, con lo que existe
- `mapa.puntos` + `tramo`: UNA línea que avanza en todo el video. Úsala para el itinerario del Huáscar. Si no quieres el contador, pon `"mostrarContador": false`.
- `iconos[]` con `ruta`: buques que se desplazan.
  - Máximo 6 por bloque, y pueden ir 2 a la vez.
  - `duracionSeg` hasta 20.
  - No dejan estela ni muestran flecha.
- `areas` con `tipo: "franja"`: estela estática que aparece con un fundido.
- No usar `cotas`: se leen como medida.
```json
{ "texto": "El Huáscar gira al norte. Pero desde el norte ya vienen el Cochrane y el O'Higgins.", "tramo": [3, 4],
  "planos": [{ "centro": [-70.6, -23.0], "zoom": 8.5, "entrada": "zoom" }],
  "iconos": [
    { "lon": -70.45, "lat": -23.6, "icono": "barco", "aparecerEn": "gira", "ruta": [[-70.45,-23.6],[-70.5,-23.3],[-70.53,-23.05]], "duracionSeg": 6 },
    { "lon": -70.9, "lat": -22.6, "icono": "🚢", "aparecerEn": "Cochrane", "ruta": [[-70.9,-22.6],[-70.75,-22.85],[-70.6,-23.02]], "duracionSeg": 5 } ],
  "areas": [{ "tipo": "franja", "linea": [[-70.9,-22.6],[-70.75,-22.85],[-70.6,-23.02]], "anchoKm": 3, "color": "rojo", "trama": "solida", "aparecerEn": "Cochrane" }],
  "etiquetas": [{ "lon": -70.53, "lat": -23.04, "texto": "PUNTA ANGAMOS", "tipo": "pin", "aparecerEn": "norte" }] }
```
Las coordenadas son ilustrativas: verifícalas. Modelo real: `contenido/borradores/largo-iquique-1879.json`.
NO existe una trayectoria animada con punta de flecha (costaría 2–3 h; queda fuera del plazo de hoy).

### Fotos buenas del buque (Commons; verificadas)
- `File:Huascar actual.jpg`: vista 3/4, con la bandera chilena en la popa. Arquitecto Naval, CC BY 3.0, https://commons.wikimedia.org/wiki/File:Huascar_actual.jpg
- `File:RH monitor Huascar.JPG`: perfil completo, cielo azul. Arquitecto Naval, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:RH_monitor_Huascar.JPG
- El crédito en pantalla sale solo. En la descripción va el crédito de la carátula; el productor lo pone.
- 00:45 Fotos verificadas ≥1200 (miradas): Huascar 293.jpg (CC0, perfil, APERTURA), Huascar1.jpg (PD), placa Prat "Lugar de muerte de Arturo Prat.JPG", placa Grau "Huascar en Talcahuano 01.jpg", "Sala de maquinas en el RH Huáscar.JPG", "Huáscar (ship, 1865).jpg", "Huascar13.jpg" (plano 1865), "Captain Miguel Grau Seminario.png", "Miguel Grau - Brev.jpg" (la carta), "Carmela carvajal-2.jpg", óleos Somerscales, "Le Huascar attaque l'escadre chilienne.jpg", "21 monitor Manco Cápac (Archivo Histórico de Marina).jpg". OJO: "RH monitor Huascar.JPG" (1019 px) y "Huascar actual" la salta imagenes.mts. El "Rímac" de Courret parece OTRO vapor: no usar.
- Título legal de la captura: James Brown Scott, "Property in Naval Captures", AJIL 11 (1917) 162-164: la captura de buque de guerra enemigo transfiere la propiedad sin tribunal de presas. Tratado de Ancón (Wikisource) no menciona al Huáscar.
- Memorando Garezón 1890: Díez Canseco (el del torpedo) es uno de los 4 que decide hundirlo; Goñi (chileno) deja una banderita peruana en la tumba.
- 01:10 Borrador contenido/borradores/largo-huascar.json generado por salida/tmp/huascar-gen.py (necesita fuentes.json y desc.txt al lado; editar el JSON directo si falta). Cámara 0 errores. Falta: preparar-largo, verificaciones.md, revisor.

### OJO validador (15-12 00:30)
`npx tsx scripts/validar-guion.mts contenido/borradores/largo-huascar.json` ahora exige en largos: `"formula": "directa"` dentro de `props` y al menos un elemento de la apertura con `"aparecerEn": 0` (foto, área, tarjeta o etiqueta). Regla nueva en docs/GUION.md §10.8: cuadro 0 con conflicto visible, promesa antes de 10 s, ningún tramo > 15 s con el mismo lenguaje visual. Apertura ≤ 20 s de voz real.
- 08:55 Borrador+verificaciones commiteados y pusheados; preparar-largo pasa ritmo/cámara con voz real (9:43). Revisor ronda 1 lanzado. Editar con salida/tmp/huascar-ed.py
- 09:00 (productor): pre-validé el borrador: apertura estimada 20.1 s; la nube rechaza > 20 real y su medida da ~0,6 s menos que la local, pero RECORTA 2–3 palabras para tener margen. Ritmo: cap. 5 @8:20 8.6 s sin cambio visual.
- 09:05 Ronda 1 rechazada (B3 chicos, B8); ronda 2 en git, 9:32 con voz real. Enviada al revisor.
- 09:30 Aprobado ronda 2 (4,29, commit f5a104d); retoques en git, revisor confirmando el diff. Falta stills y entrega.
- FINAL pusheado; no tocar más el guion.

## Comentario fijado
Los que defendían el Huáscar abrieron las válvulas para hundirlo, y los que lo atacaban las cerraron. ¿Tú qué harías hoy: dejarlo en Talcahuano, prestárselo al Perú o hundirlo, como quiso Gárezon? Cuéntame también desde qué país escribes.
