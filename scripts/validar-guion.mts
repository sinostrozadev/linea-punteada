/**
 * Valida un guion `frontera` (envoltorio) con el schema real (fórmula + gramática de cámara) e imprime palabras y
 * duración estimada. Uso: npx tsx scripts/validar-guion.mts <guion.json> [...]
 */
import fs from 'node:fs';
import { EnvoltorioFrontera } from '../src/plantillas/frontera/guion';
import { palabrasDelGuion } from '../src/plantillas/comun/guion';
import { estimarTiempos } from '../src/plantillas/comun/plan';

let malos = 0;
for (const ruta of process.argv.slice(2)) {
  const g = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  const r = EnvoltorioFrontera.safeParse(g);
  const p = g.props;
  const t = estimarTiempos(p);
  console.log(`${ruta}\n  ${palabrasDelGuion(p)} palabras · ~${t.total.toFixed(1)} s estimados (sin cierre) · título ${[...g.titulo].length} chars`);
  // Descripción: YouTube rechaza > 5000 BYTES (no caracteres) y el pipeline le suma ~2–2,8 KB de créditos de fotos/mapa
  // (scripts/imagenes.mts agregarCreditos). Los párrafos de créditos escritos a mano ("Fotos: «…»") se descartan al agregar los
  // créditos estructurados, así que no cuentan. Tope del texto propio: 2800 bytes (peru-en-arica y eiffel fallaron en Studio, 14-12).
  const propia = String(g.descripcion ?? '').split('\n\n').filter((b: string) => !/^\s*(Fotos|Imágenes)\s*:/.test(b)).join('\n\n');
  const bytes = Buffer.byteLength(propia, 'utf8');
  const descOk = bytes <= 2800;
  if (!descOk) { malos++; console.log(`  ✗ descripcion: ${bytes} bytes sin contar créditos de fotos (tope 2800; con los créditos pasaría de 5000 y YouTube la rechaza) → acorta fuentes o resumen`); }
  if (r.success && descOk) console.log('  ✓ schema + fórmula + cámara OK');
  else if (!r.success) { malos++; for (const i of r.error.issues) console.log(`  ✗ ${i.path.join('.')}: ${i.message}`); }
}
process.exit(malos ? 1 : 0);
