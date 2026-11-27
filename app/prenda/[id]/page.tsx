/** Ruta /prenda/[id] — Integrante A. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaPrenda } from "@/components/prenda/FichaPrenda";
import { obtenerPrenda, prendas } from "@/data/prendas";

/** Pre-genera una página estática por cada prenda del inventario. */
export function generateStaticParams() {
  return prendas.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/prenda/[id]">): Promise<Metadata> {
  const { id } = await params;
  const prenda = obtenerPrenda(id);
  return { title: prenda?.nombre ?? "Prenda no encontrada" };
}

export default async function PaginaPrenda({ params }: PageProps<"/prenda/[id]">) {
  const { id } = await params;
  const prenda = obtenerPrenda(id);
  if (!prenda) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/catalogo"
        className="mb-8 inline-block text-xs uppercase tracking-[0.18em] text-piedra hover:text-tinta"
      >
        ← Volver al catálogo
      </Link>
      <FichaPrenda prenda={prenda} />
    </div>
  );
}
