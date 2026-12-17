import { google } from 'googleapis';
import { ARCHIVO_CLIENTE_YT, ARCHIVO_TOKEN_YT, leerJson } from '/home/santiago/projects/yt/linea-punteada/scripts/lib/operacion.mjs';
const cj: any = leerJson(ARCHIVO_CLIENTE_YT); const c = cj.installed ?? cj.web;
const a = new google.auth.OAuth2(c.client_id, c.client_secret); a.setCredentials(leerJson(ARCHIVO_TOKEN_YT));
const r = await google.youtube({ version: 'v3', auth: a }).videos.list({ part: ['snippet'], id: [process.argv[2]] });
const s = r.data.items![0].snippet!.description!; console.log(Buffer.byteLength(s), s.includes('Miniatura: ilustración'), s.includes('Fuentes'), s.includes('Parte oficial'));
