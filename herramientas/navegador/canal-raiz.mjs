// Pone el piloto en Línea Punteada entrando por la raíz de Studio (gotcha 01-12: el Switch account desde una URL de canal a veces no cambia).
const B='http://127.0.0.1:8777', q=encodeURIComponent, NOMBRE='Línea Punteada', CANAL='UCp05AZK18-TL8pp74ntbdUw';
const ll=async(p)=>{const r=await fetch(B+p);const t=await r.text();try{return JSON.parse(t)}catch{return t}};
const w=(ms)=>ll(`/esperar?ms=${ms}`); const ev=(js)=>ll(`/eval?js=${q(js)}`);
const est=()=>ev(`({u:location.href,n:(document.querySelector('#entity-name, ytcp-navigation-drawer')?.innerText||'').slice(0,80)})`);
for (let i=0;i<3;i++){
  await ll(`/ir?url=${q('https://studio.youtube.com/')}`); await w(6000);
  let e=await est(); console.log('estado',JSON.stringify(e));
  if (e.u.includes(CANAL) && e.n.includes(NOMBRE)) { console.log('OK en', NOMBRE); process.exit(0); }
  // menú de cuenta → Switch account → canal
  await ev(`document.querySelector('#avatar-btn, ytcp-topbar-menu-button-renderer button, #account-button')?.click()`); await w(2500);
  let r=await ll(`/clicktexto?texto=${q('Switch account')}&exacto=1`); console.log('switch',JSON.stringify(r).slice(0,120)); await w(4000);
  r=await ll(`/clicktexto?texto=${q(NOMBRE)}&exacto=1`); console.log('canal',JSON.stringify(r).slice(0,120)); await w(7000);
  e=await est(); console.log('tras',JSON.stringify(e));
  if (e.u.includes(CANAL) && e.n.includes(NOMBRE)) { console.log('OK en', NOMBRE); process.exit(0); }
}
console.log('FALLO cambio de canal'); process.exit(1);
