// Imprime el id del comentario de primer nivel del canal en <videoId> que contiene <texto> (sale 1 si no hay).
// uso: npx tsx salida/tmp/ya-comentado.mts <videoId> "<texto>"
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const [id, txt] = process.argv.slice(2); const CANAL = 'UCp05AZK18-TL8pp74ntbdUw';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
let pageToken: string | undefined;
for (let i = 0; i < 5; i++) {
  const r = await yt.commentThreads.list({ part: ['snippet'], videoId: id, maxResults: 100, order: 'time', pageToken });
  for (const t of r.data.items ?? []) {
    const s: any = t.snippet?.topLevelComment?.snippet;
    if (s?.authorChannelId?.value === CANAL && String(s.textOriginal ?? s.textDisplay).includes(txt)) { console.log(t.snippet!.topLevelComment!.id); process.exit(0); }
  }
  pageToken = r.data.nextPageToken ?? undefined; if (!pageToken) break;
}
process.exit(1);
