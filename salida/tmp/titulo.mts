// Cambia solo el título de un video del canal. uso: npx tsx salida/tmp/titulo.mts <videoId> "<título>"
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const [id, titulo] = process.argv.slice(2);
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const r = await yt.videos.list({ part: ['snippet'], id: [id] }); const s: any = r.data.items?.[0]?.snippet;
if (!s || s.channelId !== 'UCp05AZK18-TL8pp74ntbdUw') { console.log('✗ no es del canal'); process.exit(1); }
await yt.videos.update({ part: ['snippet'], requestBody: { id, snippet: { title: titulo, description: s.description, tags: s.tags, categoryId: s.categoryId, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage } } });
console.log('✓', id, '→', titulo);
