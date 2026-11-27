"use client";

/** Lista de prendas en el apartado, con opción de quitar (Integrante B). */
import Link from "next/link";
import type { Prenda } from "@/data/tipos";
import { FotoPrenda } from "@/components/comunes/FotoPrenda";
import { quitarDelCarrito } from "@/lib/carrito/carrito";
import { formatoPrecio } from "@/lib/formato";

export function ListaCarrito({ prendas }: { prendas: Prenda[] }) {
  return (
    <ul className="divide-y divide-linea border-y border-linea">
      {prendas.map((p) => (
        <li key={p.id} className="flex gap-4 py-4">
          <Link href={`/prenda/${p.id}`} className="block h-24 w-18 shrink-0 overflow-hidden">
            <FotoPrenda foto={p.fotos[0]} color={p.color} />
          </Link>
          <div className="flex flex-1 items-start justify-between gap-4">
            <div>
              <Link href={`/prenda/${p.id}`} className="font-serif text-lg hover:underline">
                {p.nombre}
              </Link>
              <p className="text-xs text-piedra">
                Talla {p.tallaEtiqueta} · {p.color} · {p.id.toUpperCase()}
              </p>
              <button
                type="button"
                onClick={() => quitarDelCarrito(p.id)}
                className="mt-2 text-xs text-piedra underline underline-offset-4 hover:text-tinta"
              >
                Quitar
              </button>
            </div>
            <p className="text-sm">{formatoPrecio(p.precio)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
