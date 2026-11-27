/** Muestra el veredicto y la explicación por medida (Integrante B). */
import Link from "next/link";
import type { Prenda } from "@/data/tipos";
import type { ResultadoComparacion, Veredicto } from "@/lib/me-queda/comparar";
import { nombreMedida } from "@/lib/formato";

const textos: Record<Veredicto, { titulo: string; color: string }> = {
  queda: { titulo: "Te queda", color: "border-ok text-ok" },
  justa: { titulo: "Te queda justa", color: "border-aviso text-aviso" },
  "no-queda": { titulo: "No te queda", color: "border-error text-error" },
};

const marca: Record<Veredicto, string> = { queda: "✓", justa: "≈", "no-queda": "✕" };

export function ResultadoMeQueda({
  resultado,
  prenda,
}: {
  resultado: ResultadoComparacion;
  prenda: Prenda;
}) {
  if (resultado.detalles.length === 0) {
    return (
      <div className="border border-dashed border-arena p-8 text-center text-sm text-piedra">
        Escribe al menos una de tus medidas para comparar.
      </div>
    );
  }

  const t = textos[resultado.veredicto];

  return (
    <div className="space-y-6">
      <div className={`border-l-4 bg-white/60 px-6 py-5 ${t.color}`}>
        <p className="font-serif text-3xl">{t.titulo}</p>
        <p className="mt-1 text-sm text-tinta">{prenda.nombre}</p>
      </div>

      <ul className="space-y-4">
        {resultado.detalles.map((d) => (
          <li key={d.medida} className="flex gap-4 border-b border-linea pb-4">
            <span className={`mt-0.5 w-5 text-center ${textos[d.veredicto].color}`} aria-hidden>
              {marca[d.veredicto]}
            </span>
            <div className="text-sm">
              <p className="font-medium">
                {nombreMedida[d.medida]}{" "}
                <span className="font-normal text-piedra">
                  · tú {d.cuerpo} cm · prenda {d.prenda} cm
                </span>
              </p>
              <p className="mt-1 text-piedra">{d.explicacion}</p>
            </div>
          </li>
        ))}
      </ul>

      {resultado.sinComparar.length > 0 && (
        <p className="text-xs text-piedra">
          No comparamos{" "}
          {resultado.sinComparar.map((m) => nombreMedida[m].toLowerCase()).join(", ")}{" "}
          porque no escribiste ese dato.
        </p>
      )}

      <Link href={`/prenda/${prenda.id}`} className="boton-secundario w-full">
        Ver ficha de la prenda
      </Link>
    </div>
  );
}
