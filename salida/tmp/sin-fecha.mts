// Deja un video del canal PRIVADO SIN FECHA (quita publishAt) sin tocar título ni descripción. Nunca borra.
// uso: npx tsx salida/tmp/sin-fecha.mts <videoId>
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const id = process.argv[2];
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const v: any = (await yt.videos.list({ part: ['status', 'snippet'], id: [id] })).data.items?.[0];
if (!v) { console.error('no existe', id); process.exit(1); }
if (v.snippet.channelId !== 'UCp05AZK18-TL8pp74ntbdUw') { console.error('otro canal'); process.exit(1); }
if (v.status.privacyStatus === 'public') { console.error('YA es público; no se toca'); process.exit(1); }
const st = v.status;
await yt.videos.update({ part: ['status'], requestBody: { id, status: { privacyStatus: 'private', publishAt: null, selfDeclaredMadeForKids: false, embeddable: st.embeddable, license: st.license, publicStatsViewable: st.publicStatsViewable, containsSyntheticMedia: st.containsSyntheticMedia } } });
const w: any = (await yt.videos.list({ part: ['status', 'processingDetails', 'contentDetails'], id: [id] })).data.items?.[0];
console.log(`${id}: ${w.status.privacyStatus} publishAt=${w.status.publishAt ?? '—'} processing=${w.processingDetails?.processingStatus} dur=${w.contentDetails?.duration}`);
