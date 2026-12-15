// Revisa el ritmo (incluida la regla de fotos) de un largo con sus props ya preparados: npx tsx salida/tmp/ritmo-largo.mts <id>
import fs from 'node:fs';
import { planLargo, modeloLargo, trazadoLargo, problemasDeRitmo } from '../../src/plantillas/largo/modelo';
const id = process.argv[2];
const p = JSON.parse(fs.readFileSync(`${process.env.PROPS ?? `salida/trabajo/${id}.props.json`}`, 'utf8'));
const plan = planLargo(p, p.tiempos);
const m = modeloLargo(p, plan, trazadoLargo(p));
const fin = plan.cierreDesde / plan.fps;
for (const [tipo, arr] of [['foto', m.vis.fotos], ['polaroid', m.vis.polaroids]] as const)
  for (const c of arr) console.log(tipo, c.desde.toFixed(1), (Math.min(c.hasta, fin) - c.desde).toFixed(1), JSON.stringify(c.d).slice(0, 90));
const pr = problemasDeRitmo(p, plan, m);
console.log(pr.length ? pr.map((x) => `${x.regla} · ${x.donde}: ${x.mensaje}`).join('\n') : 'sin problemas de ritmo');
