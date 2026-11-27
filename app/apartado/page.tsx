/** Ruta /apartado — Integrante B. */
import type { Metadata } from "next";
import { Apartado } from "@/components/apartado/Apartado";
import { TituloSeccion } from "@/components/comunes/TituloSeccion";
import { prendas } from "@/data/prendas";

export const metadata: Metadata = { title: "Apartado" };

export default function PaginaApartado() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <TituloSeccion
        antetitulo="Apartado"
        titulo="Nos vemos a medio camino"
        bajada="Elige dónde y cuándo te queda mejor recoger. Te mandamos a WhatsApp con el mensaje listo."
      />
      <Apartado prendas={prendas} />
    </div>
  );
}
