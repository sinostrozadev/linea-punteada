/**
 * MEDIOS REALES a pantalla completa: extractos de VIDEO de archivo con licencia libre (scripts/lib/videos.mts) y fotos
 * en secuencia (`medios[]` de cada línea de voz; src/plantillas/comun/direccion.ts). Sirve a las plantillas 9:16
 * (frontera, lugar, ruta) y a la 16:9 (largo): se acomoda al tamaño de la composición.
 *
 * El clip va SIN su audio, con zoom lento, viñeta, la pastilla "● LUGAR · QUÉ ES" y el crédito EN PANTALLA
 * (autor · licencia · fuente) mientras se ve: así se cumple la atribución de CC BY / CC BY-SA sin depender de la descripción.
 */
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FORMATO, PALETA, TIPO, fondoAlfa } from '../../../marca/tokens';
import type { ImagenResuelta } from '../guion';

/** Clip resuelto por scripts/lib/videos.mts (mismo contrato que `VideoResuelto`). */
export type VideoMedio = { tipo: 'video'; src: string; ancho: number; alto: number; duracion: number; titulo: string; pagina: string; autor: string; licencia: string; licenciaUrl?: string; fuente: string; velocidad?: number };
export type FotoMedio = ImagenResuelta & { tipo: 'foto' };
export type MedioResuelto = VideoMedio | FotoMedio;
export type MediosResueltos = Record<string, MedioResuelto>;

type Ventana = { id: string; desde: number; hasta: number; k: number; d: { pie: string; medio?: string } & AjusteFoto };

/** Autor para el crédito: sin la repetición que trae Commons ("Unknown author Unknown author") y con tope de largo. */
const autorCorto = (a0: string, n = 34) => {
  const p = a0.trim().split(/\s+/), m = p.length / 2;
  const a = p.length % 2 === 0 && p.slice(0, m).join(' ') === p.slice(m).join(' ') ? p.slice(0, m).join(' ') : a0;
  return a.length > n ? `${a.slice(0, n - 2).trim()}…` : a;
};

/** Con el marcador del duelo, la pastilla baja: en 9:16 siempre (la tapaba entera); en 16:9 solo si llegaría a tocarlo. */
const topPastilla = (pie: string, horizontal: boolean, marcador: boolean) =>
  horizontal ? (marcador && [...pie].length * 17 + 64 > 500 ? 190 : 118) : marcador ? 408 : 252;

