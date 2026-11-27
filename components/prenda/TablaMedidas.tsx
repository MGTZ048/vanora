/** Tabla de medidas reales de la prenda (Integrante A). */
import type { Medidas } from "@/data/tipos";
import { nombreMedida } from "@/lib/formato";

const orden: (keyof Medidas)[] = ["busto", "cintura", "cadera", "largo"];

export function TablaMedidas({ medidas }: { medidas: Medidas }) {
  const filas = orden.filter((k) => medidas[k] !== undefined);

  return (
    <div>
      <table className="w-full text-sm">
        <caption className="etiqueta mb-2 text-left">Medidas reales</caption>
        <tbody>
          {filas.map((k) => (
            <tr key={k} className="border-b border-linea">
              <th scope="row" className="py-2 text-left font-normal text-piedra">
                {nombreMedida[k]}
              </th>
              <td className="py-2 text-right">{medidas[k]} cm</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-piedra">
        Busto, cintura y cadera son contorno completo (medida en plano × 2).
      </p>
    </div>
  );
}
