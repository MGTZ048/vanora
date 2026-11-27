/**
 * Lógica pura de filtrado del catálogo (Integrante A).
 * Separada de la UI para poder probarla o reutilizarla por sí sola.
 */
import type { Categoria, Estado, Prenda } from "@/data/tipos";

export interface Filtros {
  texto: string;
  categorias: Categoria[];
  tallas: string[];
  colores: string[];
  estados: Estado[];
  precioMin: number | null;
  precioMax: number | null;
  soloDisponibles: boolean;
}

export const filtrosIniciales: Filtros = {
  texto: "",
  categorias: [],
  tallas: [],
  colores: [],
  estados: [],
  precioMin: null,
  precioMax: null,
  soloDisponibles: false,
};

/** Quita acentos y pasa a minúsculas para que "sueter" encuentre "Suéter". */
function normalizar(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function filtrarPrendas(prendas: Prenda[], f: Filtros): Prenda[] {
  const palabras = normalizar(f.texto).split(/\s+/).filter(Boolean);

  return prendas.filter((p) => {
    // Búsqueda: todas las palabras deben aparecer en nombre, categoría o color.
    if (palabras.length) {
      const pajar = normalizar(`${p.nombre} ${p.categoria} ${p.color}`);
      if (!palabras.every((w) => pajar.includes(w))) return false;
    }
    // Cada grupo de filtros vacío significa "todas".
    if (f.categorias.length && !f.categorias.includes(p.categoria)) return false;
    if (f.tallas.length && !f.tallas.includes(p.tallaEtiqueta)) return false;
    if (f.colores.length && !f.colores.includes(p.color)) return false;
    if (f.estados.length && !f.estados.includes(p.estado)) return false;
    if (f.precioMin !== null && p.precio < f.precioMin) return false;
    if (f.precioMax !== null && p.precio > f.precioMax) return false;
    if (f.soloDisponibles && !p.disponible) return false;
    return true;
  });
}

/** Orden lógico de tallas: letras primero (XS→XL), luego numéricas ascendentes. */
const ordenLetras = ["XS", "S", "M", "L", "XL"];
export function ordenarTallas(tallas: string[]): string[] {
  return [...tallas].sort((a, b) => {
    const ia = ordenLetras.indexOf(a);
    const ib = ordenLetras.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return Number(a) - Number(b);
  });
}