/** Pastilla "● PIE" + crédito, ubicados según el formato de la composición. */
const Rotulos: React.FC<{ pie: string; credito: string; frame: number; fps: number; horizontal: boolean; grabando?: boolean; marcador?: boolean }> = ({ pie, credito, frame, fps, horizontal, grabando, marcador = false }) => {
  const e = spring({ frame: frame - 3, fps, config: { damping: 15, stiffness: 150 } });
  const { height } = useVideoConfig();
  return (
    <>
      <div style={{
        position: 'absolute', top: topPastilla(pie, horizontal, marcador), left: horizontal ? 60 : FORMATO.seguro.lados, display: 'flex', alignItems: 'center', gap: 14, padding: '9px 20px 7px 16px',
        borderRadius: 8, background: fondoAlfa(0.86), transform: `translateX(${(1 - e) * -60}px)`, opacity: Math.min(1, e * 1.5),
        fontFamily: TIPO.condensada, fontSize: horizontal ? 36 : 42, letterSpacing: 2, color: PALETA.tinta, textTransform: 'uppercase', whiteSpace: 'nowrap',
      }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: PALETA.coral, boxShadow: `0 0 10px ${PALETA.coral}`, opacity: grabando ? 0.55 + 0.45 * Math.sin((frame / fps) * 6) : 1 }} />{pie}
      </div>
      <div style={{
        position: 'absolute', left: horizontal ? 60 : FORMATO.seguro.lados, right: horizontal ? 60 : 200, top: horizontal ? height - 52 : FORMATO.alto - FORMATO.seguro.abajo - 30,
        fontFamily: TIPO.texto, fontWeight: 500, fontSize: horizontal ? 19 : 22, color: '#E6EEF5', opacity: 0.82, textShadow: '0 1px 4px #000, 0 0 3px #000', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{credito}</div>
    </>
  );
};

/** Extracto de video real a pantalla completa. `frame` = frames desde que entró; `frames` = cuánto dura en pantalla. */
export const VideoClip: React.FC<{ video: VideoMedio; pie: string; frame: number; frames: number; variante?: number; marcador?: boolean }> = ({ video, pie, frame, frames, variante = 0, marcador }) => {
  const { fps, width, height } = useVideoConfig();
  const horizontal = width > height;
  const p = interpolate(frame, [0, Math.max(1, frames)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sentido = variante % 2 ? -1 : 1;
  // Entrada: golpe de escala de 4 frames (se siente el corte); después zoom lento continuo.
  const golpe = interpolate(frame, [0, 4], [1.05, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile(video.src)} muted playbackRate={video.velocidad ?? 1}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.03 + 0.07 * p) * golpe}) translateX(${sentido * 0.8 * p}%)`, filter: 'saturate(1.1) contrast(1.05)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 66%, rgba(0,0,0,0.5) 100%)' }} />
      <Rotulos pie={pie} credito={`Video: ${autorCorto(video.autor)} · ${video.licencia} · ${video.fuente}`} frame={frame} fps={fps} horizontal={horizontal} grabando marcador={marcador} />
    </AbsoluteFill>
  );
};

/** Lo que el guion puede pedirle a una foto de `medios[]` (src/plantillas/comun/direccion.ts → Foto). */
export type AjusteFoto = {
  encuadre?: 'arriba' | 'centro' | 'abajo';
  /** "contenido" = la foto ENTERA sobre una copia desenfocada que llena el cuadro. "cubrir" = recortada a pantalla completa. */
  ajuste?: 'cubrir' | 'contenido';
  /** Detalle: zoom dentro de la foto (1 = cuadro completo) centrado en `foco` ([x, y] en fracción de la foto). */
  zoom?: number;
  foco?: [number, number];
  /** Señales sobre la foto (plano del barco, un grabado): punto + rótulo; `x`, `y` en fracción de la foto. */
  marcas?: { x: number; y: number; texto: string; enSeg?: number }[];
};

/**
 * REGLA (2026-12-17, largo del Huáscar: Grau salía sin ojos): en una composición HORIZONTAL, una foto más alta que ancha
 * (o casi cuadrada: alto > 0,9 · ancho) NUNCA se recorta a pantalla completa: va entera ("contenido") sobre su copia
 * desenfocada. Se aplica aunque el guion pida "cubrir". En 9:16 (Shorts) no cambia nada salvo `ajuste: "contenido"` explícito.
 */
export const ajusteEfectivo = (imagen: { ancho: number; alto: number }, d: AjusteFoto, horizontal: boolean): 'cubrir' | 'contenido' => {
  const vertical = imagen.alto > imagen.ancho * 0.9;
  if (horizontal && vertical) return 'contenido';
  return d.ajuste ?? 'cubrir';
};

const FY_ENCUADRE = { arriba: 0.22, centro: 0.5, abajo: 0.78 } as const;

/** Rectángulo (px) donde se dibuja la foto, antes del Ken Burns. */
const rectFoto = (W: number, H: number, iw: number, ih: number, modo: 'cubrir' | 'contenido', d: AjusteFoto, anchoPastilla: number, arriba = 0) => {
  if (modo === 'contenido') {
    const c = Math.min(W / iw, (H - arriba) / ih);
    const w = iw * c, h = ih * c;
    // En 16:9 la foto se corre a la derecha lo justo para no quedar bajo la pastilla de arriba a la izquierda.
    const cx = W > H ? Math.min(W - w / 2 - 40, Math.max(W / 2, 60 + anchoPastilla + 30 + w / 2)) : W / 2;
    return { left: cx - w / 2, top: arriba + (H - arriba - h) / 2, width: w, height: h };
  }
  const z = Math.max(1, d.zoom ?? 1);
  const c = Math.max(W / iw, H / ih) * z;
  const w = iw * c, h = ih * c;
  let left: number, top: number;
  if (d.foco) {
    left = W / 2 - d.foco[0] * w;
    top = H / 2 - d.foco[1] * h;
  } else {
    left = (W - w) * 0.5;
    top = (H - h) * FY_ENCUADRE[d.encuadre ?? 'centro'];
  }
  left = Math.min(0, Math.max(W - w, left));
  top = Math.min(0, Math.max(H - h, top));
  return { left, top, width: w, height: h };
};

/** Punto + rótulo sobre la foto (entra con un resorte en su segundo). */
const MarcaFoto: React.FC<{ x: number; y: number; texto: string; frame: number; fps: number; horizontal: boolean; escala: number }> = ({ x, y, texto, frame, fps, horizontal, escala }) => {
  const e = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  if (frame < 0) return null;
  const derecha = x < 0.62;
  const pulso = 1 + 0.5 * ((frame / fps) % 1.2) / 1.2;
  const fs = (horizontal ? 34 : 40) / escala;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: Math.min(1, e * 1.4) }}>
      <div style={{ position: 'absolute', left: -14 / escala, top: -14 / escala, width: 28 / escala, height: 28 / escala, borderRadius: '50%', background: PALETA.coral, border: `${4 / escala}px solid #fff`, boxShadow: '0 0 12px rgba(0,0,0,0.8)', transform: `scale(${e})` }} />
      <div style={{ position: 'absolute', left: -14 / escala, top: -14 / escala, width: 28 / escala, height: 28 / escala, borderRadius: '50%', border: `${3 / escala}px solid ${PALETA.coral}`, transform: `scale(${pulso * 1.6})`, opacity: Math.max(0, 1.5 - pulso) }} />
      <div style={{ position: 'absolute', top: -2 / escala, [derecha ? 'left' : 'right']: 22 / escala, width: 70 / escala * e, height: 4 / escala, background: '#fff', boxShadow: '0 0 6px rgba(0,0,0,0.9)' }} />
      <div style={{
        position: 'absolute', top: -(fs * 0.8), [derecha ? 'left' : 'right']: 96 / escala, padding: `${8 / escala}px ${16 / escala}px ${5 / escala}px`, borderRadius: 8 / escala,
        background: fondoAlfa(0.9), border: `${2 / escala}px solid ${PALETA.coral}`, fontFamily: TIPO.condensada, fontSize: fs, letterSpacing: 2 / escala, color: PALETA.tinta,
        textTransform: 'uppercase', whiteSpace: 'nowrap', transform: `translateX(${(derecha ? -1 : 1) * (1 - e) * 30 / escala}px)`,
      }}>{texto}</div>
    </div>
  );
};

