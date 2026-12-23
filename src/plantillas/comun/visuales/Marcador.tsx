/**
 * Capas del DUELO por rounds (comun/duelo.ts): marcador fijo, golpe de punto, bandera que habla y "decides tú".
 * Todo depende de `t` (s): determinista. `escala` y las posiciones las da cada plantilla (9:16 o 16:9).
 */
import React from 'react';
import { interpolate, spring } from 'remotion';
import { PALETA, TIPO, fondoAlfa } from '../../../marca/tokens';
import type { Duelo, DueloResuelto } from '../duelo';
import { BanderaConOjos, type CodigoBandera, type Expresion } from './BanderaConOjos';

const FPS = 60;
const res = (t: number, desde: number, damping = 11) => spring({ frame: Math.round((t - desde) * FPS), fps: FPS, config: { damping, stiffness: 190 } });
const sombra = '0 0 4px rgba(0,0,0,0.95), 0 5px 16px rgba(0,0,0,0.8)';
const borde: React.CSSProperties = { WebkitTextStroke: '8px #111', paintOrder: 'stroke fill' };
/** Duración del golpe "+1". */
const GOLPE = 1.9;

export const puntosEn = (d: DueloResuelto, t: number) => [...d.puntos].reverse().find((p) => t >= p.t) ?? { a: 0, b: 0, t: -9, para: 'publico' as const };
const animo = (d: DueloResuelto, t: number, lado: 'a' | 'b'): Expresion => {
  const p = [...d.puntos].reverse().find((x) => t >= x.t && t < x.t + 2.4);
  if (!p || p.para === 'publico' || p.para === 'ambos') return p?.para === 'publico' ? 'sorpresa' : 'normal';
  return p.para === lado ? 'normal' : 'triste';
};

/** Alto que ocupa el marcador a escala 1. */
export const ALTO_MARCADOR = 176;
export const ANCHO_MARCADOR = 900;

export const Marcador: React.FC<{ duelo: Duelo; d: DueloResuelto; t: number; top: number; ancho: number; escala?: number }> = ({ duelo, d, t, top, ancho, escala = 1 }) => {
  const r = [...d.rounds].reverse().find((x) => t >= x.desde);
  const p = puntosEn(d, t);
  const cifra = (lado: 'a' | 'b') => {
    const ult = [...d.puntos].reverse().find((x) => t >= x.t && (x.para === lado || x.para === 'ambos'));
    const e = ult ? res(t, ult.t, 7) : 1;
    const nuevo = ult && t < ult.t + 1.2;
    return <span style={{ display: 'inline-block', width: 84, textAlign: 'center', transform: `scale(${ult ? 0.4 + 0.6 * e : 1})`, color: nuevo ? PALETA.amarillo : '#fff' }}>{p[lado]}</span>;
  };
  const lado = (l: 'a' | 'b') => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexDirection: l === 'a' ? 'row' : 'row-reverse', width: 330 }}>
      <BanderaConOjos pais={duelo[l].pais as CodigoBandera} t={t} ancho={128} mirada={[l === 'a' ? 0.8 : -0.8, 0]} expresion={animo(d, t, l)} semilla={l === 'a' ? 0 : 1} />
      <div style={{ fontFamily: TIPO.condensada, fontSize: Math.min(62, 440 / duelo[l].nombre.length), whiteSpace: 'nowrap', color: '#fff', letterSpacing: 1, textShadow: sombra }}>{duelo[l].nombre}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: (ancho - ANCHO_MARCADOR) / 2, top, width: ANCHO_MARCADOR, transform: `scale(${escala})`, transformOrigin: '50% 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 112, padding: '0 22px', borderRadius: 24, background: fondoAlfa(0.88), border: '4px solid rgba(255,255,255,0.85)', boxShadow: '0 8px 22px rgba(0,0,0,0.5)', boxSizing: 'border-box' }}>
        {lado('a')}
        <div style={{ display: 'flex', alignItems: 'center', fontFamily: TIPO.condensada, fontSize: 98, lineHeight: 1, paddingTop: 8 }}>{cifra('a')}<span style={{ color: PALETA.tintaSuave, fontSize: 60 }}>–</span>{cifra('b')}</div>
        {lado('b')}
      </div>
      {r && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: -6 }}>
          <div style={{ transform: `scale(${0.6 + 0.4 * res(t, r.desde)})`, padding: '9px 26px 4px', borderRadius: '0 0 18px 18px', background: PALETA.amarillo, color: '#111', fontFamily: TIPO.condensada, fontSize: 44, letterSpacing: 1.5, whiteSpace: 'nowrap' }}>
            ROUND {r.n} · {r.titulo.toUpperCase()}
          </div>
        </div>
      )}
    </div>
  );
};

