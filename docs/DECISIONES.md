# Decisiones de Línea Punteada

- **2026-11-05 · Esqueleto copiado del repo madre** (bolita-lab): bandeja, diario, estado, subir, compilar, voz, Commons,
  wav y fotogramas. Cambios: plantillas `frontera|lugar|ruta`, categoría 27 Educación, variables `LINEA_*`,
  memoria mínima 1500 MB, render bajo `flock /tmp/bolita-render.lock` (lock compartido entre canales: Bolita Lab debería
  tomarlo también en su cron), tiempo máximo de render 150 min (Shorts de 2–3 min).
- **Dependencias nuevas**: `d3-geo` (proyecciones y caminos SVG), `d3-geo-projection` (proyecciones extra para `ruta`/largos),
  `topojson-client` + `world-atlas` (Natural Earth 50m, dominio público), `versor` (interpolación de rotación del globo
  ortográfico), y sus `@types`. Sin WebGL (MapLibre/three quedan para después: RAM).
- **Contrato común** `src/plantillas/comun/guion.ts` (GuionBase + `validarFormula`) para las 3 plantillas; cada plantilla
  extiende con `.extend()` y vuelve a aplicar las reglas con `.superRefine()`.
- **Satélite**: NASA GIBS WMS en EPSG:4326. Blue Marble (~500 m/px) se ve como mosaico a escala de ciudad → bajo 400 m/px
  pedido se usa **Landsat WELD** (30 m, probado con El Paso/Juárez). Con raster se proyecta en **equirectangular** para que
  el recorte encaje exacto; Mercator solo con vectores; ortográfica si |lat| > 60.
- **Bordes de Natural Earth ocultos a zoom > 9**: a escala de barrio la línea de NE cae a cientos de metros del lugar real.
  Las fronteras de ciudad van a mano con `puntos` y la descripción dice "trazados aproximados".
- **Bricolage Grotesque llega a 800** en Google Fonts (900 no existe): rótulos en 800 con borde grueso (`paint-order`).
- **Voz +4 %** (narración) en vez del +6 % de `dato`; pausa entre líneas 0,32 s y doble antes del remate.
- **Etiquetas de línea con colocación automática** (prueba 7 puntos × arriba/abajo, elige la primera sin choques, con la
  cámara del frame en que aparece) en vez de un campo nuevo en el contrato.
- **generar-guiones**: `docs/GUION.md` va como `--system-prompt` de `claude -p` (lo escribe Fable); si falta, resumen mínimo.
- **subir-studio** exige `LP_CANAL_ID`: la sesión de Google del piloto es la misma de Bolita Lab y sin id fijo podría subir
  al canal equivocado.
- 2026-11-05 · Las plantillas importan su guion de ejemplo desde `src/plantillas/<p>/ejemplo.json`, nunca desde `contenido/`: el diario mueve los guiones al promoverlos y el bundle de Remotion rompía ("Module not found") en todos los renders siguientes. Chamizal pasa a `contenido/reserva/` (Ñerd ya lo hizo).
- 2026-11-05 · Lock de render compartido: los renders de PRUEBA de agentes (scale 0.25, tramos con --frames) toman el lock con `flock -w 60` y ceden; los de producción (diario) con `-w 1800`. Motivo: dos Shorts de producción perdieron el lock por timeout (30 min) mientras un agente renderizaba una prueba completa de 55 min. Regla: entre 08:00 y 12:00 la producción tiene prioridad.
- 2026-11-05 · **Gramática de cámara** (docs/DIRECCION-VISUAL.md §1b; `src/plantillas/comun/camara.ts`, enganchada al `superRefine` de frontera, lugar y ruta; revisión con `scripts/camara.mts`). Motivo: Santiago vio "Laguna del Desierto" y dijo que tenía "muchos cambios de cámara bruscos dentro del mapa que dejaban perdido"; el triángulo terrestre no. Medición con la voz real: Laguna 43 planos en 148 s (3,4 s/plano), 18 cortes, 4 escenas que abren con un corte seco a un general centrado a 270–480 km, y zoom en diente de sierra (±0,6–2,3 niveles ida y vuelta sobre el mismo centro); triángulo 31 planos en 132 s (4,2 s/plano), vuela cuando cambia de lugar y corta al mismo zoom, con golpe al sujeto o ≥ 3 niveles sobre el mismo eje. Reglas R1–R5 con umbrales ajustados para que el triángulo dé 0 fallas (Laguna da 24). Decisiones finas: (1) el "general de reorientación" por corte solo vale si se centra donde estábamos (≤ 0,85 cuadros): los 4 cortes de Laguna tenían al lugar anterior dentro del general, así que "que lo contenga" no bastaba; (2) los cortes que acercan 0,7–3 niveles sobre un punto casi centrado (golpe al sujeto) se permiten porque el triángulo los usa y no marean; lo que marea es que vayan pegados a un alejamiento (R3); (3) los vuelos entre lugares distintos no cuentan como diente de sierra (ruta); (4) sin voz, los tiempos estimados salen ~7 % largos: el promedio se exige 7 % más alto y los mínimos por plano con 15 % de holgura. Se corrigieron los planos de Martín García, Rivera-Livramento, Campo de Hielo (borradores v2 y backlog), Clipperton y Bushby (borradores v2 y `ejemplo.json` de lugar y ruta). Triángulo y Laguna (publicados) no se tocaron; la copia de Laguna en `contenido/backlog/` ya no valida.
- 2026-11-05 · **Gramática de cámara con severidad.** Santiago precisó el feedback: "el tema de la cámara no es tanto problema el zoom, porque así uno no se pierde; el tema es cortar en seco en lugares a cientos de kilómetros". `Violacion` gana `severidad`: **error** (rechaza el guion en el `superRefine`) = R2 y R5 (corte seco o general descentrado a otro lugar sin vuelo) y R4 plano < 1,0 s; **aviso** (se imprime con ⚠, no rechaza) = R1 y R3 (zoom: diente de sierra, ida y vuelta, paneo con Δzoom) y R4 ráfaga / promedio por plano. `scripts/camara.mts` muestra ✗/⚠, resumen "N errores · M avisos" y sale con 1 solo si hay errores. Control con voz real: Laguna 7 errores (4 cortes secos de entrada de escena + 3 parpadeos) y 17 avisos; triángulo 0 errores, 0 avisos; los 3 del backlog 0 errores. Regla de oro: el zoom orienta, el corte a otro lugar desorienta.
- 2026-11-06 · **Guiones con Opus y de a uno.** El cron de las 04:45 no escribió ningún guion: `claude -p` con el modelo por defecto de la sesión (Fable) no terminaba en 10 min (código 124) y luego falló con código 1; con pruebas cortas respondía. Medido: 1 guion de frontera con Opus = 414 s. Cambios: `generar-guiones.mts` usa `--modelo opus` por defecto y pide UN guion por llamada (hasta n×2 llamadas); `diario.mts` da 45 min a cada plantilla. Además `calendario.json` deja la rotación solo en `frontera` hasta que `lugar` y `ruta` pasen la revisión v2: si no, el diario renderizaría y publicaría plantillas sin revisar. Pendiente de Santiago: `claude auth login` antes del 11-07 y `claude setup-token` para el cron (aviso literal de la CLI).
- 2026-11-07 · **Producción en la nube** (`.github/workflows/producir.yml`, copia del modelo de Bolita Lab): el diario corre en
  GitHub Actions con `--sin-generar --sin-subir --n <cuantos>`, mp4 al artifact `shorts-<fecha>` (14 días) y estado commiteado
  por `linea-bot`. Diferencias con Bolita: (1) `schedule` (04:45 Chile) y `push` al backlog quedan **detrás de la variable
  `LINEA_NUBE_AUTO=1`** porque el cron local de las 04:45 sigue instalado y no sincroniza con git: ambos tomarían el mismo
  guion; (2) si el `git pull --rebase` del bot choca, el job falla explícitamente (no reintenta ni fuerza); (3) diario gana
  `--guion <texto>` para elegir el guion (repartir nube/local, adelantar un contingente); (4) concurrency 3 en el runner
  público (4 vCPU/16 GB); (5) subida por API solo como gancho (`LINEA_SUBIR`) que hoy avisa y no sube. Se agrega
  `scripts/hojas.mts` (de Bolita): `hoja-contacto.mts` depende del Playwright del piloto por ruta absoluta y no sirve en la nube.
