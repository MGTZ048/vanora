"use client";

/**
 * Fechas de entrega disponibles (Integrante B).
 * Se calculan en el navegador (la fecha "de hoy" es la de quien usa la app),
 * por eso el servidor renderiza la lista vacía y el navegador la completa.
 */
import { useMemo, useSyncExternalStore } from "react";
import { diasConEntrega, diasDisponiblesAdelante } from "@/config/entrega";

export interface FechaEntrega {
  /** AAAA-MM-DD, usado como valor del formulario. */
  valor: string;
  /** "sábado 28 de noviembre" */
  texto: string;
}

const formato = new Intl.DateTimeFormat("es-MX", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const nada = () => () => {};

/** Devuelve la fecha de hoy como texto estable (o null durante el render del servidor). */
function useHoy(): string | null {
  return useSyncExternalStore(
    nada,
    () => new Date().toDateString(),
    () => null,
  );
}

/** Próximos días con entrega, empezando mañana. */
export function useFechasEntrega(): FechaEntrega[] {
  const hoy = useHoy();
  return useMemo(() => {
    if (!hoy) return [];
    const base = new Date(hoy);
    const fechas: FechaEntrega[] = [];
    for (let i = 1; i <= diasDisponiblesAdelante; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      if (!diasConEntrega.includes(d.getDay())) continue;
      const valor = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate(),
      ).padStart(2, "0")}`;
      fechas.push({ valor, texto: formato.format(d) });
    }
    return fechas;
  }, [hoy]);
}