/** Golpe del punto al centro (y = centro vertical). "ambos" muestra las dos banderas; "publico" no usa esta capa. */
export const GolpePunto: React.FC<{ duelo: Duelo; d: DueloResuelto; t: number; ancho: number; y: number; escala?: number }> = ({ duelo, d, t, ancho, y, escala = 1 }) => {
  const p = d.puntos.find((x) => t >= x.t && t < x.t + GOLPE && x.para !== 'publico');
  if (!p) return null;
  const e = res(t, p.t, 9), o = interpolate(t, [p.t + GOLPE - 0.25, p.t + GOLPE], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const lados = p.para === 'ambos' ? (['a', 'b'] as const) : ([p.para] as ('a' | 'b')[]);
  return (
    <div style={{ position: 'absolute', left: 0, width: ancho, top: y - 210 * escala, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, transform: `scale(${(0.5 + 0.5 * e) * escala}) rotate(${(1 - e) * -8}deg)` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {lados.map((l, i) => <BanderaConOjos key={l} pais={duelo[l].pais as CodigoBandera} t={t} ancho={250} expresion="normal" semilla={i + 2} />)}
        <span style={{ fontFamily: TIPO.condensada, fontSize: 220, lineHeight: 1, color: PALETA.amarillo, ...borde }}>+1</span>
      </div>
      <div style={{ marginTop: 6, padding: '12px 30px 6px', borderRadius: 14, background: fondoAlfa(0.92), fontFamily: TIPO.condensada, fontSize: 62, letterSpacing: 1, color: '#fff', whiteSpace: 'nowrap' }}>
        {p.para === 'ambos' ? 'UNO PARA CADA UNO' : `PUNTO PARA ${duelo[p.para as 'a' | 'b'].nombre}`}
      </div>
      {p.texto && <div style={{ marginTop: 8, fontFamily: TIPO.condensada, fontSize: 44, color: PALETA.amarillo, textShadow: sombra, whiteSpace: 'nowrap' }}>{p.texto.toUpperCase()}</div>}
    </div>
  );
};

/** La bandera del país que habla, grande a su lado (a = izquierda, b = derecha). `y` = borde de abajo. */
export const BanderaHabla: React.FC<{ duelo: Duelo; d: DueloResuelto; t: number; ancho: number; y: number; tam: number; margen: number }> = ({ duelo, d, t, ancho, y, tam, margen }) => {
  const h = d.habla.find((x) => t >= x.desde - 0.1 && t < x.hasta + 0.15);
  // El golpe del punto y el "decides tú" traen sus propias banderas: la que habla se retira.
  if (!h || d.puntos.some((p) => t >= p.t && (p.para === 'publico' || t < p.t + GOLPE))) return null;
  const e = res(t, h.desde - 0.1), izq = h.lado === 'a';
  return (
    <div style={{ position: 'absolute', top: y - tam * 0.72, left: izq ? margen : ancho - margen - tam, transform: `translateX(${(1 - e) * (izq ? -500 : 500)}px) rotate(${Math.sin(t * 5) * 2.5}deg)` }}>
      <BanderaConOjos pais={duelo[h.lado].pais as CodigoBandera} t={t} ancho={tam} mirada={[izq ? 0.35 : -0.35, 0]} hablando={t < h.hasta} semilla={izq ? 0 : 1} />
    </div>
  );
};

/** Desempate: las dos banderas y "DECIDES TÚ". Desde el punto "publico" hasta `hasta`. */
export const DecidesTu: React.FC<{ duelo: Duelo; d: DueloResuelto; t: number; ancho: number; y: number; hasta: number; escala?: number }> = ({ duelo, d, t, ancho, y, hasta, escala = 1 }) => {
  const p = d.puntos.find((x) => x.para === 'publico');
  if (!p || t < p.t || t >= hasta) return null;
  const e = res(t, p.t), late = 1 + 0.03 * Math.sin((t - p.t) * 7);
  return (
    <div style={{ position: 'absolute', left: 0, width: ancho, top: y - 230 * escala, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${(0.6 + 0.4 * e) * escala})` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <BanderaConOjos pais={duelo.a.pais as CodigoBandera} t={t} ancho={330} expresion="sorpresa" semilla={4} />
        <span style={{ fontFamily: TIPO.condensada, fontSize: 130, color: '#fff', ...borde }}>¿?</span>
        <BanderaConOjos pais={duelo.b.pais as CodigoBandera} t={t} ancho={330} expresion="sorpresa" semilla={5} />
      </div>
      <div style={{ marginTop: 16, padding: '16px 40px 6px', borderRadius: 18, background: PALETA.amarillo, color: '#111', fontFamily: TIPO.condensada, fontSize: 92, letterSpacing: 2, transform: `scale(${late})` }}>EL PUNTO LO PONES TÚ</div>
    </div>
  );
};

/** Cuadro 0 del duelo: las dos banderas enfrentadas y VS. Hasta que empieza el primer round. */
export const Versus: React.FC<{ duelo: Duelo; t: number; hasta: number; ancho: number; y: number; escala?: number }> = ({ duelo, t, hasta, ancho, y, escala = 1 }) => {
  if (t >= hasta) return null;
  const o = Math.min(1, (hasta - t) / 0.25), late = 1 + 0.05 * Math.sin(t * 6), choque = Math.abs(Math.sin(t * 2.2)) * 14;
  return (
    <div style={{ position: 'absolute', left: 0, width: ancho, top: y - 160 * escala, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: o, transform: `scale(${escala})` }}>
      <div style={{ transform: `translateX(${choque}px)` }}><BanderaConOjos pais={duelo.a.pais as CodigoBandera} t={t} ancho={390} mirada={[0.9, 0]} expresion="enojo" semilla={0} /></div>
      <span style={{ fontFamily: TIPO.condensada, fontSize: 190, color: PALETA.amarillo, transform: `scale(${late})`, ...borde }}>VS</span>
      <div style={{ transform: `translateX(${-choque}px)` }}><BanderaConOjos pais={duelo.b.pais as CodigoBandera} t={t} ancho={390} mirada={[-0.9, 0]} expresion="enojo" semilla={1} /></div>
    </div>
  );
};
