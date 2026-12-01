// Lectura por fórmula/tema (01-12-2026): Analytics por video (engagedViews≈"se queda", %visto, subs) + clasificación desde los guiones del plan. Uso: npx tsx scripts/lectura.mts (escribe salida/tmp/lectura-0112*.json)
import fs from 'node:fs';
import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from './lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const yt = google.youtube({ version: 'v3', auth: a });
const ya = google.youtubeAnalytics({ version: 'v2', auth: a });

const plan = fs.readFileSync('docs/PLAN-SEMANAL.md', 'utf8');
const d = JSON.parse(plan.match(/```json\n([\s\S]*?)\n```/)![1]);
const ranuras = d.ranuras.filter((r: any) => r.videoId && r.fecha >= '2026-11-05' && r.fecha <= new Date().toISOString().slice(0, 10));
const ids = ranuras.map((r: any) => r.videoId);
const stats: Record<string, any> = {};
for (let i = 0; i < ids.length; i += 50) {
  const v = await yt.videos.list({ part: ['statistics', 'snippet', 'contentDetails', 'status'], id: ids.slice(i, i + 50) });
  for (const x of v.data.items!) stats[x.id!] = x;
}
const an: Record<string, any> = {};
for (let i = 0; i < ids.length; i += 40) {
  const r = await ya.reports.query({
    ids: 'channel==MINE', startDate: '2026-11-01', endDate: new Date().toISOString().slice(0, 10), dimensions: 'video',
    metrics: 'engagedViews,views,averageViewPercentage,averageViewDuration,subscribersGained,shares,comments,likes,estimatedMinutesWatched',
    filters: `video==${ids.slice(i, i + 40).join(',')}`, maxResults: 200,
  });
  const cols = r.data.columnHeaders!.map((h) => h.name!);
  for (const row of r.data.rows ?? []) { const o: any = {}; cols.forEach((k, j) => (o[k] = row[j])); an[o.video] = o; }
}
const out = ranuras.map((r: any) => {
  let g: any = {}; try { g = JSON.parse(fs.readFileSync(r.guion, 'utf8')); } catch {}
  const s = stats[r.videoId]; const A = an[r.videoId] ?? {};
  return {
    fecha: r.fecha, hora: r.hora, id: r.videoId, plantilla: r.plantilla, formula: g.props?.formula ?? (r.plantilla === 'largo' ? 'largo' : 'clasica'),
    banderas: JSON.stringify(g).includes('"banderas"'), medios: JSON.stringify(g).includes('"medios"'),
    titulo: s?.snippet?.title, priv: s?.status?.privacyStatus, vistasPub: +(s?.statistics?.viewCount ?? 0),
    likes: +(s?.statistics?.likeCount ?? 0), coment: +(s?.statistics?.commentCount ?? 0), dur: s?.contentDetails?.duration, ...A,
  };
});
fs.writeFileSync('salida/tmp/lectura-0112.json', JSON.stringify(out, null, 1));
for (const o of out) console.log([o.fecha, o.hora, o.id, o.formula, o.banderas ? 'B' : '-', o.vistasPub, o.engagedViews ?? '', o.views ?? '', o.averageViewPercentage ?? '', o.subscribersGained ?? '', o.shares ?? '', (o.titulo ?? '').slice(0, 60)].join(' | '));

const todo = await ya.reports.query({ ids: 'channel==MINE', startDate: '2026-11-01', endDate: new Date().toISOString().slice(0, 10), dimensions: 'video',
  metrics: 'engagedViews,views,averageViewPercentage,subscribersGained,shares', sort: '-views', maxResults: 200 });
const vistos = new Set(ids);
const faltan = (todo.data.rows ?? []).filter((r: any) => !vistos.has(r[0]));
const st = faltan.length ? (await yt.videos.list({ part: ['snippet','contentDetails'], id: faltan.map((r: any) => r[0]).slice(0, 50) })).data.items! : [];
fs.writeFileSync('salida/tmp/lectura-0112-extra.json', JSON.stringify({ cols: todo.data.columnHeaders!.map((h) => h.name), faltan, st: st.map((x) => ({ id: x.id, t: x.snippet!.title, p: x.snippet!.publishedAt, d: x.contentDetails!.duration })) }, null, 1));
for (const r of faltan) { const x = st.find((y) => y.id === r[0]); console.log('EXTRA', r.join(' | '), x?.snippet?.publishedAt?.slice(0,10), x?.contentDetails?.duration, (x?.snippet?.title ?? '').slice(0, 60)); }
