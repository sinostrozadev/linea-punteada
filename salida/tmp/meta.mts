// Pone título, descripción, etiquetas, categoría e idioma de un video ya subido desde su json de bandeja (rescate de subidas a medias).
// uso: npx tsx salida/tmp/meta.mts <videoId> <bandejaId>
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const [id, bid] = process.argv.slice(2);
const m: any = leerJson(`salida/bandeja/${bid}.json`);
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const tags = (m.hashtags || []).map((h: string) => h.replace(/^#/, ''));
await yt.videos.update({ part: ['snippet'], requestBody: { id, snippet: { title: m.titulo, description: m.descripcion, tags, categoryId: '27', defaultLanguage: 'es-419', defaultAudioLanguage: 'es-419' } } });
const r = await yt.videos.list({ part: ['snippet'], id: [id] }); const s: any = r.data.items![0].snippet;
console.log('título:', s.title, '| desc ok:', s.description.slice(0, 40) === String(m.descripcion).slice(0, 40), '| cat', s.categoryId);
