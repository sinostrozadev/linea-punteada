/**
 * Genera guiones nuevos para el backlog usando `claude -p` (Claude Code con la suscripción de Santiago;
 * nunca la API de Anthropic).
 *
 *   npx tsx scripts/generar-guiones.mts [--plantilla frontera|lugar|ruta] [--n 5] [--modelo X] [--formula directa|clasica]
 *                                        [--schema <archivo>] [--dry-run] [--mostrar-prompt]
 *
 * System prompt = docs/GUION.md (la fórmula y el estilo del canal, lo escribe Fable; si falta, se usa un
 * resumen mínimo y se avisa). Mensaje = el schema zod COMPARTIDO (src/plantillas/comun/guion.ts) + el de
 * la plantilla (src/plantillas/<p>/guion.ts) tal cual, la forma del envoltorio, 2 guiones de ejemplo, los
 * títulos ya usados y las reglas duras. Se pide SOLO un array JSON; se parsea con tolerancia, se valida con
 * el schema zod real (Guion<P> y Envoltorio<P>: fórmula, 300–480 palabras, índices del mapa) y cada guion
 * queda en contenido/backlog/<plantilla>-<slug>.json con id `pendiente-<plantilla>-<slug>` (el diario lo
 * renombra a `<fecha>-<plantilla>-<slug>` al promoverlo). Si faltan guiones válidos, se reintenta una vez
 * contándole a Claude por qué se descartaron.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';
import {
  DIR_BACKLOG, RAIZ, PLANTILLAS, GuionSchema, asegurarDirectorios, capitalizar, cargarCalendario,
  correr, escribirJson, leerBacklog, leerBandeja, leerGuiones, slugificar, type Guion, type Plantilla,
} from './lib/operacion.mjs';

const { values: opc } = parseArgs({
  args: process.argv.slice(2),
  options: {
    plantilla: { type: 'string' },
    n: { type: 'string', default: '5' },
    // Opus por defecto (regla de orquestación: subagentes nunca Fable). Medido 2026-11-06: 1 guion de frontera ≈ 7 min con Opus;
    // con el modelo por defecto de la sesión (Fable) no terminaba en 10 min.
    modelo: { type: 'string', default: 'opus' },
    // Fórmula del guion (docs/GUION.md §2): directa (Shorts desde 2026-11-18, 70–90 s) o clasica (la de 2–3 min).
    formula: { type: 'string', default: 'directa' },
    schema: { type: 'string' },
    'dry-run': { type: 'boolean', default: false },
    'mostrar-prompt': { type: 'boolean', default: false },
  },
});

const rel = (p: string) => path.relative(RAIZ, p);

// ---------------------------------------------------------------- schema
/** Texto del schema zod de la plantilla, leído tal cual del código fuente. */
export const textoSchema = (plantilla: Plantilla): { ruta: string; texto: string } | null => {
  const ruta = path.join(RAIZ, 'src', 'plantillas', plantilla, 'guion.ts');
  if (!fs.existsSync(ruta)) return null;
  const propio = fs.readFileSync(ruta, 'utf8');
  if (!new RegExp(`Guion${capitalizar(plantilla)}`).test(propio)) return null;
  // El contrato común (gancho, escenas, remate, fuentes, reglas de la fórmula) va primero.
  const comun = fs.readFileSync(path.join(RAIZ, 'src', 'plantillas', 'comun', 'guion.ts'), 'utf8');
  return { ruta, texto: `// ===== src/plantillas/comun/guion.ts =====\n${comun}\n\n// ===== src/plantillas/${plantilla}/guion.ts =====\n${propio}` };
};

interface Validadores { props: z.ZodTypeAny | null; envoltorio: z.ZodTypeAny | null }

/**
 * Importa (con tsx) el schema zod REAL de src/plantillas/<p>/guion.ts: `Guion<P>` valida los props y,
 * si la plantilla lo exporta, `Envoltorio<P>` valida el guion completo. Nunca lanza.
 */