- 2026-11-07 · **Video-meta: Beagle de Ñerd (261 k, 158 s), no Arizona.** Arizona (4,45 M) es 24× la mediana del canal (184 k): outlier. El Beagle está en la mediana alta, es nuestra plantilla `frontera` y una disputa Chile–Argentina. Arizona queda como techo. Ficha completa en `docs/META-REFERENTE.md`.
- 2026-11-07 · **La brecha con Ñerd es de alcance, no de respuesta.** Likes por vista (1,4–2,2 % vs 1,6–2,3 %) y suscriptores por 1.000 vistas (1,26 vs ≈ 1,1) empatan; las vistas pierden ×30–140. Se priorizan las mejoras que el feed mide en el arranque: promesa, ritmo y tarjeta.
- 2026-11-07 · **Reloj del arranque en `docs/GUION.md` §2:** la promesa ("Y al final…") antes del segundo 28 (gancho ≤ 30 palabras hasta la pregunta, mito ≤ 22, mapa de ruta ≤ 25). Medido: Ñerd la dice a los 14–30 s; nuestra tanda 1, a los 35–45 s.
- 2026-11-07 · **Piso de ritmo en `docs/DIRECCION-VISUAL.md` §1.10–11:** ≥ 8 cambios de imagen por minuto y ≥ 3 en 0–10 s, con cortes sobre el mismo eje. Medido con detector de cuadros: Ñerd 8,8–19,0/min; Martín García 5,9 y Rivera 5,2 (reescritos para la gramática de cámara, que quitó también los cortes buenos); Laguna 16,9 y es la de más vistas, retención y subs. La gramática R2/R5 sigue: lo prohibido es cortar a OTRO lugar.
- 2026-11-07 · **Tarjeta de título "¿POR QUÉ [LUGAR] [CONTRADICCIÓN]?"** (DIRECCION-VISUAL §2): 3 de 5 tarjetas eran genéricas ("¿DE QUIÉN ES ESTE LAGO?").
- 2026-11-07 · **Variante de actos con el nombre de la pieza** ("La sierra. …") en 1 de cada 3 guiones (Ñerd lo usa en su Short de 1,6 M): variación real contra el riesgo "inauténtico".
- 2026-11-07 · **Pendientes de código, no aplicados en caliente** (renders de producción desde las 04:45): tarjeta 0,9 → 0,7 s (`frontera/visual.ts` `T_TITULO` + `comun/camara.ts`), aviso R6 de ritmo bajo en `comun/camara.ts`, A/B de voz +4 % → +12 % (`scripts/voz.mts`), validación del reloj del arranque en `generar-guiones.mts`.
- 2026-11-07 · **Herramienta adoptada: detector de ritmo en el navegador** (canvas sobre el `<video>` de YouTube cada 0,5 s): mide cortes/min de cualquier Short sin bajarlo; calibrado con el conteo a mano de VISUAL-NERD.
- 2026-11-07 · **Ritmo y velocidad de voz bajan a segundo orden.** Mapas insólitos (3,2 k subs) hace 186–391 k por Short con 1–5 cambios/min y 140–151 p/min, más lento que nosotros. Lo que comparten los virales medidos y nosotros no: promesa antes del segundo 15–30 y el lugar señalado en el cuadro 0. El A/B de voz queda con impacto 1; el piso de ritmo se mantiene como calidad.
- 2026-11-07 · **Competidores registrados:** GeoHitos (8,2 k subs, Corea 2,21 M) y Mapas insólitos (3,2 k subs, Colombia 391 k) en `docs/META-REFERENTE.md` §3. El nicho de Shorts de mapas en español pasó de 1 a ≥ 7 canales en 15 días: la ventaja de llegar primero se acabó; se compite por arranque y tema.
- 2026-11-07 · **Tareas nuevas (no aplicadas hoy):** lote de prueba sin tarjeta de título (cuadro 0 = satélite del lugar con círculo, como Mapas insólitos) y 1 de cada 2 Shorts del plan con México, Colombia o Argentina de protagonista.
- 2026-11-07 · **Tarjeta ilustrada del video-meta:** Ñerd usa desde el 11-01 una imagen tipo carátula a pantalla completa en el cuadro 0 (Beagle, Tehuantepec). Se propone probarla con `caratulas-con-gpt` en un lote de 6 (tarea 10 de META-REFERENTE).
- 2026-11-07 · **Mañana: las ranuras 11-07 18:00, 11-08 12:00/18:00 y 11-09 12:00 se llenan con `frontera` (programados por Studio).** Bolivia tiene Armada… (`FM9aJ326bHU`), La guerra por un petróleo que no estaba (`-c96F_ywLkM`), Uruguay nació de un empate (`fKFCTNMk7iQ`, guion renderizado en GitHub Actions) y el Muro de Berlín (`VgecejtBkTo`). Motivo: `lugar` y `ruta` siguen sin revisión v2 y la rotación está fija en `frontera`.
- 2026-11-07 · **Berlín se queda en el aniversario (9-11)**, no se adelantó: la efeméride vale por el día. El cron nocturno produjo 3 Shorts `frontera` del backlog; el cuarto (Uruguay) vino de GitHub Actions.
- 2026-11-07 · **Temas desplazados:** Clipperton 2 (Francia ganó una isla mexicana) → mar 11-10 18:00; Bushby (`ruta`, contingente ITV 2026-11-02) → vie 11-13 18:00; Clipperton 1 (rey de Clipperton) → dom 11-15 12:00. Clipperton queda con el orden invertido (cierre antes que apertura) por plantilla pendiente: si `lugar` pasa la revisión antes del 11-10, reordenar. La cola de reemplazos pierde a Bolivia (ya programada).
- 2026-11-08 · **Largo nativo 16:9 desde hoy; las compilaciones se descartan.** Primer largo (Bushby, 8:44, plantilla `largo`) publicado hoy. Orden de Santiago: no se suben compilaciones; la del 11-07 (vertical con bandas) se descarta y la línea del cron de sábados 05:30 (`compilar`) se elimina del crontab (la quita Santiago). Razón: riesgo de contenido reutilizado frente a YPP.
- 2026-11-08 · **El largo dominical sale a las 19:00** (no 10:00): `ranurasLargo` en `contenido/calendario.json` y cabecera de `docs/PLAN-SEMANAL.md`. El render del primero terminó a las 03:58 y la tarde da margen de revisión; el render medido (8,8 min por minuto de video) permite una noche por largo.
- 2026-11-08 · **Largo del 11-15: "El mar de Bolivia: 147 años sin costa, explicados en el mapa"** (serie "El mar de Bolivia"), no otro tema de Bushby. Señal: el Short de Bolivia del 11-07 concentra los comentarios. Estado `idea`, sin bloqueo (la plantilla `largo` ya existe).
- 2026-11-08 · **Verificación por teléfono del canal = paso del día 0.** Sin ella salió "Daily upload limit reached" al programar un Short y no hay miniaturas personalizadas. Pedido a Santiago (aviso del panel `lp-2026-11-08-verificar-telefono`). Registrado en las skills `canal-youtube-automatico` e `incidentes-canal`.
- 2026-11-08 · **Nube para Shorts, de a uno.** GitHub cancela los `pending` intermedios del mismo grupo de concurrencia de `producir.yml`: se encola un Short a la vez (`salida/tmp/nube-cola.sh`). Primero: `soldados-entraron-a-un-pais-sin-ejercito` (40 min, en bandeja, lun 11-09 18:00). Siguen `por-que-estas-dos-islas-estan-a-3-8-km` (11-10 12:00), `por-que-un-frances-firmo-el-tratado` (11-10 18:00) y `por-que-mexico-recupero-tierra-de-texas` (11-11 12:00). Esos 4 ocupan ranuras antes asignadas a otros temas (Alaska–Rusia, desierto de Atacama, Clipperton 2, Canal de Panamá/Punta Arenas), que quedan desplazados al backlog para reordenar en el ritual del miércoles.
- 2026-11-08 · **Subir todo con `subir-studio-largo.mjs`** (releer el título y respaldo `/tipear`): el `/escribir` del título a veces no cambia el texto sin error; el `subir-studio.mjs` viejo no tiene el respaldo.
- 2026-11-08 · **OAuth del canal autorizado** (youtube, upload, force-ssl, yt-analytics.readonly; vence 2026-11-15): comentarios se responden por API. Métricas: Studio eliminó la pestaña Reach; la captura 3 pasó a Audiencia (`3-audiencia.png`).
- 2026-11-13 · **Nube por fragmentos.** Short de LINEA_NUBE_AUTO pasa de Línea Punteada a 22 min en GitHub Actions repartiendo el render en 10 runners paralelos (preparar → fragmentos mkv/PCM → unir). Detalle y comandos en docs/OPERACION.md.

