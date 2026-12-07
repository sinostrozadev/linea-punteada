# Brief común — guiones de Shorts, semana lun 07-12 → dom 13-12 (Línea Punteada)

Repo: /home/santiago/projects/yt/linea-punteada (canal de geografía/historia narrada en español; objetivo: monetizar).
Tu salida va SOLO a `contenido/borradores/semana-1207/` (guiones) y `contenido/verificaciones/` (tabla de hechos).
NO hagas commit, NO push, NO render, NO uses el navegador piloto (puerto 8777), NO toques crontab, NO borres nada fuera de tu carpeta.

## Lee antes (en este orden)
1. `docs/GUION.md` completo (sobre todo §2 directa, §2b clásica, §3 lenguaje, §4/4b dirección visual, §4c medios, §5 título, §7 verificación).
2. El molde que funcionó: `contenido/borradores/frontera-ushuaia-por-chile.json` (Ushuaia `V9r7aHUI6Is`: 9.927 vistas en 4 días,
   88 % visto, 9 comentarios; el resto del canal se frena en 1.000–1.600). Por qué funcionó (hipótesis): paradoja práctica Chile–vecino
   que se entiende en una frase, rivalidad Chile/Argentina, `medios[]` con fotos/video reales, voz +18 %, remate = dilema que divide.
3. Un guion reciente con medios aprobado: `contenido/guiones/2026-12-01-frontera-salitre-pueblos-fantasma-dinamico.json`.
4. Esquema zod: `src/plantillas/comun/guion.ts` y `src/plantillas/comun/direccion.ts` (Medio/Video).

## Fórmula de la semana (decisión del 07-12, con datos)
- TODOS los temas: Chile + un vecino (Argentina, Perú, Bolivia) con rivalidad o paradoja práctica. Nada lejano.
- Cada guion lleva `medios[]` (fotos/grabados/video real de licencia clara; ≥ 4 tipos de imagen) y remate = PREGUNTA-dilema que divide
  (como Ushuaia: "¿Argentina debería pagar su propio barco, o seguir cruzando por Chile?"), honesta, sin tomar partido.
- A/B de duración (te digo cuál en tu encargo): **D = directa** (§2, 180–230 palabras, `"formula":"directa"`, `"vozRitmo":"+18%"`,
  70–90 s) o **C = larga** (110–140 s: misma redacción directa sin andamiaje —nada de "dicen que", "la verdad es más rara",
  "y aquí está el giro"—, 270–330 palabras, `"vozRitmo":"+12%"`, 6–8 escenas; si el zod de `directa` rechaza por largo, usa la
  fórmula que el esquema permita para ese largo y anótalo en el archivo `.notas.md`).
- **Mínimo en pantalla por imagen:** cada foto/clip/polaroid ≥ 4 s (`duracionSeg` ≥ 4 y en una línea de voz que dure eso o más);
  el validador del largo exige 3,0–4,2 s según el largo del pie, así que pies cortos (≤ 28 caracteres). Ningún tramo > 8 s sin cambio visual.
- Cuadro 0: el país/lugar a color pleno llenando el cuadro (área `trama: "plena"`), rótulo enorme de 1–2 palabras. Nada de océano oscuro.
- Título ≤ 70 caracteres (las banderas emoji cuentan 4 c/u en el validador), con el lugar nombrado y banderas al final.
- `props.referente`: URL de un outlier real del nicho sobre el mismo tipo de tema (verifícala).

## Hechos (no negociable)
- Investiga con web. Cada afirmación con cifra/fecha/nombre: ≥ 2 fuentes independientes, al menos una primaria/institucional
  (tratado, gobierno, Memoria Chilena, BCN, Biblioteca Nacional del Perú, CIJ, papers). Cifras de prensa se dicen como estimación.
- Tabla de hechos en `contenido/verificaciones/<slug>.md` (afirmación · fuente 1 · fuente 2 · confianza). Sin fuente → fuera del guion.
- Temas vivos/sensibles: "Chile dice / Perú dice", cero opinión, cero burla de un país.

## Validación mecánica (obligatoria antes de entregar)
- `npx tsx scripts/validar-guion.mts <archivo>` sin errores.
- `npx tsx scripts/camara.mts <archivo> --solo-resumen` sin violaciones.
- Medios: `npx tsx scripts/videos.mts buscar "<consulta>"` para clips (fija `archivo` exacto y `desdeSeg`); fotos de Commons con
  `archivo` exacto y licencia permitida (PD, CC0, CC BY, CC BY-SA). Nada de noticieros, películas, otros canales.

## Entrega
- Archivo `contenido/borradores/semana-1207/<AAAA-MM-DD>-<HHMM>-frontera-<slug>.json` (fecha/hora = ranura asignada), mismo formato
  de envoltorio que el molde (plantilla, id, titulo, descripcion con "Fuentes:", hashtags, props). `props.id` = `2026-12-07-frontera-<slug>`.
- Escribe cada guion apenas esté listo y validado (no esperes a tener todos): el ritual va contra reloj.
- Al terminar, informe breve: archivo → título → D/C → palabras → riesgos de hechos.
AVISO del orquestador (07-12 03:50): el preparar de la NUBE es más estricto que validar-guion: (1) titulo ≤ 70 unidades UTF-16 (cada bandera emoji = 4); (2) tarjetas.tipo solo 'cifra' | 'barras' | 'linea-tiempo' | 'ranking' (NO 'fecha'). Beagle falló en la nube por ambas.
AVISO 2 (07-12 04:00): en los guiones C se acepta la fórmula 'clasica' del esquema tal como la exige el zod (incluido "Y aquí está el giro:"); es el brazo C del A/B (clásica 110–140 s). El resto del andamiaje (mito inventado, 'dicen que') evítalo si el zod lo permite.
AVISO 3: la nube rechaza los clásicos bajo 110 s de voz real: con 300 palabras y +12 % salen 109 s → usa vozRitmo +8 % o ≥ 320 palabras en los C.
