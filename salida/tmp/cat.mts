import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const id = process.argv[2];
const r = await yt.videos.list({ part: ['snippet'], id: [id] }); const s: any = r.data.items![0].snippet;
console.log('antes', s.categoryId, s.defaultLanguage, s.defaultAudioLanguage);
if (process.argv[3] === 'fix') {
  await yt.videos.update({ part: ['snippet'], requestBody: { id, snippet: { title: s.title, description: s.description, tags: s.tags, categoryId: '27', defaultLanguage: 'es-419', defaultAudioLanguage: 'es-419' } } });
  const r2 = await yt.videos.list({ part: ['snippet'], id: [id] }); const s2: any = r2.data.items![0].snippet; console.log('después', s2.categoryId, s2.defaultLanguage, s2.defaultAudioLanguage);
}