/**
 * Foto de la secuencia de medios (rótulos ubicados para 9:16 o 16:9). Modos (ver `ajusteEfectivo`):
 *  - "cubrir": recortada a pantalla completa (con `encuadre`, o `zoom` + `foco` para un detalle de la misma foto).
 *  - "contenido": la foto entera, centrada, sobre una copia de sí misma ampliada, desenfocada y oscurecida.
 * `marcas` dibuja puntos con rótulo pegados a la foto (se mueven con el Ken Burns).
 * `arriba`: px que ocupa el marcador del duelo; la foto "contenido" va debajo (22-12-2026: les tapaba la cara a Grau y a Cochrane).
 */
export const FotoMedioCompleta: React.FC<{ imagen: FotoMedio | ImagenResuelta; pie: string; frame: number; frames: number; variante?: number; d?: AjusteFoto; credito?: boolean; arriba?: number; marcador?: boolean }> = ({ imagen, pie, frame, frames, variante = 0, d = {}, credito = true, arriba = 0, marcador = arriba > 0 }) => {
  const { fps, width, height } = useVideoConfig();
  const horizontal = width > height;
  const p = interpolate(frame, [0, Math.max(1, frames)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sentido = variante % 2 ? -1 : 1;
  const golpe = interpolate(frame, [0, 4], [1.05, 1], { extrapolateRight: 'clamp' });
  const aj: AjusteFoto = { encuadre: imagen.encuadre, ...d };
  const modo = ajusteEfectivo(imagen, aj, horizontal);
  const anchoPastilla = [...pie].length * (horizontal ? 17 : 20) + 64;
  const r = rectFoto(width, height, imagen.ancho, imagen.alto, modo, aj, anchoPastilla, arriba);
  const contenido = modo === 'contenido';
  // Ken Burns: en "contenido" más suave (la foto entera no debe salirse del cuadro); con zoom de detalle, acercándose.
  const kb = contenido ? (1 + 0.035 * p) * golpe
    : aj.zoom && aj.zoom > 1 ? (1.02 + 0.06 * p) * golpe
    : (variante % 3 === 2 ? 1.16 - 0.1 * p : 1.06 + 0.1 * p) * golpe;
  const tx = contenido ? 0 : sentido * 1.6 * p;
  const escalaMarcas = (r.width / imagen.ancho);
  const marcas = aj.marcas ?? [];
  return (
    <AbsoluteFill style={{ background: PALETA.fondo, overflow: 'hidden' }}>
      {contenido && (
        <Img src={staticFile(imagen.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.18 + 0.04 * p})`, filter: 'blur(38px) brightness(0.42) saturate(0.85)' }} />
      )}
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${kb}) translateX(${tx}%)`, transformOrigin: contenido ? `${((r.left + r.width / 2) / width) * 100}% ${arriba ? 100 : 50}%` : '50% 50%' }}>
        <Img src={staticFile(imagen.src)} style={{ position: 'absolute', left: r.left, top: r.top, width: r.width, height: r.height, filter: 'saturate(1.08) contrast(1.06)',
          boxShadow: contenido ? '0 0 60px rgba(0,0,0,0.75)' : undefined }} />
        {marcas.length > 0 && (
          <div style={{ position: 'absolute', left: r.left, top: r.top, width: imagen.ancho, height: imagen.alto, transform: `scale(${escalaMarcas})`, transformOrigin: '0 0' }}>
            {marcas.map((m, i) => (
              <MarcaFoto key={i} x={m.x * imagen.ancho} y={m.y * imagen.alto} texto={m.texto} frame={frame - Math.round((m.enSeg ?? 0.5 + i * 0.8) * fps)} fps={fps} horizontal={horizontal} escala={escalaMarcas} />
            ))}
          </div>
        )}
      </div>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.38) 100%)' }} />
      <Rotulos pie={pie} credito={credito ? `Foto: ${autorCorto(imagen.autor)} · ${imagen.licencia} · Wikimedia Commons` : ''} frame={frame} fps={fps} horizontal={horizontal} marcador={marcador} />
    </AbsoluteFill>
  );
};

