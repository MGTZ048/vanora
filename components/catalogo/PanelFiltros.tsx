"use client";

/** Panel lateral de filtros del catálogo (Integrante A). */
import type { Categoria, Estado } from "@/data/tipos";
import { capitalizar } from "@/lib/formato";
import type { Filtros } from "./filtrar";

interface Opciones {
  categorias: Categoria[];
  tallas: string[];
  colores: string[];
  estados: Estado[];
}

interface Props {
  filtros: Filtros;
  opciones: Opciones;
  onCambio: (f: Filtros) => void;
  onLimpiar: () => void;
}

/** Agrega o quita un valor de una lista (para casillas de selección múltiple). */
function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor];
}

/** Grupo de "chips" seleccionables. */
function Grupo<T extends string>({
  titulo,
  valores,
  seleccion,
  onAlternar,
}: {
  titulo: string;
  valores: T[];
  seleccion: T[];
  onAlternar: (v: T) => void;
}) {
  return (
    <fieldset className="border-t border-linea pt-5">
      <legend className="etiqueta">{titulo}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {valores.map((v) => {
          const activo = seleccion.includes(v);
          return (
            <button
              key={v}
              type="button"
              aria-pressed={activo}
              onClick={() => onAlternar(v)}
              className={`border px-3 py-1.5 text-xs transition ${
                activo
                  ? "border-tinta bg-tinta text-crema"
                  : "border-linea hover:border-tinta"
              }`}
            >
              {capitalizar(v)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PanelFiltros({ filtros, opciones, onCambio, onLimpiar }: Props) {
  // Helper para actualizar una sola propiedad de los filtros.
  const set = <K extends keyof Filtros>(clave: K, valor: Filtros[K]) =>
    onCambio({ ...filtros, [clave]: valor });

  /** Convierte el texto del input de precio a número o null si está vacío. */
  const aNumero = (s: string) => (s.trim() === "" ? null : Math.max(0, Number(s)));

  return (
    <aside className="space-y-5">
      <div>
        <label htmlFor="buscar" className="etiqueta">
          Buscar
        </label>
        <input
          id="buscar"
          type="search"
          placeholder="Ej. vestido, lino, negro…"
          value={filtros.texto}
          onChange={(e) => set("texto", e.target.value)}
          className="campo"
        />
      </div>

      <Grupo
        titulo="Categoría"
        valores={opciones.categorias}
        seleccion={filtros.categorias}
        onAlternar={(v) => set("categorias", alternar(filtros.categorias, v))}
      />
      <Grupo
        titulo="Talla de etiqueta"
        valores={opciones.tallas}
        seleccion={filtros.tallas}
        onAlternar={(v) => set("tallas", alternar(filtros.tallas, v))}
      />
      <Grupo
        titulo="Color"
        valores={opciones.colores}
        seleccion={filtros.colores}
        onAlternar={(v) => set("colores", alternar(filtros.colores, v))}
      />
      <Grupo
        titulo="Estado"
        valores={opciones.estados}
        seleccion={filtros.estados}
        onAlternar={(v) => set("estados", alternar(filtros.estados, v))}
      />

      <fieldset className="border-t border-linea pt-5">
        <legend className="etiqueta">Precio (MXN)</legend>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="Mín."
            aria-label="Precio mínimo"
            value={filtros.precioMin ?? ""}
            onChange={(e) => set("precioMin", aNumero(e.target.value))}
            className="campo"
          />
          <span className="text-piedra">–</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="Máx."
            aria-label="Precio máximo"
            value={filtros.precioMax ?? ""}
            onChange={(e) => set("precioMax", aNumero(e.target.value))}
            className="campo"
          />
        </div>
      </fieldset>

      <label className="flex items-center gap-2 border-t border-linea pt-5 text-sm">
        <input
          type="checkbox"
          checked={filtros.soloDisponibles}
          onChange={(e) => set("soloDisponibles", e.target.checked)}
          className="accent-tinta"
        />
        Solo disponibles
      </label>

      <button
        type="button"
        onClick={onLimpiar}
        className="text-xs uppercase tracking-[0.18em] text-piedra underline underline-offset-4 hover:text-tinta"
      >
        Limpiar filtros
      </button>
    </aside>
  );
}
