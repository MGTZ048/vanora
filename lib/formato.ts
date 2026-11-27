/** Utilidades de formato compartidas. */

const pesos = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/** 350 → "$350" */
export function formatoPrecio(valor: number): string {
  return pesos.format(valor);
}

/** "muy bueno" → "Muy bueno" */
export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Nombre legible de cada medida. */
export const nombreMedida: Record<string, string> = {
  busto: "Busto / pecho",
  cintura: "Cintura",
  cadera: "Cadera",
  largo: "Largo",
};
