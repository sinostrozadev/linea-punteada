/**
 * Voz de CUALQUIER plantilla del canal con msedge-tts (narración, no dato rápido).
 *   npx tsx scripts/voz.mts <id> <ruta-guion.json>
 * Recibe las líneas de voz de la plantilla (textosDelGuion: gancho, escenas, remate) y genera
 * public/voz/<id>/<n>.mp3 (0 = gancho, 1..n = escenas, n+1 = remate) y public/voz/<id>/tiempos.json
 * con duración y límites de palabra de cada línea (subtítulos palabra a palabra y rótulos sincronizados).
 * Cachea por hash(texto + voz + prosodia): si la línea no cambió, no vuelve a llamar al servicio.
 * Voz por defecto es-MX-JorgeNeural a +4 % (src/plantillas/comun/guion.ts).
 */
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { parseFile } from 'music-metadata';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOZ_POR_DEFECTO, type GuionBase } from '../src/plantillas/comun/guion';
import { vocesPorLinea, type Duelo } from '../src/plantillas/comun/duelo';
import { habladasDe, alinearHabladas, VERSION_ALINEACION, type Limite } from './lib/alinear.mjs';
import { armarTiempos, textosDelGuion, type Palabra, type Tiempos, type TipoLinea } from '../src/plantillas/comun/plan';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FORMATO_AUDIO = OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3;
/** Narración de 2–3 min: apenas más rápida que la lectura neutra (el dato rápido de Bolita Lab usa +6 %). */
const PROSODIA = { rate: '+4%' };
const REINTENTOS = 3;

/** `limites` = WordBoundary crudos del servicio (para diagnosticar y realinear sin volver a sintetizar). */
type Sidecar = { hash: string; voz: string; duracionAudio: number; palabras: Palabra[]; reales: boolean; texto: string; desfaseMax?: number; alineacion?: number; limites?: { texto: string; inicio: number; fin: number }[] };

const hashDe = (texto: string, voz: string, prosodia = PROSODIA) => crypto.createHash('sha256').update(`${voz}\n${JSON.stringify(prosodia)}\n${texto}`).digest('hex').slice(0, 16);

/** Lee los props de un guion (envoltorio {plantilla, props} o props sueltos) SIN validar: cada preparar-* valida con su schema. */
export const leerProps = (ruta: string): GuionBase => {
  const crudo = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  return (crudo.plantilla ? crudo.props : crudo) as GuionBase;
};

export type LineaVoz = { tipo: TipoLinea; texto: string };

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

const sintetizar = async (tts: MsEdgeTTS, texto: string, prosodia = PROSODIA): Promise<{ audio: Buffer; limites: Limite[] }> => {
  const { audioStream, metadataStream } = tts.toStream(texto, prosodia);
  const partes: Buffer[] = [];
  const limites: Limite[] = [];
  const metaListo = new Promise<void>((resolve) => {
    if (!metadataStream) return resolve();
    metadataStream.on('data', (c: Buffer) => { try { limites.push(...(JSON.parse(c.toString()).Metadata as Limite[])); } catch { /* trozo no JSON: se ignora */ } });
    metadataStream.once('close', () => resolve());
    metadataStream.once('end', () => resolve());
    metadataStream.once('error', () => resolve());
  });
  const limite = setTimeout(() => audioStream.destroy(new Error('tiempo agotado en la síntesis')), 60000);
  try { for await (const c of audioStream) partes.push(c as Buffer); } finally { clearTimeout(limite); }
  await Promise.race([metaListo, esperar(1500)]);
  const audio = Buffer.concat(partes);
  if (audio.length < 1000) throw new Error('audio vacío');
  return { audio, limites };
};

/**
 * Genera (o reutiliza) la voz de las líneas y escribe tiempos.json. Devuelve los tiempos.
 * `lineas` por defecto = textosDelGuion(guion) (gancho, escenas, remate); una plantilla con otra
 * estructura puede pasar las suyas.
 */
