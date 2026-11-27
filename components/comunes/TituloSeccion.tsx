/** Encabezado estándar para cada sección (antetítulo + título serif + bajada). */
interface Props {
  antetitulo: string;
  titulo: string;
  bajada?: string;
}

export function TituloSeccion({ antetitulo, titulo, bajada }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs uppercase tracking-[0.25em] text-piedra">
        {antetitulo}
      </p>
      <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{titulo}</h1>
      {bajada && <p className="mt-4 text-piedra">{bajada}</p>}
    </div>
  );
}
