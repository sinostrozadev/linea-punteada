# Revisión 13 → 15-12-2026 (semana 14 → 20-12, LP)

## Detectado
- Descripciones de más de 5.000 bytes: los créditos de fotos salían duplicados (guion + automáticos) y dejaban la subida por Studio a medias (Perú, Eiffel en Draft, con el nombre del archivo como título).
- El largo de Tacna (v1) abría con un desierto vacío y un diario borroso, decía la promesa a los 20 s y tenía 10 tramos de más de 12 s con el mismo desierto.
- La plantilla `largo` no permitía una foto a pantalla completa en el cuadro 0 (había un piso de 0,9 s). Las áreas del largo se veían pálidas en un celular.
- La carátula de Lima 1881 tenía la bandera de Chile dibujada como un tricolor horizontal.
- `sin-fecha` no quitaba la fecha programada: YouTube la conserva si no se manda `publishAt: null`.
- `subir-nube` no sube un video si ya hay otro con el mismo título: para reemplazar, primero hay que renombrar el viejo.

## Mejorado
- Créditos sin duplicar (`imagenes.mts`). El validador limita la descripción a 2.800 bytes, sin contar los créditos. Hay tope de 4.900 bytes en `subir.sh`, y `compactar-desc.py` deja cualquier descripción en ≤ 4.800 bytes sin perder créditos: los CC que no caben van completos en un comentario sin fijar.
- Largo Tacna v2 (`vuF0hcjN88M`): cuadro 0 con el mapa en rojo y azul más la tarjeta "46 AÑOS", promesa a los 8 s y los tramos planos re-dirigidos con fotos, tarjetas e iconos. El cambio de voz lo aprobó el revisor.
- `formula: "directa"` en el largo: foto o área en el cuadro 0. `areasFuertes` en las capas del mapa, solo para el largo.
- Carátulas: Tacna "¿Y ARICA?", solo mapa (GPT). Huáscar D3: GPT más la bandera del Perú encima; a 160 px le gana a la competencia. Lima 1881 con la bandera corregida.

## Herramientas exploradas
- GPT por el canal de pedidos de Entender Chile para dos carátulas con varias variantes, en unos 3 min cada una. Para las carátulas, una ilustración fiel le gana a una foto real de Commons a 160 px: las fotos del buque museo están a contraluz.
- Composición de imágenes con HTML + Playwright (el ffmpeg de Remotion no trae drawtext ni overlay) y edición de PNG en Python puro.
- Stills de Remotion (`npx remotion still … --frame`) para probar cambios de plantilla sin renderizar el video entero.

## Agregado
- docs/GUION.md §10.8: cuadro 0 con conflicto visible, promesa antes de 10 s y ningún tramo de más de 15 s con el mismo lenguaje visual. `validar-guion.mts` ahora valida largos: exige `formula: "directa"` y algo visible en el cuadro 0.
- `salida/tmp/`: `sin-fecha.mts`, `titulo.mts`, `meta.mts`, `desc-linea.mts`, `ya-comentado.mts`, `compactar-desc.py` y `tras-estreno.sh`, que es idempotente (enlaces Short → largo, comentarios propios por tema, pantalla final, créditos).
- `herramientas/navegador/fijar-comentario.mjs`, copiado de NR.

## Pendiente
- Largo del Huáscar: el guion está en escritura. Render → revisión → subida con publishAt 19:00 → `tras-estreno.sh`. A las 14:00 hay un corte: si no hay render en marcha, sale el plan B, Tacna `vuF0hcjN88M`.
- Jue 17 18:00: guion C "Santiago y Mendoza, otra hora", en escritura más revisor.
- El comentario de Covadonga va el jue 17 después de las 12:00. Los créditos CC de Tacna van en un comentario cuando el video sea público.
- Lectura del A/B D vs C el jue 17. Hito: guiones de la semana 21 → 27.