export const generarVoz = async (id: string, guion: Pick<GuionBase, 'voz' | 'gancho' | 'escenas' | 'remate'> & { vozRitmo?: string; duelo?: Duelo }, lineas: LineaVoz[] = textosDelGuion(guion)): Promise<Tiempos> => {
  const narrador = guion.voz ?? VOZ_POR_DEFECTO;
  // Duelo: las líneas con `habla` las dice la bandera de ese país con otra voz sintética.
  const voces = vocesPorLinea(guion as Parameters<typeof vocesPorLinea>[0]);
  let vozAbierta = '';
  // Velocidad por guion (`vozRitmo`); sin ella, la de siempre (mismo hash: la caché de los guiones viejos sigue valiendo).
  const prosodia = guion.vozRitmo ? { rate: guion.vozRitmo } : PROSODIA;
  const dir = path.join(RAIZ, 'public/voz', id);
  fs.mkdirSync(dir, { recursive: true });
  let tts: MsEdgeTTS | null = null;
  const medidas: Parameters<typeof armarTiempos>[2] = [];
  try {
    for (let i = 0; i < lineas.length; i++) {
      const { tipo, texto } = lineas[i];
      const voz = voces[i] ?? narrador;
      const mp3 = path.join(dir, `${i}.mp3`);
      const sidecarRuta = path.join(dir, `${i}.json`);
      const hash = hashDe(texto, voz, prosodia);
      let sidecar: Sidecar | null = null;
      if (fs.existsSync(mp3) && fs.existsSync(sidecarRuta)) {
        const previo = JSON.parse(fs.readFileSync(sidecarRuta, 'utf8')) as Sidecar;
        if (previo.hash === hash && previo.limites) {
          sidecar = previo;
          if (previo.alineacion !== VERSION_ALINEACION) {
            // Otro algoritmo de alineación: se recalcula con los límites guardados, sin llamar al servicio.
            const r = alinearHabladas(texto, previo.limites, previo.duracionAudio);
            sidecar = { ...previo, palabras: r.palabras, reales: r.reales, desfaseMax: r.desfaseMax, alineacion: VERSION_ALINEACION };
            fs.writeFileSync(sidecarRuta, JSON.stringify(sidecar, null, 2) + '\n');
            console.log(`~ voz ${id}/${i} (${tipo}): realineada (desfase máx ${r.desfaseMax}s)`);
          }
        } // sin `limites` (sidecar antiguo): se vuelve a sintetizar para guardarlos
      }
      if (!sidecar) {
        let ultimoError: unknown = null;
        for (let intento = 1; intento <= REINTENTOS && !sidecar; intento++) {
          try {
            if (tts && vozAbierta !== voz) { tts.close(); tts = null; }
            if (!tts) { vozAbierta = voz; tts = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 30000 }); await tts.setMetadata(voz, FORMATO_AUDIO, { wordBoundaryEnabled: true }); }
            const { audio, limites } = await sintetizar(tts, texto, prosodia);
            const tmp = `${mp3}.tmp.mp3`;
            fs.writeFileSync(tmp, audio);
            const meta = await parseFile(tmp);
            const duracionAudio = meta.format.duration ?? 0;
            if (!(duracionAudio > 0)) throw new Error('mp3 sin duración válida');
            fs.renameSync(tmp, mp3);
            const habladas = habladasDe(limites);
            const { palabras, reales, desfaseMax } = alinearHabladas(texto, habladas, duracionAudio);
            sidecar = { hash, voz, duracionAudio: +duracionAudio.toFixed(3), palabras, reales, texto, desfaseMax, alineacion: VERSION_ALINEACION, limites: habladas };
            fs.writeFileSync(sidecarRuta, JSON.stringify(sidecar, null, 2) + '\n');
            console.log(`+ voz ${id}/${i} (${tipo}): ${sidecar.duracionAudio}s, ${palabras.length} palabras${reales ? '' : ' (estimadas)'}`);
          } catch (e) {
            ultimoError = e;
            console.warn(`! voz ${id}/${i} intento ${intento}/${REINTENTOS} falló: ${(e as Error).message}`);
            try { tts?.close(); } catch { /* ya cerrado */ }
            tts = null;
            await esperar(1200 * intento);
          }
        }
        if (!sidecar) throw new Error(`No se pudo sintetizar la línea ${i} ("${texto.slice(0, 40)}…"): ${(ultimoError as Error)?.message}`);
      } else {
        console.log(`= voz ${id}/${i} (${tipo}): en caché`);
      }
      medidas.push({ tipo, texto, archivo: `voz/${id}/${i}.mp3`, duracionAudio: sidecar.duracionAudio, palabras: sidecar.palabras, reales: sidecar.reales, desfaseMax: sidecar.desfaseMax });
    }
  } finally {
    try { tts?.close(); } catch { /* nada */ }
  }
  const tiempos = armarTiempos(id, narrador, medidas);
  fs.writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify(tiempos, null, 2) + '\n');
  console.log(`tiempos.json: ${tiempos.lineas.length} líneas, ${tiempos.total.toFixed(2)}s de voz, límites ${tiempos.limitesReales ? 'reales' : 'estimados'}`);
  return tiempos;
};

const esPrincipal = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (esPrincipal) {
  const [id, rutaGuion] = process.argv.slice(2);
  if (!id || !rutaGuion) { console.error('uso: npx tsx scripts/voz.mts <id> <ruta-guion.json>'); process.exit(2); }
  const guion = leerProps(path.resolve(rutaGuion));
  generarVoz(id, guion).then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
}