const cargarValidadores = async (plantilla: Plantilla, ruta: string): Promise<Validadores> => {
  const esZod = (x: unknown): x is z.ZodTypeAny => !!x && typeof (x as z.ZodTypeAny).safeParse === 'function';
  try {
    const mod = (await import(pathToFileURL(ruta).href)) as Record<string, unknown>;
    const props = mod[`Guion${capitalizar(plantilla)}`];
    const envoltorio = mod[`Envoltorio${capitalizar(plantilla)}`];
    return { props: esZod(props) ? props : null, envoltorio: esZod(envoltorio) ? envoltorio : null };
  } catch (e) {
    console.error(`  (no pude importar el schema para validar props: ${(e as Error).message.split('\n')[0]})`);
    return { props: null, envoltorio: null };
  }
};

const problemas = (r: z.SafeParseReturnType<unknown, unknown>) =>
  r.success ? '' : r.error.issues.slice(0, 5).map((i) => `${i.path.join('.') || '(raíz)'}: ${i.message}`).join('; ');

// ---------------------------------------------------------------- prompt
const ARCHIVO_GUION = path.join(RAIZ, 'docs', 'GUION.md');

/** Respaldo si docs/GUION.md aún no existe (lo escribe Fable): la fórmula en una línea por paso. */
const GUION_MINIMO = `Eres el guionista de "Línea Punteada" (@lineapunteada), Shorts de geografía narrada en español de 2–3 minutos:
una historia completa sobre un mapa, contada desde el sur del mundo. Fórmula obligatoria: gancho visual imperativo
("Mira la frontera entre…") + lo raro + la pregunta → mito ("Dicen que…") → "La verdad es más rara." → mapa de ruta
("Todo se explica con dos cosas: X e Y.") → actos con la fuente nombrada en la voz ("según…") → "Y aquí está el giro: …"
→ hoy → remate simétrico de dos mitades espejo. Solo hechos verificables con fuente; cifras redondeadas en la voz.`;

const leerGuionMd = (): string => {
  if (fs.existsSync(ARCHIVO_GUION)) return fs.readFileSync(ARCHIVO_GUION, 'utf8');
  console.error('  ⚠ falta docs/GUION.md: uso el resumen mínimo de la fórmula como system prompt.');
  return GUION_MINIMO;
};

const REGLAS_DIRECTA = `REGLAS DURAS — FÓRMULA DIRECTA (docs/GUION.md §2; si no se cumplen, el guion se descarta):
- props.formula = "directa". 180–230 palabras habladas (gancho + escenas + remate) ≈ 70–90 s. 5–7 escenas de 20–40 palabras.
- La PRIMERA FRASE del gancho (≤ 24 palabras) es la paradoja COMPLETA y nombra el lugar: "Bolivia perdió territorio con sus cinco
  vecinos y hoy tiene una armada con miles de marinos, pero no tiene mar." Nunca abre con "Mira", "Fíjate", "Imagina", "¿Sabías…".
- Un número (cifra, año, distancia, "cinco", "la mitad") dentro de las primeras 22 palabras.
- Escenas: solo "acto" (+ 1 "giro" y 1 "hoy" opcionales, sin frase de anuncio). PROHIBIDO: mito, mapa-de-ruta, "la explicación
  fácil", "la verdad es más rara/simple/peor", "todo se explica con", "y al final", "dicen que", "y aquí está el giro", índices.
- Un hecho nuevo cada 5–8 s y al menos 2 anécdotas concretas (una cita corta, una cifra pintoresca, un nombre con gesto).
- Máximo 6 cifras HABLADAS en todo el guion y una por frase (las demás, en pantalla). Un solo protagonista conocido de principio a fin.
- Sin aforismos de cierre, tríadas ni frases bisagra; las frases se unen por causa ("por eso", "pero", "entonces"), no por fechas (GUION.md §3b).
- "comentario" (envoltorio): pregunta para el comentario fijado, DISTINTA del remate, que se conteste desde la propia vida.
- El remate es una PREGUNTA que divida opiniones y se pueda contestar en los comentarios ("¿Mendoza debería haber sido chilena?",
  "¿Quién tenía razón?"), sin engaño ni clickbait que el video no cumpla. ≤ 110 caracteres.
- Sin tarjetaTitulo. El gancho declara planos y pinta el sujeto en el frame 0: área con "trama": "plena" del país/territorio y/o
  "banderas" (personaje bandera con ojos; solo si el encargo lo pide para el A/B). rotulo del gancho = 1–2 palabras ENORMES
  (el lugar o la cifra: "MENDOZA", "500 KM").
- Fuente: no hace falta en la voz; las fuentes primarias van en "fuentes" (con URL) y opcionalmente una "fuente" en pantalla.
- Título ≤ 70 con el LUGAR NOMBRADO (nunca "este pueblo", "esta isla") + banderas emoji al final (🇨🇱🇦🇷). Hashtags: #shorts + 3–5.
- Temas: 80 % Chile o un vecino (Argentina, Bolivia, Perú) u otro tema latinoamericano con demanda probada en los referentes.
- Mapa: coordenadas [lon, lat] reales; índices de escena 0-based (-1 = gancho). Gramática de cámara R1–R5 (sin cortes secos a otro lugar).
- imagen/foto/polaroid: búsqueda EN INGLÉS como los títulos de Commons; nunca personas vivas ni logos.
- Disputas activas: los hechos de las dos partes, cero opinión de la voz (la pregunta del remate es para el público).
- descripcion SIN hashtags; nada "para niños". No repitas temas ni títulos de la lista de usados.`;

