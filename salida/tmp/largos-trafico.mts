import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '../../scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const ya = google.youtubeAnalytics({ version: 'v2', auth: a });
for (const v of ['RMjYx4IUpjE','S5BF4K20624','OA5sbBsUMHU','3699jF6jxyg']) {
  const r = await ya.reports.query({ ids: 'channel==MINE', startDate: '2026-11-01', endDate: '2026-11-30', dimensions: 'insightTrafficSourceType', metrics: 'views,estimatedMinutesWatched', filters: `video==${v}` });
  console.log(v, JSON.stringify(r.data.rows));
}
const r = await ya.reports.query({ ids: 'channel==MINE', startDate: '2026-11-01', endDate: '2026-11-30', metrics: 'views,estimatedMinutesWatched,subscribersGained', dimensions: 'creatorContentType' });
console.log('por tipo', JSON.stringify(r.data.rows));
