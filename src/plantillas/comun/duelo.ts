/**
 * DUELO POR ROUNDS (desde 2026-12-22, docs/DUELO.md): marcador entre dos países que vale para el Short (`frontera`) y el
 * `largo`. Módulo puro. En el guion:
 *   props.duelo = { a: { pais: "PE", nombre: "PERÚ" }, b: { pais: "CL", nombre: "CHILE" } }
 * y en cualquier línea de voz (escena del Short o bloque del largo):
 *   round: "LA PAPA"                          → empieza un round (en el largo cada capítulo es un round, no hace falta)
 *   punto: { para: "a", en: "Perú", texto }   → suma en esa palabra. "ambos" = uno a cada uno; "publico" = lo deciden los comentarios
 *   habla: "a"                                → la línea la dice el país (su bandera habla, con otra voz sintética)
 * REGLA: el canal no declara ganador. El marcador final es EMPATE y el último round es "publico" (lo exige el validador).
 */
import { z } from 'zod';
import { Momento } from './momento';
import type { Evento, Plan } from './plan';
import { buscarPalabraN } from './momento';

export const PAISES_DUELO = ['CL', 'AR', 'BO', 'PE'] as const;
/** Voz sintética con la que "habla" cada bandera (personaje dibujado, no una persona). */
export const VOZ_PAIS: Record<(typeof PAISES_DUELO)[number], string> = {
  CL: 'es-CL-LorenzoNeural', PE: 'es-PE-AlexNeural', AR: 'es-AR-TomasNeural', BO: 'es-BO-MarceloNeural',
};
const Lado = z.object({ pais: z.enum(PAISES_DUELO), nombre: z.string().min(2).max(12) });
export const Duelo = z.object({ a: Lado, b: Lado });
export type Duelo = z.infer<typeof Duelo>;

export const Punto = z.object({
  para: z.enum(['a', 'b', 'ambos', 'publico']),
  /** Palabra exacta de la línea en la que cae el punto (por defecto, 1 s antes del final de la línea). */
  en: Momento.optional(),
  /** Por qué, en ≤ 34 caracteres: "SE DOMESTICÓ EN SUS ANDES". */
  texto: z.string().max(34).optional(),
});
export type Punto = z.infer<typeof Punto>;

/** Campos que puede llevar cualquier línea de voz. */
export const CamposDueloLinea = {
  round: z.string().min(2).max(22).optional(),
  punto: Punto.optional(),
  habla: z.enum(['a', 'b']).optional(),
};
type LineaDuelo = { round?: string; punto?: Punto; habla?: 'a' | 'b' };
type GuionDuelo = { duelo?: Duelo; gancho: LineaDuelo; escenas: LineaDuelo[] };

/** Voz de cada línea (undefined = la del narrador), en el orden de textosDelGuion. */
export const vocesPorLinea = (g: GuionDuelo): (string | undefined)[] =>
  [g.gancho, ...g.escenas, {} as LineaDuelo].map((l) => (g.duelo && l.habla ? VOZ_PAIS[g.duelo[l.habla].pais] : undefined));

export const problemasDuelo = (g: GuionDuelo): string[] => {
  const lineas = [g.gancho, ...g.escenas];
  const usa = lineas.some((l) => l.round || l.punto || l.habla);
  if (!g.duelo) return usa ? ['round/punto/habla necesitan `duelo` en props'] : [];
  const p: string[] = [];
  const puntos = lineas.map((l) => l.punto).filter((x): x is Punto => !!x);
  const suma = (l: 'a' | 'b') => puntos.filter((x) => x.para === l || x.para === 'ambos').length;
  if (suma('a') !== suma('b')) p.push(`el marcador termina ${suma('a')}–${suma('b')}: el canal no declara ganador, tiene que terminar en empate`);
  if (puntos[puntos.length - 1]?.para !== 'publico') p.push('el último punto es "publico": lo deciden los comentarios');
  if (!lineas.some((l) => l.round)) p.push('un duelo necesita líneas con `round`');
  return p;
};

export type DueloResuelto = {
  rounds: { n: number; titulo: string; desde: number; hasta: number }[];
  puntos: { t: number; para: Punto['para']; texto?: string; a: number; b: number }[];
  habla: { lado: 'a' | 'b'; desde: number; hasta: number }[];
};
/** Todo en segundos absolutos del video. */
export const resolverDuelo = (g: GuionDuelo, plan: Plan): DueloResuelto | null => {
  if (!g.duelo) return null;
  const fin = plan.cierreDesde / plan.fps;
  const out: DueloResuelto = { rounds: [], puntos: [], habla: [] };
  let a = 0, b = 0;
  [g.gancho, ...g.escenas].forEach((l, k) => {
    const L = plan.bloques[k].linea, base = L.inicio;
    if (l.round) out.rounds.push({ n: out.rounds.length + 1, titulo: l.round, desde: base, hasta: fin });
    if (l.habla) out.habla.push({ lado: l.habla, desde: base, hasta: base + L.duracionHablada });
    if (l.punto) {
      let t = base + Math.max(0.3, L.duracionHablada - 1);
      if (typeof l.punto.en === 'number') t = base + l.punto.en;
      else if (l.punto.en) { const i = buscarPalabraN(L.palabras, l.punto.en); if (i >= 0) t = base + L.palabras[i].inicio; }
      if (l.punto.para === 'a' || l.punto.para === 'ambos') a++;
      if (l.punto.para === 'b' || l.punto.para === 'ambos') b++;
      out.puntos.push({ t, para: l.punto.para, texto: l.punto.texto, a, b });
    }
  });
  out.rounds.forEach((r, i) => { if (out.rounds[i + 1]) r.hasta = out.rounds[i + 1].desde; });
  return out;
};

/** SFX: campana al empezar cada round y tres notas en cada punto. */
export const eventosDuelo = (g: GuionDuelo, plan: Plan): Evento[] => {
  const d = resolverDuelo(g, plan);
  if (!d) return [];
  return [
    ...d.rounds.map((r): Evento => ({ t: r.desde, tipo: 'campana', fuerza: 1 })),
    ...d.puntos.map((p): Evento => ({ t: p.t, tipo: p.para === 'publico' ? 'golpe' : 'punto', fuerza: 1 })),
  ];
};
