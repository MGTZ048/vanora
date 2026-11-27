"use client";

/**
 * Sección Apartado (Integrante B): carrito + entrega + resumen + WhatsApp.
 * Nada de esto se envía a un servidor; el único "envío" es abrir WhatsApp
 * con el mensaje prellenado para que la persona lo mande si quiere.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { horasApartado, puntosEntrega } from "@/config/entrega";
import type { Prenda } from "@/data/tipos";
import { useFechasEntrega } from "@/lib/apartado/fechas";
import { construirMensaje, enlaceWhatsApp } from "@/lib/apartado/whatsapp";
import { useCarrito } from "@/lib/carrito/carrito";
import { formatoPrecio } from "@/lib/formato";
import { ListaCarrito } from "./ListaCarrito";
import { SelectorEntrega, type Entrega } from "./SelectorEntrega";

export function Apartado({ prendas }: { prendas: Prenda[] }) {
  const ids = useCarrito();
  const fechas = useFechasEntrega();
  const [entrega, setEntrega] = useState<Entrega>({
    nombre: "",
    puntoId: "",
    fecha: "",
    horario: "",
  });

  // Solo prendas que existen y siguen disponibles.
  const enCarrito = useMemo(
    () => prendas.filter((p) => ids.includes(p.id) && p.disponible),
    [prendas, ids],
  );
  const total = enCarrito.reduce((s, p) => s + p.precio, 0);

  const punto = puntosEntrega.find((p) => p.id === entrega.puntoId);
  const fecha = fechas.find((f) => f.valor === entrega.fecha);

  // Lista de lo que falta para poder generar el mensaje.
  const faltantes = [
    !entrega.nombre.trim() && "tu nombre",
    !punto && "el punto de entrega",
    !fecha && "el día",
    !entrega.horario && "el horario",
  ].filter(Boolean) as string[];

  const mensaje =
    punto && fecha && faltantes.length === 0
      ? construirMensaje({
          nombre: entrega.nombre,
          prendas: enCarrito,
          punto,
          fechaTexto: fecha.texto,
          horario: entrega.horario,
        })
      : null;

  if (enCarrito.length === 0) {
    return (
      <div className="border border-dashed border-arena p-12 text-center">
        <p className="font-serif text-2xl">Tu apartado está vacío</p>
        <p className="mt-2 text-sm text-piedra">
          Explora el catálogo y presiona “Apartar” en las prendas que te gusten.
        </p>
        <Link href="/catalogo" className="boton mt-6">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 font-serif text-2xl">1. Tus prendas</h2>
          <ListaCarrito prendas={enCarrito} />
        </section>
        <section>
          <h2 className="mb-4 font-serif text-2xl">2. Entrega en punto medio</h2>
          <SelectorEntrega entrega={entrega} fechas={fechas} onCambio={setEntrega} />
        </section>
      </div>

      {/* Resumen fijo a la derecha en pantallas grandes */}
      <aside className="h-fit space-y-5 border border-linea bg-white/60 p-6 lg:sticky lg:top-24">
        <h2 className="font-serif text-2xl">3. Resumen</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-piedra">Prendas</dt>
            <dd>{enCarrito.length}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-piedra">Entrega</dt>
            <dd className="text-right">{punto ? `${punto.ciudad}` : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-piedra">Día</dt>
            <dd className="text-right capitalize">{fecha?.texto ?? "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-piedra">Horario</dt>
            <dd>{entrega.horario || "—"}</dd>
          </div>
          <div className="flex justify-between border-t border-linea pt-3 text-base">
            <dt>Total</dt>
            <dd>{formatoPrecio(total)}</dd>
          </div>
        </dl>
        <p className="text-xs text-piedra">
          Pago en efectivo o transferencia al momento de la entrega. El apartado se
          mantiene {horasApartado} horas.
        </p>

        {mensaje ? (
          <>
            <details className="text-xs">
              <summary className="cursor-pointer text-piedra">Ver mensaje</summary>
              <pre className="mt-2 whitespace-pre-wrap bg-hueso p-3 font-sans">{mensaje}</pre>
            </details>
            <a
              href={enlaceWhatsApp(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="boton w-full"
            >
              Apartar por WhatsApp
            </a>
          </>
        ) : (
          <>
            <button type="button" disabled className="boton w-full">
              Apartar por WhatsApp
            </button>
            <p className="text-xs text-piedra">Falta elegir: {faltantes.join(", ")}.</p>
          </>
        )}
      </aside>
    </div>
  );
}
