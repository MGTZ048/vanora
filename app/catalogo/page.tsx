/** Ruta /catalogo — Integrante A. */
import type { Metadata } from "next";
import { Catalogo } from "@/components/catalogo/Catalogo";
import { TituloSeccion } from "@/components/comunes/TituloSeccion";
import { prendas } from "@/data/prendas";

export const metadata: Metadata = { title: "Catálogo" };

export default function PaginaCatalogo() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <TituloSeccion
        antetitulo="Catálogo"
        titulo="Finds de la semana"
        bajada="Cada pieza es única. Filtra por lo que buscas y revisa las medidas reales en la ficha."
      />
      <Catalogo prendas={prendas} />
    </div>
  );
}
