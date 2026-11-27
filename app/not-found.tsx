/** Página 404 (p. ej. /prenda/id-que-no-existe). */
import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-piedra">404</p>
      <h1 className="mt-3 font-serif text-4xl">Esta prenda ya encontró dueña</h1>
      <p className="mt-4 text-piedra">O la página no existe. Hay más finds esperándote.</p>
      <Link href="/catalogo" className="boton mt-8">
        Ir al catálogo
      </Link>
    </div>
  );
}
