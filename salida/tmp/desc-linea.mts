// Antepone una línea a la descripción de un video del canal (idempotente; respeta 5000 bytes).
// uso: npx tsx salida/tmp/desc-linea.mts <videoId> "<línea>"
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const [id, linea] = process.argv.slice(2);
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const r = await yt.videos.list({ part: ['snippet'], id: [id] }); const it: any = r.data.items?.[0];
if (!it || it.snippet.channelId !== 'UCp05AZK18-TL8pp74ntbdUw') { console.log('✗ no es del canal', id); process.exit(1); }
const s = it.snippet; if (s.description.includes(linea)) { console.log('= ya estaba', id); process.exit(0); }
const desc = `${linea}\n\n${s.description}`;
if (Buffer.byteLength(desc) > 4990) { console.log('✗ pasaría de 5000 bytes', id); process.exit(1); }
await yt.videos.update({ part: ['snippet'], requestBody: { id, snippet: { title: s.title, description: desc, tags: s.tags, categoryId: s.categoryId, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage } } });
console.log('✓ línea puesta', id);
