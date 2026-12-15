import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj:any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const v = await yt.videos.list({ part:['status','snippet','contentDetails'], id: process.argv[2].split(',') });
for (const x of v.data.items!) console.log(x.id, x.status!.privacyStatus, x.status!.publishAt ?? '-', x.status!.uploadStatus, x.contentDetails!.duration, x.snippet!.channelId, '|', x.snippet!.title);
