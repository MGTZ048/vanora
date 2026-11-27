/**
 * Tipos compartidos de Vanora.
 * Todas las secciones (catálogo, ficha, me-queda, apartado) dependen de estos
 * tipos, así que cualquier cambio aquí afecta a todo el equipo.
 */

export type Categoria =
  | "Blusas"
  | "Camisas"
  | "Vestidos"
  | "Faldas"
  | "Pantalones"
  | "Jeans"
  | "Chamarras"
  | "Suéteres";

export type Estado = "excelente" | "muy bueno" | "bueno";

/**
 * Medidas reales de la prenda en centímetros.
 * - busto, cintura y cadera son CONTORNO completo (medida en plano × 2).
 * - largo es de hombro a bastilla (prendas superiores / vestidos)
 *   o de cintura a bastilla (faldas / pantalones).
 * Solo se incluyen las medidas que aplican a cada tipo de prenda.
 */
export interface Medidas {
  busto?: number;
  cintura?: number;
  cadera?: number;
  largo?: number;
}

/** Foto de la prenda. Si `src` está vacío se muestra un placeholder. */
export interface Foto {
  src?: string;
  alt: string;
}

export interface Prenda {
  id: string;
  nombre: string;
  categoria: Categoria;
  /** Precio en pesos mexicanos (MXN). */
  precio: number;
  /** Talla que dice la etiqueta (puede no coincidir con las medidas reales). */
  tallaEtiqueta: string;
  medidas: Medidas;
  color: string;
  estado: Estado;
  /** Descripción honesta de defectos. Cadena vacía = sin defectos. */
  defectos: string;
  fotos: Foto[];
  disponible: boolean;
}
