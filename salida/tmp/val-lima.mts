import fs from 'node:fs';
import { EnvoltorioLargo, aplanar } from '../../src/plantillas/largo/guion';
import { medirCamara, violacionesCamara } from '../../src/plantillas/comun/camara';
const crudo = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const r = EnvoltorioLargo.safeParse(crudo);
if (!r.success) { console.log(r.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`).join('\n')); process.exit(1); }
const v = violacionesCamara(medirCamara(aplanar(r.data.props as never), { continua: false }), { estimado: true });
console.log(`OK esquema. avisos cámara: ${v.length}`); for (const x of v.slice(0, 40)) console.log(' ', x.regla, x.path?.join('.'), x.mensaje);
