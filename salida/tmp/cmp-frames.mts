import { fotogramaCrudo, correrBinario, FFMPEG_R } from '../../scripts/lib/fotogramas.mjs';
const D = '/tmp/claude-1000/sync';
for (const f of [3010, 7020, 15530]) {
  const L = (await correrBinario(FFMPEG_R, ['-v', 'error', '-i', `${D}/local-${f}.jpg`, '-vf', 'scale=480:270', '-c:v', 'rawvideo', '-pix_fmt', 'rgb24', '-f', 'image2pipe', 'pipe:1'])).datos;
  const out: string[] = [];
  for (const d of [-2, -1, 0, 1, 2]) {
    const M = await fotogramaCrudo('salida/bandeja/largo-peru-1975.mp4', (f + d + 0.5) / 30, 270, 480);
    let s = 0; for (let i = 0; i < L.length; i++) s += Math.abs(L[i] - M[i]);
    out.push(`${f + d}:${(s / L.length).toFixed(2)}`);
  }
  console.log(`still local ${f} → diferencia con el mp4 en`, out.join('  '));
}