- 2026-11-15 · **Carátula GPT obligatoria en todo largo (gate en el subidor).** Revisión de los largos: Panamericana (LP) salió sin miniatura (fotograma automático), Uruguay (NR) y Torneo (Bolita) con la miniatura de Remotion; solo Bushby y Chile-Corea tenían GPT, y porque una sesión la pidió a mano. Causa: el pedido GPT (skill `caratulas-con-gpt`) nunca estuvo cableado al flujo de largos; `preparar/diario` generan el still de Remotion como respaldo y los subidores aceptaban cualquier miniatura o ninguna, sin aviso que frenara. Arreglo: el subidor de largos por Studio (`herramientas/navegador/subir-studio*.mjs`) ahora FALLA si la `miniatura` del json no está en `salida/caratulas/` (donde se guarda la GPT revisada); escape consciente `CARATULA_REMOTION=1`. Flujo nuevo del largo: guion aprobado → pedido GPT (fórmula §2b de la skill, 2–4 palabras, sujeto nombrado) → revisión a ojo del PNG → `salida/caratulas/<id>.png` + `.prompt.txt` → ruta en `miniatura` del json → subir. Para cambiarla a un video ya subido: `scripts/miniatura.mts` (API) o `miniatura-studio.mjs` (NR).

- 2026-11-18 · **Fórmula DIRECTA para todos los Shorts nuevos** (diagnóstico de virales, `/home/santiago/projects/yt/_propuestas/2026-11-18-diagnostico-virales.md` §0–§3; aprobado por Santiago: "si choca con lo mío, gana lo que tenga evidencias"). Evidencia: Más Allá del Mapa (creado 07-09, mediana 330 K) hizo "¿Por qué Bolivia tiene armada si no tiene mar?" en 76 s → 548 K; el nuestro, mismo tema, 145 s → 3,3 K, con el primer hecho nuevo a los ~25 s por el andamiaje (mito → "la verdad es más rara" → "todo se explica con…"). Cambios: 70–90 s / 180–230 palabras, paradoja completa con el lugar en la primera frase, número en las primeras 22 palabras, sin mito ni mapa de ruta ni "y aquí está el giro", ≥ 2 anécdotas, remate con pregunta que divida opiniones, sin tarjeta de título (frame 0 = mapa con el país pintado `trama: "plena"` y rótulo enorme arriba). Código: `formula: "directa"` + `problemasDirecta()` en `src/plantillas/comun/guion.ts` (zod), `tTitulo()`/`TituloArriba` en frontera, duración 62–95 s en `preparar-frontera`, generador con `--formula directa` por defecto y ejemplos solo directos, `docs/GUION.md` §2 (la clásica queda en §2b).
- 2026-11-18 · **Temas: 80 % Chile o un vecino (Argentina, Bolivia, Perú) u otro tema LatAm con demanda probada en los referentes.** Lo de Chile + vecino rinde 2–3× la mediana del canal; lo extranjero queda en 565–1.239. Los Shorts extranjeros ya programados que ocupaban ranuras del lote se corren hacia adelante (no se borran).
- 2026-11-18 · **A/B "bandera con ojos"** (`banderas[]`, `src/plantillas/comun/visuales/BanderaConOjos.tsx`, dibujada por código): en 3 de los 6 Shorts del lote (Mendoza, Rapa Nui, Antártida), no en los otros 3 (Tierra del Fuego, Malvinas, Presidente Hayes). Se lee junto con el lote: compartidos y comentarios por 1.000 vistas y "se queda a ver" de cada mitad.
- 2026-11-18 · **Largos: NO se pausan** (corrección de la sesión principal tras la objeción de Santiago: sin largos no hay horas para el YPP; una primera versión de esta decisión los pausaba y se descartó). Se mantiene el largo dominical 19:00; Bolivia `OA5sbBsUMHU` (dom 22) se queda. El del **dom 29-11** se escribe en el ritual del jue 19-11 con la fórmula de los largos que despegan (Batallas en el Mapa, Orbi Explicando, Curiosito): escena con fecha y lugar en los primeros 20–30 s, sin intro ni anuncio de capítulos; título de rivalidad/paradoja concreta; tema Chile o vecinos con outlier enlazado; carátula GPT con el molde del nicho; **Short tráiler del mismo tema el mismo día** con "related video" hacia el largo. Se mide contra Bushby y Panamericana: impresiones y CTR a 7 días y % que sigue a los 30 s. No se abre canal nuevo. El largo de GTA 6 no se hace.
- 2026-11-18 · **GTA 6 (sale el 19-11): 1 Short con la fórmula directa**, "Vice City existe: la Florida real detrás del mapa de GTA 6", jue 19-11 18:00. Cero imágenes del juego, tráilers, logos o arte de Rockstar; solo satélite propio y fotos libres de los lugares reales; correspondencias solo las identificadas por la prensa ("inspirado en", "recuerda a"). Cuenta en el 20 % no chileno y como prueba de la fórmula.

