import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const ids = process.argv[2].split(',');
const r = await yt.videos.list({ part: ['statistics','snippet','status'], id: ids });
for (const v of r.data.items ?? []) console.log(v.id, v.status?.privacyStatus, v.snippet?.publishedAt?.slice(0,16), v.statistics?.viewCount, v.statistics?.likeCount, v.statistics?.commentCount, '|', v.snippet?.title?.slice(0,60));
for (const vid of (process.argv[3]||'').split(',').filter(Boolean)) {
  const cm = await yt.commentThreads.list({ part: ['snippet'], videoId: vid, maxResults: 100, order: 'relevance', textFormat: 'plainText' });
  console.log('== comentarios', vid, cm.data.items?.length);
  for (const t of cm.data.items ?? []) console.log('-', (t.snippet?.topLevelComment?.snippet?.textDisplay||'').replace(/\s+/g,' ').slice(0,220), `(${t.snippet?.topLevelComment?.snippet?.likeCount}👍 ${t.snippet?.totalReplyCount}↩)`);
}
