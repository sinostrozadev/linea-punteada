// Tras estreno por API (corre en la nube, idempotente): para cada salida/tras-estreno/<largo>.json con el largo ya PÚBLICO,
// antepone la línea con el enlace en la descripción de los Shorts y publica los comentarios que falten (busca la "marca"
// entre los comentarios del canal antes de publicar). Un comentario en un video aún privado se salta y se reintenta la hora siguiente.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const sh = (args: string[]) => { try { return { ok: true, out: execFileSync('npx', ['tsx', ...args], { encoding: 'utf8' }) }; } catch (e: any) { return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? '') }; } };
const estado = (v: string) => (sh(['salida/tmp/estado-video.mts', v]).out.match(/"privacyStatus":"([a-z]+)"/) ?? [])[1];
for (const f of fs.readdirSync('salida/tras-estreno').filter((x) => x.endsWith('.json'))) {
  const c = JSON.parse(fs.readFileSync(`salida/tras-estreno/${f}`, 'utf8'));
  if (estado(c.largo) !== 'public') { console.log(`· ${c.largo}: aún no es público`); continue; }
  for (const s of c.shortsDescripcion ?? []) console.log(sh(['salida/tmp/desc-linea.mts', s, c.linea]).out.trim());
  for (const k of c.comentarios ?? []) {
    if (sh(['salida/tmp/ya-comentado.mts', k.video, k.marca]).ok) { console.log(`= ${k.video} ya tiene "${k.marca}"`); continue; }
    if (estado(k.video) !== 'public') { console.log(`· ${k.video} privado: comentario pendiente`); continue; }
    const texto = k.archivo ? fs.readFileSync(k.archivo, 'utf8').trim() : k.texto;
    const r = sh(['scripts/comentar.mts', k.video, texto]); console.log(r.ok ? `✓ ${k.video}: ${r.out.trim().split('\n').pop()}` : `✗ ${k.video}: ${r.out.slice(-300)}`);
  }
}
