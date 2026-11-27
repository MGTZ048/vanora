"use client";

/** Encabezado global con navegación a todas las secciones y contador del apartado. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCarrito } from "@/lib/carrito/carrito";

const enlaces = [
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/me-queda", texto: "¿Me queda?" },
];

export function Encabezado() {
  const ruta = usePathname();
  const carrito = useCarrito();

  return (
    <header className="sticky top-0 z-20 border-b border-linea bg-crema/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-wide">
          Vanora
        </Link>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.18em]">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className={
                ruta.startsWith(e.href)
                  ? "text-tinta underline underline-offset-8"
                  : "text-piedra hover:text-tinta"
              }
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href="/apartado"
            className={
              ruta.startsWith("/apartado")
                ? "text-tinta underline underline-offset-8"
                : "text-piedra hover:text-tinta"
            }
          >
            Apartado{" "}
            <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-tinta px-1 text-[10px] text-crema">
              {carrito.length}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
