/** Momento de aparición de una capa y búsqueda de su palabra. Aparte para que duelo.ts y direccion.ts no se importen en círculo. */
import { z } from 'zod';
import { normalizar, type Palabra } from './plan';

/** Palabra exacta de la escena ("1929", "Hito#2") o segundos desde su inicio. */
export const Momento = z.union([z.string().min(1), z.number().min(0)]);
export type Momento = z.infer<typeof Momento>;

/** Busca la n-ésima aparición de una palabra ("Hito#2") en las palabras de la línea (palabra completa normalizada). */
export const buscarPalabraN = (palabras: Palabra[], palabra: string): number => {
  const m = /^(.*?)#(\d+)$/.exec(palabra.trim());
  const w = normalizar(m ? m[1] : palabra);
  let veces = m ? Number(m[2]) : 1;
  if (!w) return -1;
  for (let i = 0; i < palabras.length; i++) if (normalizar(palabras[i].texto) === w && --veces === 0) return i;
  return -1;
};