- 2026-11-26 · **Medios reales en los guiones (`medios[]`): fotos y VIDEO de archivo a pantalla completa.** Diagnóstico con fotogramas cada 0,5 s (`/home/santiago/projects/yt/_propuestas/2026-11-26-viral-linea-punteada.md` §1): en los 14 Shorts de la fórmula directa hubo 0 fotos a pantalla completa y 0 video; 64–91 % de píxeles oscuros contra 18–57 % de los virales; 0–0,7 cortes duros/10 s contra 2,2–2,9; voz a 2,1–2,3 palabras/s contra 2,6–3,1. Se agregó la librería de video (`scripts/lib/videos.mts`, Commons y NASA sin clave; Pexels/Pixabay con clave opcional), `medios[]` en `frontera` y `largo`, y `vozRitmo` por guion. Todo opcional y compatible: los guiones anteriores no cambian. Reglas en `docs/GUION.md` §4c; licencias en `docs/LICENCIAS-VIDEO.md`. **No se cambió el generador semanal:** el ritual del 26-11 sigue con la fórmula directa tal cual; las palancas nuevas se prueban en un lote de 10 (5 con medios, 5 sin) después de la lectura del 03-12. Umbral: mediana ≥ 3.000 a 7 días y 1 de 10 ≥ 15.000.
- 2026-11-26 · **Honestidad sobre el video real:** ninguno de los 5 virales medidos lo usa; es diferenciación, no la fórmula probada. Si "con medios" no supera a "sin medios" por ≥ 20 % en "se queda" o % visto, el video real queda solo para largos.
- 2026-11-26 · **Dos piezas candidatas, privadas y sin fecha** (decide Santiago): Short "Para llegar en auto a Ushuaia hay que salir de Argentina" y largo "Chile tomó Lima en 3 días. A este general no lo atrapó nunca" (serie "La Guerra del Pacífico en el mapa", 12 min, `vozRitmo +10%`, carátula GPT del molde "época + topónimo + 2 palabras"). Temas elegidos con tabla de puntaje y outliers medidos el 25-11. Cada guion pasó dos filtros: revisor del canal (hechos con web + rúbrica) y un "detector de IA" (editor crítico que marca frases de plantilla).
- 2026-11-26 · **Pendiente de decisión de Santiago: CC BY-SA.** Usar fotos o clips BY-SA dentro de un video es una adaptación según Creative Commons; el video debería declararse BY-SA en la descripción. El canal ya usaba fotos BY-SA; queda escrito y sin cambiar hasta que decida.
- 2026-11-30 · **El largo se renderiza en GitHub Actions, no en el PC** (orden de Santiago: "renderízalos desde github, no dependas de mi pc";
  el PC se suspende de noche y C: tenía 5–10 GB libres). Workflow nuevo `producir-largo.yml` (solo a mano, sin secretos): preparar →
  12 tramos en paralelo → ensamblar; `render-largo.mts` ganó `--tramo A-B --salida` y `--ensamblar <dir>` (verifica que los tramos sumen
  los frames exactos y mezcla el audio una sola vez sobre el reloj completo); `scripts/bajar-largo.mts <run>` lo deja en la bandeja.
  **Medido con el largo de 1975 (8:57, 16.120 frames, run 46563613615): 16 min de pared en total** — preparar 6 min (370 s, la mayor parte
  en bajar 124 texturas GIBS del globo), tramos de 44,8 s de video en 266–485 s cada uno (5,9–10,8 s de render por s de video; el más lento
  manda), ensamblar + hoja < 1 min. En local eran 1,5–9 h. Revisión del mp4: voz en su segundo exacto en 3 puntos (0 ms, correlación
  0,98–0,99), fotogramas idénticos a stills locales en 3 puntos (sin deriva tras 11 uniones), sin silencios ≥ 1,5 s. Detalle: el mp4 trae
  16.119 frames (pierde el último cuadro del fundido a negro, 33 ms, inocuo). Cloud y local dan los mismos tiempos de voz (Edge TTS
  determinista para el mismo texto: diferencia 0 en los 38 inicios).
- 2026-11-30 · **Regla nueva del largo: ninguna foto pasa tan rápido que no se vea** (Santiago). `problemasDeRitmo` regla `foto`:
  foto/polaroid ≥ 3 s en pantalla y, con pie, ≥ 1,5 s + 1 s cada 3 palabras (docs/GUION.md §10.7). La cazó en el largo de 1975: la foto del
  Morro de Arica aparecía en la última palabra de su línea y se veía 1,3 s → ahora entra en "Según" y dura 4 s (verificado en el mp4).
  Las 3 polaroids (3,5 s con nombre) cumplen.
