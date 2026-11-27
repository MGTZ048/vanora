/**
 * Motor de comparación de "¿Me queda?" (Integrante B).
 * Función pura: recibe medidas del cuerpo + prenda y devuelve un veredicto
 * con explicación por medida. Las tolerancias viven en config/tolerancias.ts.
 */
import { toleranciasPara, type RangoHolgura } from "@/config/tolerancias";
import type { Medidas, Prenda } from "@/data/tipos";
import { nombreMedida } from "@/lib/formato";

export type Veredicto = "queda" | "justa" | "no-queda";

/** Medidas que escribe la persona. `largo` es el largo que le gusta (opcional). */
export type MedidasCuerpo = Partial<Record<keyof Medidas, number>>;

export interface DetalleMedida {
  medida: keyof Medidas;
  cuerpo: number;
  prenda: number;
  /** prenda − cuerpo, en cm. */
  diferencia: number;
  veredicto: Veredicto;
  explicacion: string;
}

export interface ResultadoComparacion {
  veredicto: Veredicto;
  detalles: DetalleMedida[];
  /** Medidas de la prenda que no se pudieron comparar porque faltó el dato. */
  sinComparar: (keyof Medidas)[];
}

/** Gravedad de cada veredicto para quedarnos con el peor. */
const gravedad: Record<Veredicto, number> = { queda: 0, justa: 1, "no-queda": 2 };

const cm = (n: number) => `${Math.abs(n)} cm`;

/** Compara una medida de contorno (busto, cintura, cadera) usando holgura. */
function compararContorno(
  medida: keyof Medidas,
  cuerpo: number,
  prenda: number,
  rango: RangoHolgura,
): DetalleMedida {
  const holgura = prenda - cuerpo;
  const nombre = nombreMedida[medida].toLowerCase();
  let veredicto: Veredicto;
  let explicacion: string;

  if (holgura < rango.minima) {
    veredicto = "no-queda";
    explicacion = `La prenda mide ${prenda} cm de ${nombre} y tú ${cuerpo} cm: le faltan ${cm(
      holgura - rango.minima,
    )} para cerrar o entrar sin forzarse.`;
  } else if (holgura < rango.comoda) {
    veredicto = "justa";
    explicacion = `Solo hay ${cm(holgura)} de holgura en ${nombre}. Entra, pero se sentirá ajustada (lo cómodo es al menos ${rango.comoda} cm).`;
  } else if (holgura > rango.maxima) {
    veredicto = "no-queda";
    explicacion = `Sobran ${cm(holgura)} en ${nombre}: te quedaría grande (el máximo razonable es ${rango.maxima} cm de holgura).`;
  } else {
    veredicto = "queda";
    explicacion = `Tiene ${cm(holgura)} de holgura en ${nombre}: queda cómoda.`;
  }

  return { medida, cuerpo, prenda, diferencia: holgura, veredicto, explicacion };
}

/** Compara el largo de la prenda contra el largo que prefiere la persona. */
function compararLargo(
  deseado: number,
  prenda: number,
  tol: { ok: number; justa: number },
): DetalleMedida {
  const dif = prenda - deseado;
  const sentido = dif > 0 ? "más larga" : "más corta";
  let veredicto: Veredicto;
  let explicacion: string;

  if (Math.abs(dif) <= tol.ok) {
    veredicto = "queda";
    explicacion =
      dif === 0
        ? "El largo es exactamente el que buscas."
        : `Es ${cm(dif)} ${sentido} de lo que buscas: prácticamente igual.`;
  } else if (Math.abs(dif) <= tol.justa) {
    veredicto = "justa";
    explicacion = `Es ${cm(dif)} ${sentido} de lo que buscas: se nota, pero puede funcionar.`;
  } else {
    veredicto = "no-queda";
    explicacion = `Es ${cm(dif)} ${sentido} de lo que buscas: el largo no te va a funcionar${
      dif > 0 ? " sin un ajuste de bastilla" : ""
    }.`;
  }

  return { medida: "largo", cuerpo: deseado, prenda, diferencia: dif, veredicto, explicacion };
}

/** Punto de entrada: compara todas las medidas disponibles. */
export function compararMedidas(
  cuerpo: MedidasCuerpo,
  prenda: Prenda,
): ResultadoComparacion {
  const tol = toleranciasPara(prenda.categoria);
  const detalles: DetalleMedida[] = [];
  const sinComparar: (keyof Medidas)[] = [];

  for (const medida of ["busto", "cintura", "cadera"] as const) {
    const p = prenda.medidas[medida];
    if (p === undefined) continue; // La prenda no tiene esta medida.
    const c = cuerpo[medida];
    if (c === undefined || !(c > 0)) {
      sinComparar.push(medida);
      continue;
    }
    detalles.push(compararContorno(medida, c, p, tol[medida]));
  }

  // El largo es opcional: solo se compara si la persona dijo qué largo quiere.
  if (prenda.medidas.largo !== undefined) {
    const c = cuerpo.largo;
    if (c !== undefined && c > 0) {
      detalles.push(compararLargo(c, prenda.medidas.largo, tol.largo));
    } else {
      sinComparar.push("largo");
    }
  }

  const veredicto = detalles.reduce<Veredicto>(
    (peor, d) => (gravedad[d.veredicto] > gravedad[peor] ? d.veredicto : peor),
    "queda",
  );

  return { veredicto, detalles, sinComparar };
}
