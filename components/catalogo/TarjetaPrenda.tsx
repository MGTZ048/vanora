/** Tarjeta de una prenda dentro del grid del catálogo (Integrante A). */
import Link from "next/link";
import type { Prenda } from "@/data/tipos";
import { FotoPrenda } from "@/components/comunes/FotoPrenda";
import { capitalizar, formatoPrecio } from "@/lib/formato";

export function TarjetaPrenda({ prenda }: { prenda: Prenda }) {
  return (
    <Link href={`/prenda/${prenda.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-hueso">
        <FotoPrenda
          foto={prenda.fotos[0]}
          color={prenda.color}
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        {!prenda.disponible && (
          <span className="absolute left-3 top-3 bg-crema px-2 py-1 text-[10px] uppercase tracking-[0.2em]">
            Apartada
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg leading-snug">{prenda.nombre}</h3>
          <p className="mt-1 text-xs text-piedra">
            Talla {prenda.tallaEtiqueta} · {prenda.color} ·{" "}
            {capitalizar(prenda.estado)}
          </p>
        </div>
        <p className="whitespace-nowrap text-sm">{formatoPrecio(prenda.precio)}</p>
      </div>
    </Link>
  );
}
