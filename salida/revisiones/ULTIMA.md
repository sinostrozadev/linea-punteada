# Revisión 2026-12-18 · sesión local (con web) · semana 21 → 27-12 escrita, revisada y en la nube

## Detectado
- El ritual en la nube del jue 17-12 no tenía acceso a la web, así que dejó 0 guiones. Esta sesión escribió los 15 desde aquí: un agente Opus o Sonnet por guion, con fuentes abiertas y revisor independiente.
- Huáscar `IG41qTodIoA` (largo): a ~5 h del estreno, Studio mostraba 3 impresiones, CTR 0 %, 0 vistas. En cambio, su tráiler `SWR-tOLjGls` va en 11.107 vistas. Los largos siguen sin recibir impresiones.
- Tacna v2 `vuF0hcjN88M`: el retrato de Basadre salía cortado (sin rostro). La v3 `_aVNqadN5X4` corrige el encuadre. La hoja de contacto de la v3, hecha en la nube, no muestra caras cortadas ni tramos largos de mapa casi idénticos (≤ 8 s).
- El estimador de `validar-guion` no aplica `vozRitmo`. En el largo del Beagle, la voz real duró 536 s frente a 575 s estimados. Para estar seguro de pasar los 8:00 hay que medir la voz real.
- Una caída de red dejó colgado un `git pull` por ssh y cortó a un revisor. Se reanudaron ambos.

## Mejorado
- La regla del retrato vertical (`ajusteEfectivo` en Medios.tsx y la rama vertical en Largo.tsx) quedó en main.
- `scripts/revisar-antes-de-subir.mts` corta la subida si el guion corre riesgo de cara cortada o si el mp4 falta o está vacío.
- `fotogramas.yml` genera hojas de contacto de un largo en la nube, sin descargar el mp4.
- Tras el estreno de Huáscar: comentario fijado, pantalla final y Related video de los 4 Shorts → largo.

## Herramientas exploradas
- `herramientas/navegador/lectura-studio.mjs`: lectura de analytics por pestaña en Studio.
- Voz real con `generarVoz` (msedge-tts), sin render, para medir la duración de un largo.

## Agregado
- Semana 21→27 completa en `contenido/semana/`: 13 Shorts directa, el tráiler y el largo Beagle 1978. Todos con revisor ≥ 4,0 y sin bloqueantes.
- 11 Shorts ya programados y verificados por API. Detalle en `docs/PLAN-SEMANAL.md`, que se regenera con `salida/tmp/plan-2127.py`.

## Pendiente
- Carátula GPT del Beagle «A HORAS DE GUERRA»: pedida en entender-chile. El largo espera a que llegue a `contenido/caratulas/2026-12-27-1900-largo-beagle-1978.png`.
- Verificar el publishAt de Alberdi, Expedición, el tráiler y el largo cuando terminen sus runs.
- 25-12: reconfirmar que no se anunciaron embajadores entre Chile y Bolivia antes del sáb 26 18:00. Si hay anuncio, desprogramar.
- Bariloche: el traspaso sigue siendo noticia antes del 23-12.
- Yerba: revisar si la foto de cosecha muestra rostros.
- Plan B fechado para el largo del 27: no hay largo aprobado en reserva. Si el Beagle falla, el dom 27 19:00 queda vacío y se avisa.

## Cumplimiento
- Ideas distintas a todo lo publicado. Beagle ya salió como Short el 09-12; el largo es texto 100 % nuevo y el tráiler tiene otro ángulo (dos soldados).
- Fuente nombrada en la voz y en la descripción. Fotos de Commons con autor y licencia.
- Voz sintética declarada. Sin toma de bando (revisado en Huáscar, La Haya y Beagle).
- Largo ≥ 8 min (8:56 real) con 5 capítulos.
