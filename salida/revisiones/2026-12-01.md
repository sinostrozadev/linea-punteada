# Revisión 2026-12-01 · Línea Punteada (mejora diaria: lectura del mes, Ushuaia a prueba real, A/B "dinámico")

Formato fijo (lo lee el panel): Detectado · Mejorado · Herramientas exploradas · Agregado · Pendiente.
Decisiones con umbral y fechas: `docs/DECISIONES.md` (2026-12-01). Plan día a día: `docs/PLAN-SEMANAL.md` → "🔁 Mejora diaria".

## Detectado
- **Lectura del mes (API Analytics al 30-11, Shorts con ≥ 5 días):**

  | Grupo | n | Mediana vistas | Engaged/vistas (≈ "se queda") | % visto | Subs/1.000 |
  |---|---|---|---|---|---|
  | Clásica 2–2,5 min | 32 | 1.433 | 58,6 % | 64,6 | 1,61 |
  | Directa 70–90 s | 10 | 1.232 | 58,3 % | 66,6 | 2,00 |
  | · con bandera con ojos | 5 | 1.195 | 59,0 % | 64,5 | 2,41 |
  | · sin bandera | 5 | 1.263 | 57,6 % | 71,7 | 1,59 |
  | Tema Chile + vecino | 16 | **1.878** (clásica 2.555 · directa 1.200) | 58,2 % | 69,1 | 2,07 |
  | Tema LatAm | 10 | 1.302 | 58,0 % | 65,7 | 1,66 |
  | Tema lejano | 16 | 1.243 | 58,9 % | 61,2 | 1,07 |

  La fórmula directa no movió las vistas (y recorta horas: dura la mitad); la bandera con ojos, empate; el tema es lo que más pesa. Todo
  se frena en 1.000–1.600: el feed prueba cada Short con un lote fijo y no lo empuja. Los 5 mejores del canal son clásicos de Chile +
  vecino (Campo de Hielo 4.537, Bolivia armada 3.337, Silala 2.812, Picton-Lennox-Nueva 2.627, Laguna del Desierto 2.555).
- **Largos:** noviembre 68 vistas y 3 h (Shorts: 69.198 vistas y 944 h). **0 vistas desde la página principal**; su tráfico es búsqueda,
  video relacionado y enlaces desde Shorts. Iquique sin datos de Analytics aún (12 vistas públicas).
- **Bug:** los créditos de fotos y clips se perdían cuando la descripción traía su propia lista de "Fuentes:" (`agregarCreditos` comparaba
  solo esa línea). Los Shorts sin medios no lo notaban; con medios habría salido sin atribución (CC BY/BY-SA la exigen).
- **Bug:** los runs a mano de `producir.yml` perdían la evidencia de licencias de los clips y la descripción con créditos (el guion pisaba
  `<id>.json` en el artifact).
- La API devuelve el estado viejo unos segundos después de `videos.update` (parecía que no había cambiado nada).

## Mejorado
- **Ushuaia `V9r7aHUI6Is` programado mié 02-12 20:00** (prueba real, ranura extra; `publishAt` 2026-12-02T23:00:00Z verificado): título
  final sin "PRUEBA", tags, créditos con autor real (Heretiq) y nota CC BY-SA. Revisado entero (1 fotograma/s, audio sin silencios).
- **5 Shorts del fin de semana re-hechos con el paquete dinámico** (`medios[]` + más cambios visuales + voz +18 %) con texto, título y
  descripción idénticos (A/B limpio); renderizados en GitHub Actions desde la rama `dinamico-1204`, revisados con hoja de contacto y
  audio, y reemplazados en Studio (ids en el JSON del plan y en `docs/DECISIONES.md`). Cambios visuales por 10 s: ≈ 2,5–3,4 → 4–7; tipos de
  imagen: 2–3 → 5–7; ninguna foto < 3 s; video real ≤ 7 % del Short; descripciones con créditos completos.
- Salitre: se quitó la foto del reactor de Oppau (BASF) por cesión de licencia dudosa.

## Herramientas exploradas
- YouTube Analytics `engagedViews` como aproximación por API del "se queda a ver" de Studio (sin piloto) y `insightTrafficSourceType` para
  los largos.
- NASA images-api (IceBridge Larsen C, dominio público) y clips de Commons CC BY 3.0 (canal Lemaire, dron de Arequipa) dentro de Shorts.

## Agregado
- `scripts/metadatos.mts`: título/descripción/tags/fecha por API sin pisar el resto; `--sufijo " (versión anterior)"` y `--sin-fecha`.
- `salida/tmp/reemplazar-0112.sh`: reemplazo seguro de un programado (sufijo al viejo → subir → verificar → viejo sin fecha).
- `producir.yml` deja `<id>.bandeja.json` y `<id>.licencias.json` en el artifact; `registrar-nube.mts` los usa.
- `scripts/lectura.mts`: lectura del mes por fórmula/tema (reutilizable el jue 03 y el lun 07).
- Bloque "🔁 Mejora diaria" en el plan.

## Pendiente
- **Lecturas:** jue 03-12 (control a 72 h), lun 07-12 (dinámicos a 48–72 h) y final jue 10-12 (umbral: dinámico ≥ 1,5× directo o uno
  ≥ 4.800).
- Fijar comentario de Ushuaia el mié 02 al salir; related video y comentario del largo 1975 el dom 06.
- Tokens OAuth vencen mié 02-12 ~22:30 (no renovados por este agente).
- Decisión CC BY-SA (sigue en Santiago): los Shorts dinámicos usan fotos BY-SA con crédito y la nota "conservan esa licencia".
- **Propuesta de largos (sin ejecutar; decide la sesión principal / Santiago):**
  1. Diagnóstico: en noviembre los largos sacaron 68 vistas y 0 desde la página principal; el canal está clasificado por su público de
     Shorts (que desliza), y YouTube no prueba nuestros largos en el inicio de nadie.
  2. Los canales nuevos de largos que despegaron en el nicho (Archivo Vivo, Mecanismo Bélico, Batallas en el Mapa en sus inicios) no
     publican Shorts: su primer público ya es de sesión larga.
  3. Propuesta: abrir un **canal de marca hermano solo de largos** (misma cuenta; nombre tipo "Línea Punteada · Historia"), sin un solo
     Short, y mover allí la serie de largos ("La Guerra del Pacífico en el mapa": Iquique, 1975, Lima 1881…) con temas nuevos, no
     re-subidas (evita "reutilizado").
  4. Cadencia: 1 largo por semana (render en `producir-largo.yml`, 16 min, sin costo), 12–14 min, carátula GPT del molde del nicho,
     títulos con palabras que se buscan (la búsqueda es hoy la única fuente que trae vistas a nuestros largos).
  5. LP sigue con Shorts y deja de gastar un largo dominical que nadie ve; desde LP, cada Short de historia enlaza (related video) al
     largo del canal hermano.
  6. Costo: un clic de Santiago (crear el canal, verificar teléfono, OAuth) y nada de dinero; cupo: el mismo largo semanal que ya se hace.
  7. Medición: impresiones a 7 días ≥ 1.000 y CTR ≥ 4 % en los primeros 4 largos (hoy 16–93 impresiones).
  8. Corte: si al 4.º largo (≈ 4 semanas) no se cumple, se cierra el experimento y los largos vuelven a LP solo como serie mensual.
  9. Alternativa menor si no se quiere canal nuevo: sacar los largos del domingo (día de más Shorts) a un día propio y pedirle a GPT
     carátulas A/B con "Test & compare" de Studio.
  10. Riesgo: dividir esfuerzos; por eso el umbral corto y el corte a 4 semanas.