/**
 * Todas las entradas de `vis.fotos` que vienen de `medios[]` (tienen `d.medio`), cada una en su ventana de tiempo.
 * Las plantillas la ponen donde ponen sus fotos a pantalla completa (encima del mapa, debajo de los subtítulos).
 */
export const MediosCompletos: React.FC<{ ventanas: Ventana[]; medios?: MediosResueltos; arriba?: number; marcador?: boolean }> = ({ ventanas, medios, arriba, marcador = !!arriba }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {ventanas.filter((v) => v.d.medio && medios?.[v.d.medio]).map((v, i) => {
        const m = medios![v.d.medio!];
        const desde = Math.round(v.desde * fps), frames = Math.max(1, Math.round((v.hasta - v.desde) * fps));
        return (
          <Sequence key={v.id} from={desde} durationInFrames={frames} layout="none">
            <FrameLocal>{(f) => (m.tipo === 'video' ? <VideoClip video={m} pie={v.d.pie} frame={f} frames={frames} variante={i} marcador={marcador} /> : <FotoMedioCompleta imagen={m} pie={v.d.pie} frame={f} frames={frames} variante={i} arriba={arriba} marcador={marcador} d={{ ajuste: v.d.ajuste, zoom: v.d.zoom, foco: v.d.foco, marcas: v.d.marcas, ...(v.d.encuadre ? { encuadre: v.d.encuadre } : {}) }} />)}</FrameLocal>
          </Sequence>
        );
      })}
    </>
  );
};

/** Dentro de un <Sequence>, useCurrentFrame ya es local (0 = entrada del medio). */
const FrameLocal: React.FC<{ children: (frame: number) => React.ReactElement }> = ({ children }) => children(useCurrentFrame());
