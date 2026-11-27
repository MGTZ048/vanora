"use client";

/** Selección de punto medio, día y horario (Integrante B). */
import { horarios, puntosEntrega } from "@/config/entrega";
import type { FechaEntrega } from "@/lib/apartado/fechas";

export interface Entrega {
  nombre: string;
  puntoId: string;
  fecha: string;
  horario: string;
}

interface Props {
  entrega: Entrega;
  fechas: FechaEntrega[];
  onCambio: (e: Entrega) => void;
}

/** Botón-opción reutilizable para elegir entre varias alternativas. */
function Opcion({
  activa,
  onClick,
  children,
}: {
  activa: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={activa}
      onClick={onClick}
      className={`border px-4 py-3 text-left text-sm transition ${
        activa ? "border-tinta bg-tinta text-crema" : "border-linea hover:border-tinta"
      }`}
    >
      {children}
    </button>
  );
}

export function SelectorEntrega({ entrega, fechas, onCambio }: Props) {
  const set = <K extends keyof Entrega>(k: K, v: Entrega[K]) => onCambio({ ...entrega, [k]: v });

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="nombre" className="etiqueta">
          Tu nombre (para el mensaje)
        </label>
        <input
          id="nombre"
          type="text"
          autoComplete="given-name"
          value={entrega.nombre}
          onChange={(e) => set("nombre", e.target.value)}
          className="campo"
          placeholder="Ej. Sofía"
        />
      </div>

      <div>
        <p className="etiqueta" id="titulo-punto">
          Punto de entrega
        </p>
        <div role="radiogroup" aria-labelledby="titulo-punto" className="grid gap-3 sm:grid-cols-3">
          {puntosEntrega.map((p) => (
            <Opcion key={p.id} activa={entrega.puntoId === p.id} onClick={() => set("puntoId", p.id)}>
              <span className="block font-serif text-lg">{p.ciudad}</span>
              <span className="block text-xs opacity-80">{p.lugar}</span>
              <span className="block text-xs opacity-60">{p.referencia}</span>
            </Opcion>
          ))}
        </div>
      </div>

      <div>
        <p className="etiqueta" id="titulo-dia">
          Día
        </p>
        {fechas.length === 0 ? (
          <p className="text-sm text-piedra">Calculando fechas…</p>
        ) : (
          <div role="radiogroup" aria-labelledby="titulo-dia" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {fechas.map((f) => (
              <Opcion key={f.valor} activa={entrega.fecha === f.valor} onClick={() => set("fecha", f.valor)}>
                <span className="capitalize">{f.texto}</span>
              </Opcion>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="etiqueta" id="titulo-horario">
          Horario
        </p>
        <div role="radiogroup" aria-labelledby="titulo-horario" className="grid grid-cols-3 gap-3">
          {horarios.map((h) => (
            <Opcion key={h} activa={entrega.horario === h} onClick={() => set("horario", h)}>
              {h}
            </Opcion>
          ))}
        </div>
      </div>
    </div>
  );
}