- 2026-12-01 · **Largo 1975 programado: `y4wxbNrVtVo`, dom 06-12 19:00** (`publishAt` 2026-12-06T22:00:00Z verificado por API, 8:58,
  carátula GPT, descripción con capítulos). Studio no mostró el selector de hora → `reprogramar.mts` por API; de paso `reprogramar.mts`
  conserva los campos escribibles del status (antes `videos.update` los reemplazaba todos).
- 2026-12-01 · **Lectura del mes (API Analytics, datos al 30-11; Shorts con ≥ 5 días):** la fórmula DIRECTA no superó a la clásica. Clásica
  (2–2,5 min, n=32): mediana 1.433 vistas, 58,6 % "engaged/vistas" (aprox. del "se queda a ver" de Studio), 64,6 % visto, 1,61 subs/1.000.
  Directa (70–90 s, n=10): mediana 1.232, 58,3 %, 66,6 %, 2,00 subs/1.000. Bandera con ojos: 1.195 vs 1.263 sin bandera (empate). El tema pesa
  más que la fórmula: Chile + vecino mediana 1.878 (clásica 2.555) contra LatAm 1.302 y lejano 1.243 (lejano: 1,07 subs/1.000, la mitad). Casi
  todos los Shorts se frenan en 1.000–1.600 (el feed los prueba con un tamaño fijo y no los empuja): ningún cambio del mes rompió ese techo.
  Noviembre: Shorts 69.198 vistas y 944 h; largos 68 vistas y 3 h, **0 vistas desde la página principal** (su tráfico es búsqueda, video
  relacionado y enlaces desde Shorts). Script: `scripts/lectura.mts`.
- 2026-12-01 · **Ushuaia (prototipo con medios + `vozRitmo +18%`) sale como prueba real: `V9r7aHUI6Is`, mié 02-12 20:00** (ranura extra;
  `publishAt` 2026-12-02T23:00:00Z verificado por API; título sin "PRUEBA", créditos corregidos y nota CC BY-SA). Revisado entero (hoja de 1
  fotograma/s, sin silencios ≥ 0,8 s). Sus fotos duran ~2 s: es anterior a la regla de 3 s; se acepta por ser el prototipo.
- 2026-12-01 · **A/B de la semana: paquete DINÁMICO vs fórmula directa.** Mismo guion (texto, título y descripción idénticos), cambia solo
  la dirección: `medios[]` (fotos/pinturas/clips de licencia clara, cada foto ≥ 3 s), más planos/tarjetas/territorios (≈ 4–7 cambios por
  10 s contra 2,5–3,4) y voz +18 %. Grupo DIRECTO (control): mar 01 → jue 03 (6 Shorts) + Cristo e Isla de Aves del lun 30. Grupo DINÁMICO:
  vie 04 12:00 Confederación, vie 18:00 bebé antártico, sáb 12:00 Popper, sáb 18:00 Ayacucho, dom 12:00 Salitre (el tráiler del largo, dom
  18:00, no se toca) + Ushuaia mié 20:00 como séptimo. Renders en GitHub Actions (`producir.yml` desde la rama `dinamico-1204`); los
  programados viejos quedan privados sin fecha con "(versión anterior)". **Umbral:** mediana a 72 h del grupo dinámico ≥ 1,5× la del
  directo, o algún Short ≥ 4.800 vistas → el paquete dinámico pasa a ser la fórmula de todos los Shorts. Si no, se descarta como palanca de
  alcance (se puede mantener si mejora "engaged/vistas" ≥ 5 puntos) y se prueba otra palanca (cola en PLAN-SEMANAL "Mejora diaria").
  **Lecturas:** jue 03-12 (control a 72 h: lun 30 → mar 01) y lun 07-12 (dinámico vie 04 → sáb 05 a 48–72 h); lectura final jue 10-12 (todo
  a ≥ 72 h). Ojo con el sesgo: el grupo dinámico sale vie–dom (fin de semana) y tiene temas de historia; comparar también contra la
  mediana de los fines de semana anteriores (sáb–dom 21–22 y 28–29-11).
- 2026-12-01 · **Arreglos de flujo:** `agregarCreditos` perdía los créditos de fotos y clips cuando la descripción traía su propia lista
  "Fuentes:" (comparaba solo esa primera línea): ahora reemplaza el bloque de fuentes por el de los créditos y agrega la nota CC BY-SA.
  `producir.yml` deja en el artifact `<id>.bandeja.json` (descripción con créditos) y `<id>.licencias.json` (evidencia de licencias de los
  clips); `registrar-nube.mts` copia la evidencia a `contenido/licencias-video/`. `scripts/metadatos.mts`: título/descripción/tags/fecha por
  API conservando el resto, `--sufijo " (versión anterior)"` y `--sin-fecha` para retirar una versión sin borrarla (relee con reintentos: la
  API devuelve el estado viejo unos segundos). Orden para reemplazar un programado: 1) sufijo al viejo (el subidor deduplica por título),
  2) subir el nuevo con la misma fecha, 3) verificar `publishAt`, 4) `--sin-fecha` al viejo.
- 2026-12-07 · **Lectura 2 (lun 07-12, API: vistas públicas + Analytics a la 00:40).** Control DIRECTO lun 30 → jue 03 (8 Shorts, 3–7 días):
  mediana **1.243** (292–1.643). DINÁMICO vie 04 → dom 06 (5 Shorts, 0,5–2,5 días): mediana **1.062** (975–1.215) = **0,85×** el control; fines
  de semana anteriores (sáb–dom 28–29-11) mediana 1.223. **Ushuaia `V9r7aHUI6Is` (dinámico, mié 02 20:00): 9.927 vistas a ~4 días, 88,6 %
  visto, 6 subs, 9 comentarios** = 8× el control y por sobre el umbral de 4.800. Lectura honesta: el umbral literal se cumple (un Short ≥ 4.800),
  pero los otros 5 dinámicos no se movieron, así que el paquete visual NO explica a Ushuaia; lo que lo separa es el TEMA (paradoja práctica
  Chile–Argentina que se entiende en una frase) y el remate-dilema que divide (9 comentarios). Largo 1975 `y4wxbNrVtVo`: 3 vistas a 5 h (tráiler
  `UJnyNDe-V-0` 51); Iquique 16 vistas en 8 días: los largos siguen sin tráfico. Lectura final de los dinámicos: jue 10-12.
