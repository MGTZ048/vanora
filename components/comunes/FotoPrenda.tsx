/**
 * Foto de una prenda. Si no hay `src`, dibuja un placeholder elegante
 * teñido con el color de la prenda (así el catálogo se ve coherente sin fotos).
 */
import type { Foto } from "@/data/tipos";

/** Tono de fondo aproximado para cada color del inventario. */
const tonos: Record<string, string> = {
  Negro: "#3a3734",
  Blanco: "#f2efe9",
  Beige: "#e3d6c2",
  Café: "#9b7b5e",
  Azul: "#8fa3b8",
  Verde: "#9aa88f",
  Rojo: "#b0675c",
  Gris: "#b4b0aa",
  Rosa: "#e2c1bb",
};

/** Colores oscuros necesitan texto claro encima. */
const oscuros = new Set(["Negro", "Café", "Rojo"]);

interface Props {
  foto: Foto;
  color: string;
  className?: string;
}

export function FotoPrenda({ foto, color, className = "" }: Props) {
  if (foto.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- fotos locales simples en el IUP
      <img
        src={foto.src}
        alt={foto.alt}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const fondo = tonos[color] ?? "#e4ddd2";
  const texto = oscuros.has(color) ? "text-crema/80" : "text-tinta/60";

  return (
    <div
      role="img"
      aria-label={`${foto.alt} (foto de muestra)`}
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ backgroundColor: fondo }}
    >
      <div className={`flex flex-col items-center gap-2 ${texto}`}>
        {/* Silueta de gancho: ícono neutro para "foto pendiente" */}
        <svg
          viewBox="0 0 64 40"
          className="h-10 w-16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <path d="M32 10a4 4 0 1 0-4-4" strokeLinecap="round" />
          <path d="M32 10v4L4 34h56L32 14" strokeLinejoin="round" />
        </svg>
        <span className="text-[10px] uppercase tracking-[0.25em]">Vanora</span>
      </div>
    </div>
  );
}
