/**
 * Baja a la bandeja local un LARGO renderizado en la nube (.github/workflows/producir-largo.yml):
 *   npx tsx scripts/bajar-largo.mts <run-id>
 * Descarga SOLO el artifact largo-<id>-<run> (no los tramos ni lo preparado) a salida/nube/<run>/, MUEVE el mp4 y el
 * json de bandeja a salida/bandeja/ y la hoja a salida/revisiones/hojas/ (sin copias duplicadas), y borra la carpeta.
 * Si el json de bandeja local ya existe con estado distinto de 'listo' (p. ej. 'subido'), conserva sus campos de subida.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { DIR_BANDEJA, RAIZ, duracionVideo, escribirJson } from './lib/operacion.mjs';

const run = process.argv[2];
if (!run || !/^\d+$/.test(run)) { console.error('uso: npx tsx scripts/bajar-largo.mts <run-id>'); process.exit(2); }
const REPO = 'sinostrozadev/linea-punteada';
const gh = (args: string[]) => spawnSync('gh', args, { cwd: RAIZ, encoding: 'utf8' });

const lista = gh(['api', `repos/${REPO}/actions/runs/${run}/artifacts`, '--jq', '.artifacts[] | select(.name|startswith("largo-")) | "\\(.name) \\(.size_in_bytes)"']);
const [nombre, bytes] = (lista.stdout.trim().split('\n')[0] ?? '').split(' ');
if (!nombre) { console.error(`✗ el run ${run} no tiene artifact largo-* (¿terminó? ${lista.stderr.trim()})`); process.exit(1); }
const mb = Number(bytes) / 1e6;
const libre = Number(spawnSync('df', ['-BM', '--output=avail', RAIZ], { encoding: 'utf8' }).stdout.split('\n')[1]?.replace(/\D/g, '') ?? 0);
console.log(`artifact ${nombre}: ${mb.toFixed(0)} MB · libre en el disco: ${libre} MB`);
if (libre < mb * 2 + 1000) { console.error('✗ poco disco libre para bajarlo con holgura: libera espacio primero.'); process.exit(1); }

const dir = path.join(RAIZ, 'salida', 'nube', run);
fs.mkdirSync(dir, { recursive: true });
const d = gh(['run', 'download', run, '-R', REPO, '-n', nombre, '-D', dir]);
if (d.status !== 0) { console.error(`✗ gh run download: ${d.stderr.trim()}`); process.exit(1); }

const mp4 = fs.readdirSync(dir).find((f) => f.endsWith('.mp4'));
if (!mp4) { console.error(`✗ el artifact no trae mp4 (${fs.readdirSync(dir).join(', ')})`); process.exit(1); }
const id = mp4.replace(/\.mp4$/, '');
const destino = path.join(DIR_BANDEJA, mp4);
fs.renameSync(path.join(dir, mp4), destino);

const jsonNube = JSON.parse(fs.readFileSync(path.join(dir, `${id}.json`), 'utf8'));
const rutaLocal = path.join(DIR_BANDEJA, `${id}.json`);
const local = fs.existsSync(rutaLocal) ? JSON.parse(fs.readFileSync(rutaLocal, 'utf8')) : {};
const duracionSeg = Math.round((await duracionVideo(destino)) * 100) / 100;
escribirJson(rutaLocal, { ...jsonNube, ...(local.estado && local.estado !== 'listo' ? local : {}), duracionSeg, artefacto: `${nombre} (run ${run})` });

const hoja = path.join(dir, `${id}.jpg`);
if (fs.existsSync(hoja)) {
  const h = path.join(RAIZ, 'salida', 'revisiones', 'hojas', `${id}.jpg`);
  fs.mkdirSync(path.dirname(h), { recursive: true });
  fs.renameSync(hoja, h);
}
fs.rmSync(dir, { recursive: true, force: true });
console.log(`✓ ${id}: ${duracionSeg} s → ${path.relative(RAIZ, destino)} (+ json de bandeja${fs.existsSync(hoja) ? '' : ' y hoja'})`);