- 2026-12-07 · **Fórmula de la semana 07 → 13-12:** (1) los 14 Shorts son Chile + vecino con rivalidad o paradoja práctica (tipo Ushuaia), remate
  = pregunta-dilema; (2) `medios[]` en todos (el umbral se cumplió y el costo es solo de la nube; cada imagen ≥ 4 s); (3) **A/B de duración**
  dentro del mismo tipo de tema: 7 directos (70–90 s, `vozRitmo +18%`, slots 12:00) contra 6–7 largos (110–140 s, `vozRitmo +12%`, slots 18:00),
  porque la clásica Chile + vecino tenía la mejor mediana del mes (2.555) y la directa la peor (1.200). Umbral (lectura jue 17-12, 72 h):
  si la mediana de los de 110–140 s ≥ 1,3× la de los directos, los Shorts vuelven a 110–140 s; si no, se quedan en directa. Ojo: el slot
  también cambia (12 vs 18): comparar además contra la mediana histórica de cada hora. (4) Largo dom 13-12 19:00 = "Chile tomó Lima en 3 días.
  A este general no lo atrapó nunca" (Cáceres; serie Guerra del Pacífico, guion del 26-11 con pasada de hechos), tráiler 18:00.
- 2026-12-07 · **Ritual del jueves 03 no corrió** (no hubo sesión entre el 01 y el 07): la semana se escribió, revisó y renderizó el mismo lunes.
- 2026-12-09 · **Revisor: tope de rondas y excepciones.** Un guion tiene 2 rondas y, si no pasa, va a `contenido/reserva/`. Hubo dos excepciones
  registradas: Valdivia (ronda 3 solo del remate; aprobada) y cueca–marinera (ronda 3 completa: 3,57 → 3,71 → 3,71, sin bloqueantes, pero con
  variedad 3 y parecido_viral 3 → a reserva). Por eso **sáb 12-12 18:00 queda vacía**: preferimos una ranura vacía a un guion bajo el umbral.
  No quedó **ningún guion de reserva aprobado** (el brief pedía 2): de 27 revisados, 11 están en reserva por parecido_viral 3. Dos revisores
  (Ojos, Chiloé) subieron una nota para llegar a 4 y los dos guiones salieron igual. Desde ahí el encargo dice "honesto, sin subir notas".
- 2026-12-09 · **Largo Lima `F61d8dk1jak` roto.** La subida por Studio se cortó en "Next" y el video quedó `uploaded` pero en `processing` /
  P0D durante más de 48 h. Se volvió a subir completo por Studio (con título temporal; después se renombra, se le pone la carátula y se
  reprograma por API). El roto queda privado, sin fecha, como "(versión anterior)". Regla: después de subir un largo, comprobar
  `processingDetails.processingStatus = succeeded` y la duración ≠ P0D antes de darlo por programado.
- 2026-12-09 · **sáb 12-12 18:00: se intentaron 2 temas nuevos con el patrón de Ushuaia (paradoja Chile–vecino + dilema, clásica 110–140 s);
  ninguno pasó en 2 rondas.** Silala: 3,29 → 3,71. Tour de compras Mendoza↔Santiago: 3,43 → **3,86**, sin bloqueantes; todo en 4 salvo
  parecido_viral 3. Los dos quedan en `contenido/reserva/` con su tabla de hechos y su veredicto. La ranura queda **vacía**. Patrón de la semana:
  14 de 16 rechazos tienen **parecido_viral 3**. El revisor exige que la paradoja se entienda en una frase y además sea práctica/cotidiana (Ushuaia),
  y los temas históricos o de tribunales no llegan. Para el ritual del jue 10: buscar ideas en los comentarios de Ushuaia y de Puerto Williams
  (preguntas de la gente) en vez de en la historia. Compras es el mejor candidato para una ronda 3 si se abre de forma más humana o visual
  (cambios en su veredicto).
- 2026-12-09 · **Compras Mendoza↔Santiago: ronda 3 (excepción decidida por el coordinador, porque estaba a 0,14 del umbral y había arreglos
  concretos).** Se aplicaron 3 cambios: gancho con los más de 1.000 argentinos varados por nieve en Los Libertadores (jun-2024, La Nación /
  Coordinación de Frontera) contra los chilenos varados en Mendoza en 2023; dólar oficial +28 % (BCRA) frente a precios +118 % (INDEC), dicho en
  voz; testimonio atribuido a Infobae. Revisor nuevo: **4,0 (todo en 4), sin bloqueantes → aprobado**, justo en el umbral. Se aplicaron los dos
  arreglos de exactitud que pidió ("Muchos habían cruzado…", "jabón para la ropa"). Va el sáb 12-12 18:00 como brazo C del A/B (7 contra 7).
  Lección: lo que movió parecido_viral de 3 a 4 fue abrir con una escena humana y concreta, no con el dato.
- 2026-12-13 · **Regla de la semana 14→20 (decisión del coordinador):** un guion puede tener ronda 3 solo si quedó en ≥ 3,86, sin bloqueantes y con
  cambios concretos pedidos por el revisor. Lo revisa el mismo tipo de revisor independiente; si no llega a 4,0, va a reserva. El umbral NO baja.
  Dato que respalda el criterio: en 07→13, los únicos Shorts sobre 2× la mediana (1.456) fueron Huáscar 10.816, Bolivia/Arica 5.529 y
  Puerto Williams 4.387, todos con "objeto o territorio de un país en manos del otro". Los temas nuevos tienen que traer ese ángulo de origen.

### 2026-12-14 · EXCEPCIÓN: ronda 3 del largo Tacna–Arica con bloqueantes (autorizada por el coordinador)
- Motivo: la ronda 2 sacó 4,0 (todo en 4) con 2 bloqueantes de hecho que eran frases borrables (periodización atribuida a González
  Miranda sin respaldo; "publicación chilena de junio de 1926" no identificable). La regla de la semana exige "sin bloqueantes" para la ronda 3.
- Alcance: solo borrar esas 2 frases y atribuir R9; mismo revisor; el revisor repasa TODAS las afirmaciones de hecho contra sus fuentes
  (dos sin respaldo sugieren que puede haber más); sin huecos de ritmo ni imágenes bajo el mínimo. Si no queda limpio con ≥ 4,0,
  largo y tráiler a reserva y dom 20 19:00 vacío.
- Lección: en los largos, el autor debe abrir la fuente de cada atribución a un historiador antes de escribirla (no parafrasear desde un resumen).

### 2026-12-15 · Largo Huáscar: hasta 3 rondas autorizadas; aprobado en la ronda 2
- La sesión principal autorizó hasta 3 rondas para `largo-huascar` (la regla general es 2). Ronda 1: rechazado (B3 por una URL truncada de Emol,
  B8 por 1.432 palabras). Ronda 2: **aprobado, 4,29, sin bloqueantes**. Después se aplicaron los retoques menores que pidió el mismo revisor
  (puntos de abandono 0:36, 2:33 y 7:25) y él confirma solo esas líneas.