const REGLAS = `REGLAS DURAS (si no se cumplen, el guion se descarta):
- Valida contra el schema: 5–9 escenas, ≥ 1 "mito", exactamente 1 "giro" que empieza por "Y aquí está el giro", la última es "hoy",
  ≥ 1 escena con fuenteEnVoz: true (y la fuente dicha en el texto), 300–480 palabras habladas (gancho + escenas + remate).
- rotulo.dice es una palabra EXACTA del texto de esa escena. Rótulos de 1–3 palabras.
- Título ≤ 70 caracteres con contradicción explícita, casi siempre "¿Por qué…?". Nada de rankings ("Los 10…") ni "Descubren…".
- Mapa: coordenadas [lon, lat] reales y verificables; índices de escena 0-based (-1 = gancho); ninguna escena inexistente.
  A escala de ciudad (zoom ≥ 10) las líneas van con "puntos"; "fronteraEntre" solo a escala regional.
- imagen.buscar EN INGLÉS como los títulos de Wikimedia Commons; nunca personas vivas en primer plano ni logos.
- Temas sensibles (disputas activas): solo hechos con fuente, las dos versiones, cero opinión.
- descripcion SIN hashtags; hashtags 4–8 en minúsculas, siempre "#shorts". Nada "para niños".
- No repitas temas ni títulos de la lista de usados, ni los temas de Ñerd (Arizona, capital de Canadá, Chile largo y angosto, Hispaniola, Mongolia).`;

const construirPrompt = (plantilla: Plantilla, n: number, schema: string, rutaSchema: string, ejemplos: Guion[], usados: string[]) => `Genera ${n} guion(es) NUEVOS para la plantilla "${plantilla}" de Línea Punteada.

=== SCHEMA ZOD (${rutaSchema} + contrato común, tal cual) ===
Los "props" de cada guion deben validar contra Guion${capitalizar(plantilla)}; el envoltorio contra Envoltorio${capitalizar(plantilla)}:
\`\`\`ts
${schema}
\`\`\`

=== FORMA DEL GUION (envoltorio) ===
{ "plantilla": "${plantilla}", "id": "pendiente-${plantilla}-<slug>", "titulo": "...", "descripcion": "...", "hashtags": ["#shorts", ...], "comentario": "pregunta distinta del remate, para fijar", "props": { ...según el schema... } }
props.id lleva el mismo valor que el id del envoltorio. No incluyas campos que calcula el pipeline (duracionFrames, tiempos, imagenes, fondoMapa, creditos).

=== EJEMPLOS DE GUIONES EXISTENTES (${ejemplos.length}) ===
${ejemplos.length ? ejemplos.map((g) => JSON.stringify(g, null, 2)).join('\n\n') : '(aún no hay ejemplos: guíate por el schema)'}

=== TÍTULOS YA USADOS (no repetir ni parafrasear) ===
${usados.length ? usados.map((t) => `- ${t}`).join('\n') : '(ninguno)'}

${opc.formula === 'clasica' ? REGLAS : REGLAS_DIRECTA}

RESPONDE SOLO con un array JSON válido de ${n} objeto(s) con la forma del envoltorio. Sin texto antes ni después, sin comentarios, sin bloque de código markdown.`;

