import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj:any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const q = process.argv[2];
if (q.startsWith('?')) {
  const s = await yt.search.list({ part:['snippet'], q:q.slice(1), type:['video'], maxResults: 15, relevanceLanguage:'es', order:'viewCount' });
  const ids = s.data.items!.map(i=>i.id!.videoId!);
  const v = await yt.videos.list({ part:['statistics','snippet','contentDetails'], id: ids });
  for (const x of v.data.items!) console.log(x.statistics!.viewCount, x.id, x.contentDetails!.duration, x.snippet!.channelTitle, '|', x.snippet!.title);
} else {
  const v = await yt.videos.list({ part:['statistics','snippet'], id: q.split(',') });
  for (const x of v.data.items!) console.log(x.statistics!.viewCount, x.id, x.snippet!.channelTitle, '|', x.snippet!.title);
}