- Estructura: los cortes de capítulo se movieron para terminar en la pregunta (cap. 2 acaba con el humo adelante; cap. 3, con las dos versiones
  sobre la bandera) y no en un resumen.
- Lección: en `fuentes[]` va la URL COMPLETA (Emol y El Comercio redirigen a portada si falta el final), o el revisor no puede abrirla.
- Pendiente de medir: retención frente a 5–35 vistas de los largos anteriores.

### 2026-12-17 · Lectura del A/B de duración: los Shorts quedan en directa
- Semana 07 → 14-12 a ≥ 72 h (api.json 17-12): mediana 12:00 directa 1.496 (8 piezas) contra 18:00 clásica 1.568 (7, sin tráiler):
  1,05×, bajo el umbral pre-registrado de 1,3×. Los dos tipos tienen outliers (directa: Ushuaia 10,4 K, Gracias a la vida 11,0 K;
  clásica: Huáscar 11,1 K, Bolivia/Arica 5,7 K): lo que separa es el tema, no la duración. Desde la semana 21 → 27-12, todos los
  Shorts en directa (70–90 s); las 12:00 y 18:00 se mantienen como horarios.

### 2026-12-17 · El ritual del jueves en la nube no tiene web
- La rutina "LP · ritual del jueves" corrió en un entorno cuyo proxy solo deja pasar GitHub: sin fuentes no hay verificación ni revisor,
  así que no se aprobó nada y la semana 21 → 27-12 quedó vacía (preferimos ranura vacía a guion sin verificar). Para que el ritual
  funcione en la nube, el entorno de la rutina necesita acceso a la web (lo cambia Santiago en la configuración del entorno).


### 2026-12-22 · Los largos pasan a DUELO POR ROUNDS (prueba de 4, decidida por la sesión principal)
- Motivo: 8 largos documentales, mediana de 16 vistas y 14–168 impresiones. Beagle 1978 (dom 27-12) es el último de ese formato.
- Cuatro piezas entre el 03 y el 17-01. Primera: "Perú vs Chile", 03-01 19:00 (es domingo). Contrato y reglas: `docs/DUELO.md`.
- **Corte lun 25-01**, a ≥ 7 días de cada una: 1 largo sobre 1.000 vistas, o 2 sobre 500 impresiones con CTR ≥ 4 %. **Si no pasa, NO se pausa el largo: se cambia de formato**
  (regla de Santiago, entrada siguiente).
- El canal no declara ganador: el marcador termina en empate y el último punto lo ponen los comentarios. Ni batallas ni muertos dan puntos.
- Duración del duelo: 330–630 s (los que pegan en el nicho duran 6–9 min). Para este formato reemplaza el ≥ 8:00 y las 1.100–1.400 palabras de B8:
  sin YPP todavía no hay mid-rolls que cuidar. Al monetizar se vuelve a ≥ 8:00.
- Cómo revertir: quitar `props.duelo` del guion; las plantillas funcionan igual sin él.

### 2026-12-22 · Beagle, humanización, inserción y comentarios
- Beagle `RrEzIyM2fiE`: título "A horas de la guerra: Chile y Argentina, diciembre de 1978" y carátula GPT nueva (dos buques, etiquetas CHILE y
  ARGENTINA, "A HORAS"). La anterior decía "A HORAS DE GUERRA". Verificado por API el 22-12 a las 23:00.
- `docs/GUION.md` §3b, reglas para sonar a persona. Medición: % visto promedio de los 14 Shorts que las usen contra los 14 anteriores; umbral +5 puntos.
- Inserción y estadísticas repuestas en los 23 videos públicos que las tenían apagadas (todos con < 5 vistas/día). Quedan 0 públicos.
  Regla: no se edita un video mientras YouTube lo reparte.
- El filtro de comentarios sigue en Strict; revisar los retenidos es rutina de cada sesión y la vigía avisa.

### 2026-12-22 · REGLA DE SANTIAGO: el canal nunca se queda sin largos
- Textual: "nunca dejes los canales sin largos, si ves que algo no funciona cambia la estrategia, pero el objetivo es viralizar con largos en todos
  los canales". Anula cualquier cláusula anterior que pausara los largos. Primera regla de `docs/ESTRATEGIA.md`.
- Siempre hay al menos un largo programado por semana. Un formato que falla se reemplaza; la ranura no se vacía.
- **Formatos de reserva, en este orden, si los duelos no pasan el corte del 25-01:**
  1. **Caso con sospechosos** (6–9 min): una pregunta, cuatro sospechosos, una pista por capítulo; se descarta uno cada vez y el último lo juzga el público.
     Primera pieza: "¿Quién le quitó el mar a Bolivia? 4 sospechosos". Por qué: Mapas Rotos tiene 8 de 12 largos sobre 5.000 vistas con esa mecánica
     (con 2.090 suscriptores). Mecánica sí; textos y dibujos, propios.
  2. **La historia completa del Short que rompió** (6–9 min): un solo objeto o persona de principio a fin, abre con el peligro y deja los tratados para
     después del minuto 1. Primera pieza: el muelle peruano que está dentro de Arica (Short con 8.409 vistas); después, Ushuaia (10.492) y Neruda (23.694).
  Cada reserva se prueba con el mismo umbral de los duelos (4 piezas, 1 sobre 1.000 vistas o 2 sobre 500 impresiones con CTR ≥ 4 %).
- El dom 24-01, víspera del corte, sale ya la primera pieza del formato de reserva 1: así no hay domingo vacío mientras se lee.

### 2026-12-22 · El recorte de descripción se llevaba los créditos CC BY (arreglado)
`subir-nube.mts` recortaba a 4.900 bytes desde el final y borraba créditos obligatorios: 4 en Beagle 1978 (`RrEzIyM2fiE`) y 8 en Tacna (`_aVNqadN5X4`,
ya público). Repuestos por API; para que cupieran salieron 5 fuentes secundarias en Beagle y 1 repetida en Tacna, más líneas de dominio público. Desde
`d59d798` se quitan primero las de dominio público y avisa si cae un CC BY. Guion de largo: unas 17 fuentes de texto corto como máximo.
Duelo Perú vs Chile `oNNvFGigAmE`: programado dom 03-01 19:00.

### 2026-12-23 · Órdenes de la sesión principal sobre los duelos
- **Short `frontera-duelo-peru-chile`: descartado.** Dos rechazos con bloqueante no tienen ronda 3. Lo reemplaza una pieza nueva, `frontera-duelo-papa-darwin` (un
  solo round, la papa: el pisco ya salió como Short el 08-12). Si el revisor la aprueba sale el dom 03-01 12:00; si no, el duelo sale sin tráiler.
