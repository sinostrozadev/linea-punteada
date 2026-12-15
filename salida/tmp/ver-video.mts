import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj = leerJson<any>(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const r = await yt.videos.list({ part: ['status', 'snippet', 'contentDetails', 'processingDetails'], id: process.argv.slice(2) });
for (const v of r.data.items ?? []) console.log(v.id, v.snippet?.channelId, JSON.stringify(v.status), v.contentDetails?.duration, v.snippet?.categoryId,
  'thumb:', v.snippet?.thumbnails?.maxres?.url ?? v.snippet?.thumbnails?.high?.url, 'desc:', v.snippet?.description?.length, /0:00 Introducción/.test(v.snippet?.description ?? ''), v.processingDetails?.processingStatus);
