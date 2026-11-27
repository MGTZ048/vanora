"use client";

/**
 * Botón "Apartar" de la ficha (Integrante A).
 * Es el punto de conexión con la sección de apartado (Integrante B):
 * solo agrega el id al carrito compartido en lib/carrito.
 */
import Link from "next/link";
import { agregarAlCarrito, useCarrito } from "@/lib/carrito/carrito";

export function BotonApartar({ id, disponible }: { id: string; disponible: boolean }) {
  const carrito = useCarrito();
  const enCarrito = carrito.includes(id);

  if (!disponible) {
    return (
      <button type="button" disabled className="boton w-full">
        Ya está apartada
      </button>
    );
  }

  if (enCarrito) {
    return (
      <div className="space-y-3">
        <Link href="/apartado" className="boton w-full">
          Ver mi apartado
        </Link>
        <p className="text-center text-xs text-piedra">
          Esta prenda ya está en tu apartado.
        </p>
      </div>
    );
  }

  return (
    <button type="button" onClick={() => agregarAlCarrito(id)} className="boton w-full">
      Apartar
    </button>
  );
}