// ---------------------------------------------------------------- claude
const llamarClaude = async (prompt: string): Promise<string> => {
  // docs/GUION.md va como system prompt (reemplaza el de Claude Code: aquí solo se escriben guiones).
  const args = ['-p', '--output-format', 'text', '--system-prompt', leerGuionMd()];
  if (opc.modelo) args.push('--model', opc.modelo);
  // El prompt va por stdin (puede ser largo); el argumento corto le dice qué hacer con él.
  args.push('Sigue las instrucciones del texto que recibes por stdin y responde exactamente lo que piden.');
  const r = await correr('claude', args, { silencioso: true, entrada: prompt, env: { CLAUDECODE: '' }, timeoutMs: 10 * 60_000 });
  if (r.codigo !== 0) throw new Error(`claude -p terminó con código ${r.codigo}: ${r.salida.slice(-500)}`);
  return r.salida;
};

/** Extrae el primer array JSON de un texto (tolera texto alrededor y cercos de código). */
export const extraerArray = (texto: string): unknown[] => {
  const sinCercos = texto.replace(/```(?:json)?/g, '');
  const ini = sinCercos.indexOf('[');
  const fin = sinCercos.lastIndexOf(']');
  if (ini < 0 || fin <= ini) throw new Error(`La respuesta no contiene un array JSON:\n${texto.slice(0, 400)}`);
  const candidato = sinCercos.slice(ini, fin + 1);
  try {
    let v: unknown;
    try {
      v = JSON.parse(candidato);
    } catch {
      // Tolerancia: comas colgantes antes de ] o } (error típico de los LLM).
      v = JSON.parse(candidato.replace(/,\s*([\]}])/g, '$1'));
    }
    if (!Array.isArray(v)) throw new Error('no es array');
    return v;
  } catch (e) {
    throw new Error(`No pude parsear el JSON (${(e as Error).message}):\n${candidato.slice(0, 400)}`);
  }
};

// ---------------------------------------------------------------- main
const elegirPlantilla = (): Plantilla => {
  if (opc.plantilla) {
    if (!(PLANTILLAS as readonly string[]).includes(opc.plantilla)) throw new Error(`Plantilla desconocida: ${opc.plantilla} (usa ${PLANTILLAS.join('|')})`);
    return opc.plantilla as Plantilla;
  }
  const backlog = leerBacklog();
  const conSchema = cargarCalendario().rotacion.filter((p) => textoSchema(p) !== null);
  if (conSchema.length === 0) throw new Error('Ninguna plantilla tiene schema zod todavía (src/plantillas/<p>/). Usa --plantilla X --schema <archivo> para probar.');
  return conSchema.map((p) => ({ p, n: backlog.filter((g) => g.plantilla === p).length })).sort((a, b) => a.n - b.n)[0].p;
};

const main = async () => {
  asegurarDirectorios();
  const n = Math.max(1, parseInt(opc.n ?? '5', 10) || 5);
  const plantilla = elegirPlantilla();

  let schema = opc.schema ? { ruta: path.resolve(opc.schema), texto: fs.readFileSync(path.resolve(opc.schema), 'utf8') } : textoSchema(plantilla);
  if (!schema) {
    throw new Error(`La plantilla "${plantilla}" aún no tiene schema zod (Guion${capitalizar(plantilla)}) en src/plantillas/${plantilla}/. Espera a que exista o pasa --schema <archivo>.`);
  }

  const existentes = [...leerGuiones(), ...leerBacklog()];
  // Ejemplos: preferir los guiones curados (contenido/guiones), que ya renderizaron, y luego el backlog.
  // Con la fórmula directa solo sirven de ejemplo los guiones directos (los viejos enseñan el andamiaje que se prohibió).
  const deFormula = (g: Guion) => ((g.props as { formula?: string }).formula === 'directa') === (opc.formula !== 'clasica');
  const ejemplos = [...leerGuiones(), ...leerBacklog()].filter((g) => g.plantilla === plantilla && deFormula(g)).slice(-2).map(({ ruta: _r, ...g }) => g);
  const usados = [...new Set([...existentes.map((g) => g.titulo), ...leerBandeja(true).map((e) => e.titulo)])];

  const prompt = construirPrompt(plantilla, n, schema.texto, rel(schema.ruta), ejemplos, usados);
  if (opc['mostrar-prompt']) console.log(prompt);
  console.log(`Generando ${n} guion(es) de "${plantilla}", de a uno, con claude -p (modelo ${opc.modelo}; prompt ${prompt.length} chars, ${ejemplos.length} ejemplos, ${usados.length} títulos usados)…`);
  if (opc['dry-run']) return console.log('[dry-run] no se llama a claude.');

  const validadores = opc.schema ? { props: null, envoltorio: null } : await cargarValidadores(plantilla, schema.ruta);
  if (!validadores.props) console.error('  ⚠ sin schema importable: solo se valida la forma del envoltorio.');

  let escritos = 0;
  const yaUsados = new Set(usados.map((t) => t.toLowerCase()));
  const rechazos: string[] = [];
  // DE A UNO: cada llamada pide un solo guion (≈ 7 min con Opus; pedir 4 juntos superaba los 10 min de tope y se perdía todo).
  // Hasta 2 intentos por guion: el segundo le cuenta a Claude qué falló. Máximo n*2 llamadas.
  const faltan = 1;
  for (let intento = 1; intento <= n * 2 && escritos < n; intento++) {
    const texto = construirPrompt(plantilla, 1, schema.texto, rel(schema.ruta), ejemplos, [...yaUsados]) +
      (rechazos.length ? `\n\nEn el intento anterior se descartaron guiones por: ${rechazos.slice(-6).join(' || ')}. Corrígelo.` : '');
    let crudos: unknown[];
    try {
      crudos = extraerArray(await llamarClaude(texto));
    } catch (e) {
      console.error(`  ✗ intento ${intento}: ${(e as Error).message.split('\n')[0]}`);
      rechazos.push((e as Error).message.split('\n')[0]);
      continue;
    }
    for (const crudo of crudos.slice(0, faltan)) {
      const r = GuionSchema.safeParse({ ...(crudo as object), plantilla });
      if (!r.success) { rechazos.push(`envoltorio: ${problemas(r)}`); console.error(`  ✗ descartado: ${problemas(r)}`); continue; }
      const g = r.data;
      g.titulo = g.titulo.trim();
      if (g.titulo.length > 70) { rechazos.push(`título de ${g.titulo.length} caracteres (>70): "${g.titulo}"`); console.error(`  ✗ título de ${g.titulo.length} chars (>70): "${g.titulo}"`); continue; }
      if (yaUsados.has(g.titulo.toLowerCase())) { rechazos.push(`título repetido: ${g.titulo}`); console.error(`  ✗ título repetido: ${g.titulo}`); continue; }
      g.hashtags = [...new Set(g.hashtags.map((h) => '#' + h.replace(/^#+/, '').replace(/\s+/g, '').toLowerCase()))].filter((h) => h.length > 1);
      if (!g.hashtags.includes('#shorts')) g.hashtags.unshift('#shorts');

      const slug = slugificar(g.titulo);
      let nombre = `${plantilla}-${slug}`;
      for (let k = 2; fs.existsSync(path.join(DIR_BACKLOG, `${nombre}.json`)); k++) nombre = `${plantilla}-${slug}-${k}`;
      g.id = `pendiente-${nombre}`;
      g.props = { ...g.props, id: g.id, ...(opc.formula === 'clasica' ? {} : { formula: 'directa' }) };

      if (validadores.props) {
        const v = validadores.props.safeParse(g.props);
        if (!v.success) { rechazos.push(`props: ${problemas(v)}`); console.error(`  ✗ props inválidos ("${g.titulo}"): ${problemas(v)}`); continue; }
      }
      if (validadores.envoltorio) {
        const v = validadores.envoltorio.safeParse(g);
        if (!v.success) { rechazos.push(`guion: ${problemas(v)}`); console.error(`  ✗ guion inválido ("${g.titulo}"): ${problemas(v)}`); continue; }
      }
      const destino = path.join(DIR_BACKLOG, `${nombre}.json`);
      escribirJson(destino, g);
      yaUsados.add(g.titulo.toLowerCase());
      escritos++;
      console.log(`  ✓ ${rel(destino)}  — ${g.titulo} (${g.titulo.length} chars)`);
    }
  }
  console.log(`${escritos}/${n} guion(es) escritos en ${rel(DIR_BACKLOG)}.`);
  if (escritos === 0) process.exitCode = 1;
};

main().catch((e) => {
  console.error(`✗ ${(e as Error).message}`);
  process.exit(1);
});
