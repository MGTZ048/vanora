/**
 * Tolerancias para la sección "¿Me queda?" (Integrante B).
 *
 * La "holgura" es la diferencia entre la medida de la prenda y la del cuerpo:
 *    holgura = medida de la prenda − medida del cuerpo   (en cm)
 *
 * Para cada medida (busto, cintura, cadera) se define:
 *  - minima:  holgura mínima para que la prenda entre. Menos que esto → "no le queda".
 *  - comoda:  holgura a partir de la cual queda cómoda. Entre `minima` y `comoda` → "le queda justa".
 *  - maxima:  holgura máxima antes de que quede demasiado grande. Más que esto → "no le queda" (grande).
 *
 * Para el largo se compara contra el largo que la persona prefiere:
 *  - largo.ok:     diferencia (±cm) que se considera igual a lo deseado.
 *  - largo.justa:  diferencia (±cm) aceptable pero notoria.
 *  Más allá de `justa` → "no le queda" por largo.
 *
 * Ajusta estos números sin tocar el código de la comparación.
 */
import type { Categoria } from "@/data/tipos";

export interface RangoHolgura {
  minima: number;
  comoda: number;
  maxima: number;
}

export interface Tolerancias {
  busto: RangoHolgura;
  cintura: RangoHolgura;
  cadera: RangoHolgura;
  largo: { ok: number; justa: number };
}

/** Valores base para prendas de tela sin elasticidad. */
export const toleranciasBase: Tolerancias = {
  busto: { minima: 0, comoda: 4, maxima: 20 },
  cintura: { minima: 0, comoda: 3, maxima: 14 },
  cadera: { minima: 0, comoda: 4, maxima: 18 },
  largo: { ok: 3, justa: 7 },
};

/**
 * Ajustes por categoría. Solo se escribe lo que cambia respecto a la base.
 * - Chamarras: se usan sobre otra ropa, necesitan más holgura.
 * - Jeans y pantalones: la cintura debe ajustar más (si queda grande, se cae).
 * - Suéteres y camisas: suelen usarse holgados.
 */
export const toleranciasPorCategoria: Partial<
  Record<Categoria, Partial<Tolerancias>>
> = {
  Chamarras: {
    busto: { minima: 4, comoda: 8, maxima: 24 },
    cintura: { minima: 2, comoda: 6, maxima: 24 },
  },
  Jeans: {
    cintura: { minima: 0, comoda: 2, maxima: 6 },
  },
  Pantalones: {
    cintura: { minima: 0, comoda: 2, maxima: 8 },
  },
  Suéteres: {
    busto: { minima: 2, comoda: 6, maxima: 26 },
    cintura: { minima: 0, comoda: 4, maxima: 26 },
  },
  Camisas: {
    busto: { minima: 2, comoda: 6, maxima: 26 },
    cintura: { minima: 0, comoda: 4, maxima: 26 },
  },
};

/** Devuelve las tolerancias finales para una categoría (base + ajustes). */
export function toleranciasPara(categoria: Categoria): Tolerancias {
  return { ...toleranciasBase, ...toleranciasPorCategoria[categoria] };
}