- **Los cuatro duelos pasan a domingo 19:00: 03, 10, 17 y 24-01.** El 10-01 es domingo. Vistas a los 5 días: los seis domingos anteriores a Tacna, mediana 9,5 (5 a 16);
  el único jueves (Huáscar), 24. Con un solo jueves, y con un tráiler de 11 mil vistas, no se puede decir que el jueves rinda más. El primero ya sale en
  domingo: mantener el día deja comparar los cuatro. Se elimina el extra del mié 13-01.
- **Corte:** el lun 25-01 se leen los tres primeros (≥ 7 días cada uno) y el cuarto el lun 01-02, con el mismo umbral. Si no pasan, el dom 31-01 entra la reserva 1.
- **Desde el segundo duelo, más de 8 minutos** (rounds con réplica, sin relleno). Reemplaza el rango de 330 s de la entrada del 22-12.
- **Resultado:** tráiler `rPwOMcWDbSI` (dom 03-01 12:00) y Chile vs Argentina `OudepOxiBoE` (dom 10-01 19:00), ambos aprobados en ronda 2 con 4,0 (el mínimo). Tras la
  aprobación, el ritmo con la voz real obligó a mover cuatro entradas y a alargar una réplica («Yo. No se lo cuentes a nadie.»): ningún dato cambió.
- **Defectos de plantilla corregidos al mirar los cuadros:** el marcador tapaba el pie de foto en 9:16; los nombres largos (ARGENTINA) pisaban el puntaje; y al recortar
  el mapa se descartaba Eurasia entera (cruza el antimeridiano), así que Europa salía del color del mar. En 9:16 un plano de Europa pide zoom ≥ 5,9: más abierto, el recorte no cubre.
- **`contenido/reserva/frontera-papa-peru-chile.json`:** mismo tema que el tráiler; no programarlo cerca del 03-01.
- **Créditos CC BY:** revisados los siete largos públicos anteriores a Tacna contra lo que usó cada render: ninguno perdió créditos (41 de 41). Nada que reponer.
- **Short del jue 24 18:00 (`gJoC1c5xeVA`):** precisión sobre el plazo de quince días agregada a la descripción y a la pregunta de estreno. Fuente: oficio de San
  Martín a O'Higgins, 13-04-1820 (cronología del Gobierno de Mendoza). No se volvió a renderizar.

### 2026-12-24 · El ritual del jueves en la nube sigue sin web: semana 28-12 → 03-01 vacía de Shorts
- Segunda vez (tras el 17-12): el proxy de la rutina rechaza Memoria Chilena, BCN y Wikipedia (curl 403, WebFetch sin resolver). La búsqueda
  web devuelve solo resúmenes, que no son fuente primaria abierta. Sin verificación ni revisor no se aprueba nada: 13 Shorts del 28-12 al
  03-01 quedan en estado "vacía" en el plan (la vigía los reporta). El tráiler y el duelo del dom 03-01 siguen programados.
- Arreglo de fondo: Santiago debe dar acceso web al entorno de la rutina "LP · ritual del jueves" (o mover el ritual a la sesión local).
  Mientras no cambie, el jueves en la nube solo deja el diagnóstico.

### 2026-12-27 · Semana 28-12 → 03-01 escrita en local en una noche; temas con protagonista conocido
- El ritual en la nube la dejó vacía (sin web). Todos los Shorts siguen el patrón que rompió (Neruda 25,8 K, Gracias a la vida 12,5 K, Huáscar 11,2 K): una persona,
  objeto o canción que un país tiene y el otro siente suya. Se mide el jue 07-01 a ≥ 72 h: mediana de estos contra 1.489 (la de los 14 del 21 al 27-12, leída el 27-12 con los últimos aún frescos). Si no la supera, el patrón
  no basta y pesa el azar del reparto.
- `mundial-1962`: dos rechazos con bloqueante (el segundo por un cambio a medias de la sesión: la frase célebre salió de la escena 3 y no entró al gancho). Sin ronda 3: va a
  `contenido/reserva/` con el arreglo escrito en su veredicto. Su reemplazo, `llorando-se-fue-kjarkas`,
  también tuvo dos rechazos (4,28 y 4,14; el segundo solo por una frase de la descripción, ya corregida) y quedó en reserva. **La ranura dom 03-01 18:00 sigue vacía:**
  la llena una ronda 3 autorizada por la sesión principal (cualquiera de los dos) o un guion nuevo en el hito del jue 31-12. Fecha alternativa de ambos: semana 04 → 10-01.
- **Error en un largo público:** Lima 1881 (`JKpJDX1lN6Q`) usa `File:Callao-2020 01 08-02.webm` con el pie «EL CALLAO · HOY» y ese clip es la plaza del Callao de Madrid
  (descripción y categoría en Commons). No reutilizar el clip; decidir si se recorta en el editor de Studio o se aclara en un comentario.

### 2026-12-28 · Excepción puntual: 3.ª ronda de `llorando-se-fue-kjarkas` (dom 03-01 18:00)
- La autorizó la sesión principal solo para esta pieza; `CRITERIOS-GUION` no cambia (siguen siendo 2 rondas). Revisor nuevo, sin saber de puntajes ni rondas previas:
  4,14, 0 bloqueantes, aprobado. Tras aprobar solo se cambió un pie de foto que él recomendó («ZAMPOÑA O SIKU» → «ZAMPOÑA ANDINA»). La ranura deja de estar vacía.

### 2026-12-31 · Tercer ritual en la nube sin web: semana 04-01 → 10-01 vacía de Shorts
- Igual que el 17-12 y el 24-12: el proxy rechaza Memoria Chilena, BCN y Wikipedia (curl 403; WebFetch "ENOTFOUND"). WebSearch responde,
  pero solo con resúmenes, que no son fuente primaria abierta. No se escribió ni aprobó ningún guion: 13 Shorts y el tráiler del dom 10-01
  quedan vacíos. El duelo Chile vs Argentina (`OudepOxiBoE`, dom 10-01 19:00) sigue programado.
- Patrón sin cambio (no hay evidencia de ≥ 2 piezas en contra): directa con protagonista conocido, Chile + vecino. Butch Cassidy (4.186 vistas)
  y Mercedes Sosa (3.011) lo confirman; las de tema institucional rinden menos (embajadores 1.183, con 47 % visto).
- Decisión: el arreglo de fondo sigue pendiente de Santiago (abrir la red del entorno de la rutina a esos dominios, o pasar el ritual a la
  sesión local del jueves). Tres semanas seguidas dependiendo de una noche de rescate local no es sostenible.

