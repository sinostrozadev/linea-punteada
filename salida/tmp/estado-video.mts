import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const r = await yt.videos.list({ part: ['status', 'processingDetails', 'contentDetails', 'fileDetails', 'snippet'], id: process.argv.slice(2) });
for (const v of r.data.items ?? []) console.log(v.id, JSON.stringify({ st: v.status, pd: v.processingDetails, dur: v.contentDetails?.duration, t: v.snippet?.title }));
