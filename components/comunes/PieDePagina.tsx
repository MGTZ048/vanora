/** Pie de página global. */
export function PieDePagina() {
  return (
    <footer className="mt-24 border-t border-linea">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-xs text-piedra sm:flex-row sm:justify-between">
        <p>
          <span className="font-serif text-base text-tinta">Vanora</span> — finds
          second hand · Torreón · Gómez Palacio · Lerdo
        </p>
        <p>Proyecto escolar · IUP v1 · Datos de ejemplo</p>
      </div>
    </footer>
  );
}
