/**
 * Valida un guion `frontera` (envoltorio) con el schema real (fórmula + gramática de cámara) e imprime palabras y
 * duración estimada. Uso: npx tsx scripts/validar-guion.mts <guion.json> [...]
 * Con `plantilla: "largo"` usa EnvoltorioLargo (esquema, cámara estimada, cuadro 0 con algo visible) y, como AVISO, el
 * validador de ritmo de preparar-largo con tiempos estimados por palabras (la voz real lo confirma en la nube).
 */
import fs from 'node:fs';
import { EnvoltorioFrontera } from '../src/plantillas/frontera/guion';
import { palabrasDelGuion } from '../src/plantillas/comun/guion';
import { estimarTiempos } from '../src/plantillas/comun/plan';
import { EnvoltorioLargo, type GuionLargo } from '../src/plantillas/largo/guion';
import { textosHablados } from '../src/plantillas/largo/guion';
import { modeloLargo, planLargo, problemasDeRitmo, tiemposEstimadosLargo, trazadoLargo } from '../src/plantillas/largo/modelo';

/** docs/GUION.md §3b. `comentario` es error; cifras y frases vetadas son avisos (el conteo es por palabras). */
const CIFRA = /^(\d[\d.,]*|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci\p{L}+|veint\p{L}+|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|\p{L}*cientos|\p{L}*cientas|quinientos|quinientas|mil|miles|mill[oó]n|millones)$/iu;
/** Cuenta grupos de palabras numéricas seguidas ("mil novecientos setenta y ocho" = 1 cifra). */
const contarCifras = (crudo: string) => {
  // El marcador del duelo ("dos a uno") no es una cifra que haya que recordar.
  const texto = crudo.replace(/\b(cero|uno|dos|tres|cuatro) a (cero|uno|dos|tres|cuatro)\b/gi, '');
  let n = 0, dentro = false;
  for (const w of texto.split(/\s+/)) {
    const limpia = w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (CIFRA.test(limpia)) { if (!dentro) n++; dentro = !/[.,;:]$/.test(w); } else if (!(dentro && /^y$/i.test(limpia))) dentro = false;
  }
  return n;
};
const VETADAS = [/cabe en una palabra/i, /se mueve otra pieza/i, /la cuentan? distinto/i, /lo resume as[ií]/i, /el hábito terminó/i];
const humano = (g: { comentario?: string; plantilla: string; props: { remate?: string; cierre?: { texto: string } } }, texto: string) => {
  const errores: string[] = [], avisos: string[] = [];
  const remate = (g.props.remate ?? g.props.cierre?.texto ?? '').trim();
  if (!g.comentario?.trim()) errores.push('falta "comentario" en el envoltorio (pregunta para fijar, GUION.md §3b.5)');
  else if (g.comentario.trim() === remate) errores.push('"comentario" repite el remate: tiene que ser otra pregunta');
  const n = contarCifras(texto);
  if (g.plantilla !== 'largo' && n > 6) avisos.push(`${n} cifras habladas (máx. 6, §3b.1): pásalas a pantalla o bórralas`);
  for (const f of texto.split(/(?<=[.?!…])\s+/)) if (contarCifras(f) > (g.plantilla === 'largo' ? 2 : 1)) avisos.push(`${contarCifras(f)} cifras en una frase: "${f.slice(0, 70)}"`);
  for (const v of VETADAS) if (v.test(texto)) avisos.push(`frase vetada (§3b.3): ${texto.match(v)?.[0]}`);
  for (const m of errores) console.log(`  ✗ ${m}`);
  for (const m of avisos) console.log(`  ⚠ ${m}`);
  return errores.length;
};

let malos = 0;
for (const ruta of process.argv.slice(2)) {
  const g = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  if (g.plantilla === 'largo') {
    const rl = EnvoltorioLargo.safeParse(g);
    if (!rl.success) { malos++; console.log(ruta); for (const i of rl.error.issues) console.log(`  ✗ ${i.path.join('.')}: ${i.message}`); continue; }
    const gl = rl.data.props as GuionLargo;
    // Cuadro 0 con conflicto visible (docs/GUION.md §10, regla 8): la apertura declara algo en el momento 0 y usa la fórmula
    // directa (sin ella, todo lo de la apertura entra recién a los 0,9 s y el cuadro 0 es mapa vacío).
    const ap = gl.apertura;
    const en0 = [...(ap.areas ?? []), ...(ap.tarjetas ?? []), ...(ap.etiquetas ?? []), ...(ap.medios ?? []), ...(ap.iconos ?? [])].some((x) => x.aparecerEn === 0)
      || (ap.foto?.aparecerEn === 0) || (ap.polaroid?.aparecerEn === 0);
    const cuadro0: string[] = [];
    if (!en0) cuadro0.push('la apertura no muestra nada en el cuadro 0: pon un área, una tarjeta, una etiqueta o un medio con "aparecerEn": 0');
    if (gl.formula !== 'directa') cuadro0.push('falta "formula": "directa" en props: sin ella lo de la apertura entra a los 0,9 s y el cuadro 0 queda vacío');
    if (cuadro0.length) { malos++; console.log(ruta); for (const m of cuadro0) console.log(`  ✗ apertura (cuadro 0): ${m}`); continue; }
    const plan = planLargo(gl, tiemposEstimadosLargo(gl));
    const ritmo = problemasDeRitmo(gl, plan, modeloLargo(gl, plan, trazadoLargo(gl)));
    console.log(`${ruta}\n  largo · ~${plan.duracionSeg.toFixed(0)} s estimados · título ${[...g.titulo].length} chars\n  ✓ schema + cámara + cuadro 0 OK`);
    if (humano(g, textosHablados(gl).join(' '))) malos++;
    for (const p of ritmo) console.log(`  ⚠ ritmo/${p.regla} (estimado) · ${p.donde}: ${p.mensaje}`);
    continue;
  }
  const r = EnvoltorioFrontera.safeParse(g);
  const p = g.props;
  const t = estimarTiempos(p);
  console.log(`${ruta}\n  ${palabrasDelGuion(p)} palabras · ~${t.total.toFixed(1)} s estimados (sin cierre) · título ${[...g.titulo].length} chars`);
  // Descripción: YouTube rechaza > 5000 BYTES (no caracteres) y el pipeline le suma ~2–2,8 KB de créditos de fotos/mapa
  // (scripts/imagenes.mts agregarCreditos). Los párrafos de créditos escritos a mano ("Fotos: «…»") se descartan al agregar los
  // créditos estructurados, así que no cuentan. Tope del texto propio: 2800 bytes (peru-en-arica y eiffel fallaron en Studio, 14-12).
  const propia = String(g.descripcion ?? '').split('\n\n').filter((b: string) => !/^\s*(Fotos|Imágenes)\s*:/.test(b)).join('\n\n');
  const bytes = Buffer.byteLength(propia, 'utf8');
  const descOk = bytes <= 2800;
  if (!descOk) { malos++; console.log(`  ✗ descripcion: ${bytes} bytes sin contar créditos de fotos (tope 2800; con los créditos pasaría de 5000 y YouTube la rechaza) → acorta fuentes o resumen`); }
  if (humano(g, [p.gancho.texto, ...p.escenas.map((e: { texto: string }) => e.texto), p.remate].join(' '))) malos++;
  if (r.success && descOk) console.log('  ✓ schema + fórmula + cámara OK');
  else if (!r.success) { malos++; for (const i of r.error.issues) console.log(`  ✗ ${i.path.join('.')}: ${i.message}`); }
}
process.exit(malos ? 1 : 0);
