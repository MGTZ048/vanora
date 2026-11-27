"use client";

/** Galería de fotos con miniaturas (Integrante A). */
import { useState } from "react";
import type { Foto } from "@/data/tipos";
import { FotoPrenda } from "@/components/comunes/FotoPrenda";

export function Galeria({ fotos, color }: { fotos: Foto[]; color: string }) {
  const [activa, setActiva] = useState(0);

  return (
    <div>
      <div className="aspect-[3/4] overflow-hidden bg-hueso">
        <FotoPrenda foto={fotos[activa]} color={color} />
      </div>
      <p className="mt-2 text-xs text-piedra">{fotos[activa].alt}</p>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {fotos.map((f, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiva(i)}
            aria-label={`Ver ${f.alt}`}
            aria-current={i === activa}
            className={`aspect-square overflow-hidden border transition ${
              i === activa ? "border-tinta" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <FotoPrenda foto={f} color={color} />
          </button>
        ))}
      </div>
    </div>
  );
}
