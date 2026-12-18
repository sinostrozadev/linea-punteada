// Vuelca el texto de las pestañas de Analytics de Studio (overview, alcance, interacción) de cada video a salida/tmp/lectura-studio/<id>-<tab>.txt.
//   flock -w 1800 /tmp/piloto.lock bash -c "node herramientas/navegador/canal-raiz.mjs && node herramientas/navegador/lectura-studio.mjs <id> [<id>…]"
// Impresiones, CTR y fuentes de tráfico solo están en Studio (la API de Analytics no da impresiones y va ~2 días atrás).
import fs from 'node:fs'; import path from 'node:path';
const B='http://127.0.0.1:8777'; const q=encodeURIComponent;
const llamar=async p=>{const r=await fetch(B+p);const t=await r.text();try{return JSON.parse(t)}catch{return t}};
const esperar=ms=>llamar(`/esperar?ms=${ms}`); const texto=async()=>{const t=await llamar('/texto?max=30000');return typeof t==='string'?t:JSON.stringify(t)};
const dir=path.resolve(import.meta.dirname,'..','..','salida','tmp','lectura-studio'); fs.mkdirSync(dir,{recursive:true});
for (const id of process.argv.slice(2)) for (const tab of ['tab-overview','tab-reach_viewers','tab-interest_viewers']) {
  await llamar(`/ir?url=${q(`https://studio.youtube.com/video/${id}/analytics/${tab}/period-default`)}`); await esperar(9000);
  let tx=await texto(); if(tx.length<800){ await esperar(6000); tx=await texto(); }
  fs.writeFileSync(path.join(dir,`${id}-${tab}.txt`),tx); console.log(id,tab,tx.length,'caracteres');
}
