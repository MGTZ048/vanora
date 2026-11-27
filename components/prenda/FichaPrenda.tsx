/** Ficha completa de una prenda (Integrante A). */
import Link from "next/link";
import type { Prenda } from "@/data/tipos";
import { capitalizar, formatoPrecio } from "@/lib/formato";
import { BotonApartar } from "./BotonApartar";
import { Galeria } from "./Galeria";
import { TablaMedidas } from "./TablaMedidas";

/** Qué significa cada estado, para ser transparentes con quien compra. */
const descripcionEstado: Record<Prenda["estado"], string> = {
  excelente: "Como nueva: sin señales visibles de uso.",
  "muy bueno": "Uso ligero, sin detalles que afecten cómo se ve puesta.",
  bueno: "Uso visible o algún detalle menor, descrito abajo.",
};

export function FichaPrenda({ prenda }: { prenda: Prenda }) {
  return (
    <article className="grid gap-12 md:grid-cols-2">
      <Galeria fotos={prenda.fotos} color={prenda.color} />

      <div className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-piedra">
            {prenda.categoria} · {prenda.id.toUpperCase()}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight">{prenda.nombre}</h1>
          <p className="mt-4 text-2xl">{formatoPrecio(prenda.precio)}</p>
        </div>

        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="etiqueta">Talla de etiqueta</dt>
            <dd>{prenda.tallaEtiqueta}</dd>
          </div>
          <div>
            <dt className="etiqueta">Color</dt>
            <dd>{prenda.color}</dd>
          </div>
          <div className="col-span-2">
            <dt className="etiqueta">Estado</dt>
            <dd>
              {capitalizar(prenda.estado)}{" "}
              <span className="text-piedra">— {descripcionEstado[prenda.estado]}</span>
            </dd>
          </div>
        </dl>

        {/* Defectos siempre visibles: la honestidad es parte de la propuesta de valor */}
        <div
          className={`border-l-2 px-4 py-3 text-sm ${
            prenda.defectos ? "border-aviso bg-aviso/5" : "border-ok bg-ok/5"
          }`}
        >
          <p className="etiqueta">Defectos</p>
          <p>{prenda.defectos || "Sin defectos visibles."}</p>
        </div>

        <TablaMedidas medidas={prenda.medidas} />

        <div className="space-y-3">
          <BotonApartar id={prenda.id} disponible={prenda.disponible} />
          <Link href={`/me-queda?prenda=${prenda.id}`} className="boton-secundario w-full">
            ¿Me queda? Compara con tus medidas
          </Link>
        </div>
      </div>
    </article>
  );
}
