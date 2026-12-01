/**
 * Cambia por la API los metadatos de un video YA subido sin pisar el resto (videos.update, 50 unidades por parte).
 *   npx tsx scripts/metadatos.mts <videoId> [--titulo "…"] [--descripcion-archivo f.txt] [--tags a,b,c]
 *        [--publicar 2026-12-02T20:00:00-03:00 | --sin-fecha] [--sufijo " (versión anterior)"] [--dry]
 * --sin-fecha: deja el video PRIVADO y sin publishAt (para retirar una versión reemplazada sin borrarla).
 * --sufijo: agrega el texto al final del título si aún no lo tiene (recorta para no pasar de 100 caracteres).
 * Al final relee el video e imprime título, privacidad y publishAt (verificación).
 */
import fs from 'node:fs';
import { parseArgs } from 'node:util';
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, escribirJson, leerJson } from './lib/operacion.mjs';

const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    titulo: { type: 'string' }, 'descripcion-archivo': { type: 'string' }, tags: { type: 'string' },
    publicar: { type: 'string' }, 'sin-fecha': { type: 'boolean', default: false }, sufijo: { type: 'string' }, dry: { type: 'boolean', default: false },
  },
});
const videoId = positionals[0];
if (!videoId) { console.error('uso: npx tsx scripts/metadatos.mts <videoId> [opciones] (ver cabecera)'); process.exit(2); }
if (o.publicar && o['sin-fecha']) { console.error('--publicar y --sin-fecha se excluyen'); process.exit(2); }
if (o.publicar) {
  const t = new Date(o.publicar).getTime();
  if (Number.isNaN(t) || t < Date.now() + 15 * 60_000) { console.error('fecha inválida o a menos de 15 min'); process.exit(2); }
}

const cj = leerJson<{ installed?: { client_id: string; client_secret: string }; web?: { client_id: string; client_secret: string } }>(ARCHIVO_CLIENTE_YT);
const c = cj.installed ?? cj.web!;
const cliente = new google.auth.OAuth2(c.client_id, c.client_secret, 'http://127.0.0.1:8765');
const tokens = leerJson<Record<string, unknown>>(ARCHIVO_TOKEN_YT);
cliente.setCredentials(tokens);
cliente.on('tokens', (nuevos) => escribirJson(ARCHIVO_TOKEN_YT, { ...tokens, ...nuevos }, 0o600));
const yt = google.youtube({ version: 'v3', auth: cliente });

const leer = async () => (await yt.videos.list({ part: ['snippet', 'status'], id: [videoId] })).data.items?.[0];
const v = await leer();
if (!v) { console.error('video no encontrado o de otro canal:', videoId); process.exit(1); }
const sn = v.snippet!; const st = v.status!;

const snippetNuevo = { title: sn.title!, description: sn.description ?? '', tags: sn.tags ?? [], categoryId: sn.categoryId!, defaultLanguage: sn.defaultLanguage ?? undefined, defaultAudioLanguage: sn.defaultAudioLanguage ?? undefined };
let cambiaSnippet = false;
if (o.titulo) { snippetNuevo.title = o.titulo; cambiaSnippet = true; }
if (o.sufijo && !snippetNuevo.title.endsWith(o.sufijo)) { snippetNuevo.title = snippetNuevo.title.slice(0, 100 - o.sufijo.length) + o.sufijo; cambiaSnippet = true; }
if (o['descripcion-archivo']) { snippetNuevo.description = fs.readFileSync(o['descripcion-archivo'], 'utf8').trim(); cambiaSnippet = true; }
if (o.tags) { snippetNuevo.tags = o.tags.split(',').map((t) => t.trim()).filter(Boolean); cambiaSnippet = true; }

// videos.update reemplaza el status entero: se conservan los campos escribibles.
const statusNuevo: Record<string, unknown> = {
  privacyStatus: st.privacyStatus, license: st.license, embeddable: st.embeddable, publicStatsViewable: st.publicStatsViewable,
  selfDeclaredMadeForKids: st.selfDeclaredMadeForKids ?? false,
  ...(st.containsSyntheticMedia !== undefined ? { containsSyntheticMedia: st.containsSyntheticMedia } : {}),
  ...(st.publishAt ? { publishAt: st.publishAt } : {}),
};
let cambiaStatus = false;
if (o.publicar) { statusNuevo.privacyStatus = 'private'; statusNuevo.publishAt = new Date(o.publicar).toISOString(); cambiaStatus = true; }
if (o['sin-fecha']) { statusNuevo.privacyStatus = 'private'; delete statusNuevo.publishAt; cambiaStatus = true; }

console.log(`${videoId}: «${sn.title}» ${st.privacyStatus} publishAt=${st.publishAt ?? '—'}`);
if (cambiaSnippet) console.log(`  snippet → «${snippetNuevo.title}» · ${snippetNuevo.description.length} car. · tags ${snippetNuevo.tags.join(',')}`);
if (cambiaStatus) console.log(`  status → ${statusNuevo.privacyStatus} publishAt=${statusNuevo.publishAt ?? '—'}`);
if (o.dry || (!cambiaSnippet && !cambiaStatus)) process.exit(0);

const partes = [...(cambiaSnippet ? ['snippet'] : []), ...(cambiaStatus ? ['status'] : [])];
await yt.videos.update({ part: partes, requestBody: { id: videoId, ...(cambiaSnippet ? { snippet: snippetNuevo } : {}), ...(cambiaStatus ? { status: statusNuevo } : {}) } });
// La lectura justo después del update a veces devuelve el estado viejo (consistencia eventual, visto 2026-12-01): reintentar.
let w = await leer();
for (let i = 0; i < 8; i++) {
  const ok = w && w.snippet!.title === snippetNuevo.title && (w.status!.publishAt ?? undefined) === (statusNuevo.publishAt ? new Date(statusNuevo.publishAt as string).toISOString().replace('.000Z', 'Z') : undefined);
  if (ok) break;
  await new Promise((r) => setTimeout(r, 5000));
  w = await leer();
}
console.log(`✓ releído: «${w!.snippet!.title}» ${w!.status!.privacyStatus} publishAt=${w!.status!.publishAt ?? '—'} canal=${w!.snippet!.channelId}`);
