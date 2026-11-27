/** Ruta /me-queda — Integrante B. */
import type { Metadata } from "next";
import { Suspense } from "react";
import { TituloSeccion } from "@/components/comunes/TituloSeccion";
import { MeQueda } from "@/components/me-queda/MeQueda";
import { prendas } from "@/data/prendas";

export const metadata: Metadata = { title: "¿Me queda?" };

export default function PaginaMeQueda() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <TituloSeccion
        antetitulo="¿Me queda?"
        titulo="Olvida la talla, compara medidas"
        bajada="Una M de una marca no es la M de otra. Escribe tus medidas y te decimos si la prenda te queda, te queda justa o no te queda, y por qué."
      />
      {/* useSearchParams necesita un Suspense alrededor */}
      <Suspense fallback={<p className="text-sm text-piedra">Cargando…</p>}>
        <MeQueda prendas={prendas} />
      </Suspense>
    </div>
  );
}
