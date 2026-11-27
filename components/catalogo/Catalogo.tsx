"use client";

/**
 * Sección Catálogo (Integrante A).
 * Recibe las prendas como prop y maneja los filtros en estado local
 * (no se guardan ni se envían a ningún lado).
 */
import { useMemo, useState } from "react";
import type { Categoria, Estado, Prenda } from "@/data/tipos";
import { filtrarPrendas, filtrosIniciales, ordenarTallas, type Filtros } from "./filtrar";
import { PanelFiltros } from "./PanelFiltros";
import { TarjetaPrenda } from "./TarjetaPrenda";

const ordenEstados: Estado[] = ["excelente", "muy bueno", "bueno"];

/** Valores únicos de una lista, en orden de aparición. */
const unicos = <T,>(xs: T[]) => Array.from(new Set(xs));

export function Catalogo({ prendas }: { prendas: Prenda[] }) {
  const [filtros, setFiltros] = useState<Filtros>(filtrosIniciales);

  // Las opciones de cada filtro salen del propio inventario.
  const opciones = useMemo(
    () => ({
      categorias: unicos(prendas.map((p) => p.categoria)) as Categoria[],
      tallas: ordenarTallas(unicos(prendas.map((p) => p.tallaEtiqueta))),
      colores: unicos(prendas.map((p) => p.color)).sort(),
      estados: ordenEstados.filter((e) => prendas.some((p) => p.estado === e)),
    }),
    [prendas],
  );

  const resultado = useMemo(() => filtrarPrendas(prendas, filtros), [prendas, filtros]);

  return (
    <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
      <PanelFiltros
        filtros={filtros}
        opciones={opciones}
        onCambio={setFiltros}
        onLimpiar={() => setFiltros(filtrosIniciales)}
      />

      <section aria-live="polite">
        <p className="mb-6 text-xs uppercase tracking-[0.18em] text-piedra">
          {resultado.length} {resultado.length === 1 ? "prenda" : "prendas"}
        </p>
        {resultado.length === 0 ? (
          <div className="border border-dashed border-arena p-12 text-center">
            <p className="font-serif text-2xl">Nada por aquí… todavía.</p>
            <p className="mt-2 text-sm text-piedra">
              Prueba quitando algún filtro: subimos finds nuevos cada semana.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
            {resultado.map((p) => (
              <TarjetaPrenda key={p.id} prenda={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
