"use client";

/**
 * Sección "¿Me queda?" (Integrante B).
 * La persona elige una prenda y escribe sus medidas; el resultado se calcula
 * al momento en el navegador. Las medidas NO se guardan ni se envían.
 */
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Medidas, Prenda } from "@/data/tipos";
import { compararMedidas, type MedidasCuerpo } from "@/lib/me-queda/comparar";
import { formatoPrecio } from "@/lib/formato";
import { ResultadoMeQueda } from "./ResultadoMeQueda";

const campos: { clave: keyof Medidas; etiqueta: string; ayuda: string }[] = [
  { clave: "busto", etiqueta: "Busto / pecho", ayuda: "Contorno en la parte más amplia." },
  { clave: "cintura", etiqueta: "Cintura", ayuda: "Donde normalmente usas el pantalón." },
  { clave: "cadera", etiqueta: "Cadera", ayuda: "Contorno en la parte más amplia." },
  {
    clave: "largo",
    etiqueta: "Largo que prefieres (opcional)",
    ayuda: "Mide una prenda tuya que te guste: de hombro o cintura a la bastilla.",
  },
];

export function MeQueda({ prendas }: { prendas: Prenda[] }) {
  // Si se llega desde una ficha (/me-queda?prenda=vn-007) se preselecciona.
  const params = useSearchParams();
  const inicial = prendas.find((p) => p.id === params.get("prenda"))?.id ?? prendas[0].id;

  const [prendaId, setPrendaId] = useState(inicial);
  const [valores, setValores] = useState<Record<keyof Medidas, string>>({
    busto: "",
    cintura: "",
    cadera: "",
    largo: "",
  });

  const prenda = prendas.find((p) => p.id === prendaId)!;

  // Convierte los textos del formulario a números (vacío → sin dato).
  const cuerpo: MedidasCuerpo = useMemo(() => {
    const r: MedidasCuerpo = {};
    for (const k of Object.keys(valores) as (keyof Medidas)[]) {
      const n = parseFloat(valores[k].replace(",", "."));
      if (!Number.isNaN(n) && n > 0) r[k] = n;
    }
    return r;
  }, [valores]);

  const resultado = useMemo(() => compararMedidas(cuerpo, prenda), [cuerpo, prenda]);

  // Solo se muestran los campos que aplican a la prenda elegida.
  const camposVisibles = campos.filter((c) => prenda.medidas[c.clave] !== undefined);

  return (
    <div className="grid gap-12 md:grid-cols-2">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="prenda" className="etiqueta">
            Prenda
          </label>
          <select
            id="prenda"
            value={prendaId}
            onChange={(e) => setPrendaId(e.target.value)}
            className="campo"
          >
            {prendas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre} — talla {p.tallaEtiqueta} · {formatoPrecio(p.precio)}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm text-piedra">
          Escribe tus medidas en centímetros. Usa una cinta métrica sobre ropa ligera,
          sin apretar.
        </p>

        {camposVisibles.map((c) => (
          <div key={c.clave}>
            <label htmlFor={c.clave} className="etiqueta">
              {c.etiqueta}
            </label>
            <div className="flex items-center gap-2">
              <input
                id={c.clave}
                type="number"
                inputMode="decimal"
                min={0}
                step="0.5"
                placeholder={`Prenda: ${prenda.medidas[c.clave]} cm`}
                value={valores[c.clave]}
                onChange={(e) => setValores({ ...valores, [c.clave]: e.target.value })}
                className="campo"
              />
              <span className="text-sm text-piedra">cm</span>
            </div>
            <p className="mt-1 text-xs text-piedra">{c.ayuda}</p>
          </div>
        ))}

        <p className="text-xs text-piedra">
          Tus medidas no se guardan: se usan solo en esta pantalla.
        </p>
      </form>

      <ResultadoMeQueda resultado={resultado} prenda={prenda} />
    </div>
  );
}
