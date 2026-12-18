/**
 * Revisión automática ANTES de subir (la llaman producir.yml y producir-largo.yml si existe; exit ≠ 0 = NO se sube).
 *   npx tsx scripts/revisar-antes-de-subir.mts --mp4 <mp4> --guion <ruta>
 *
 * Regla 1 · retratos (2026-12-17; casos: Grau sin ojos en la v1 del Huáscar, Basadre sin cara en la v2 de Tacna):
 *   en 16:9 una foto vertical o casi cuadrada (alto > 0,9 · ancho) va ENTERA, nunca recortada a pantalla completa.
 *   La plantilla lo fuerza (`ajusteEfectivo` en comun/visuales/Medios.tsx y la rama de `foto` en largo/Largo.tsx);
 *   aquí se comprueba que esa protección siga en el código (si alguien la quita, NO se sube) y se listan las fotos
 *   verticales del guion preparado para mirarlas en las hojas.
 * Regla 2 · el mp4 existe y no está vacío.
 * Lo visual fino (caras, tramos de mapa casi idénticos) se mira en las hojas: workflow `fotogramas.yml` (sin bajar el mp4).
 */
import fs from 'node:fs';
import path from 'node:path';
import { ajusteEfectivo } from '../src/plantillas/comun/visuales/Medios';

const RAIZ = path.resolve(import.meta.dirname, '..');
const arg = (n: string) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const mp4 = arg('--mp4'), guion = arg('--guion');
const errores: string[] = [];
const avisos: string[] = [];

// Regla 2
if (!mp4 || !fs.existsSync(mp4) || fs.statSync(mp4).size < 100_000) errores.push(`mp4 ausente o vacío: ${mp4}`);

// Regla 1a: la protección sigue en la plantilla (prueba de comportamiento + presencia de la rama del largo).
const casos: [number, number, boolean, 'cubrir' | 'contenido'][] = [
  [1200, 1600, true, 'contenido'], // retrato en 16:9 → entero aunque el guion pida cubrir
  [1272, 1316, true, 'contenido'], // casi cuadrada (Basadre)
  [4000, 2250, true, 'cubrir'],    // apaisada → pantalla completa
];
for (const [ancho, alto, horiz, esperado] of casos) {
  const r = ajusteEfectivo({ ancho, alto }, { ajuste: 'cubrir' } as any, horiz);
  if (r !== esperado) errores.push(`ajusteEfectivo(${ancho}×${alto}, horizontal=${horiz}) = ${r}, se esperaba ${esperado}: la regla de retratos se rompió`);
}
const largoTsx = fs.readFileSync(path.join(RAIZ, 'src/plantillas/largo/Largo.tsx'), 'utf8');
if (!/img\.alto\s*>\s*img\.ancho\s*\*\s*0\.9/.test(largoTsx)) errores.push('Largo.tsx perdió la rama de `foto` vertical entera (img.alto > img.ancho * 0.9)');

// Regla 1b: listar fotos verticales del guion preparado (props con ancho/alto resueltos), si están.
if (guion) {
  const id = (() => { try { return JSON.parse(fs.readFileSync(guion, 'utf8')).id as string; } catch { return path.basename(guion, '.json'); } })();
  const props = [id, path.basename(guion, '.json')].map((n) => path.join(RAIZ, 'salida/trabajo', `${n}.props.json`)).find((p) => fs.existsSync(p));
  if (props) {
    const verticales: string[] = [];
    const recorrer = (o: any): void => {
      if (Array.isArray(o)) { o.forEach(recorrer); return; }
      if (o && typeof o === 'object') {
        if (typeof o.ancho === 'number' && typeof o.alto === 'number' && o.alto > o.ancho * 0.9) verticales.push(`${o.pie ?? o.archivo ?? o.src ?? '?'} (${o.ancho}×${o.alto})`);
        Object.values(o).forEach(recorrer);
      }
    };
    recorrer(JSON.parse(fs.readFileSync(props, 'utf8')));
    if (verticales.length) avisos.push(`fotos verticales (van enteras; mirarlas en las hojas): ${[...new Set(verticales)].join(' · ')}`);
  }
}

for (const a of avisos) console.log(`⚠ ${a}`);
for (const e of errores) console.error(`✗ ${e}`);
if (process.env.GITHUB_STEP_SUMMARY) {
  const lineas = [...errores.map((e) => `- ✗ ${e}`), ...avisos.map((a) => `- ⚠ ${a}`)];
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Revisión antes de subir\n${lineas.join('\n') || '- ✓ sin problemas'}\n`);
}
if (errores.length) process.exit(1);
console.log('✓ revisión antes de subir: OK');
