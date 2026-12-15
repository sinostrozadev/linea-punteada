import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const v = await yt.videos.list({ part: ['snippet', 'status', 'contentDetails', 'processingDetails'], id: process.argv[2].split(',') });
for (const x of v.data.items!) console.log(JSON.stringify({ id: x.id, ch: x.snippet!.channelId, title: x.snippet!.title, status: x.status, dur: x.contentDetails!.duration, proc: x.processingDetails?.processingStatus, tags: x.snippet!.tags, cat: x.snippet!.categoryId, desc: process.env.DESC ? x.snippet!.description : x.snippet!.description!.length }, null, 0));
