/** Home (/) — propuesta de valor y navegación a todas las secciones. */
import Link from "next/link";
import { TarjetaPrenda } from "@/components/catalogo/TarjetaPrenda";
import { prendas } from "@/data/prendas";

const pilares = [
  {
    titulo: "Medidas reales",
    texto: "Cada prenda trae sus centímetros reales, no solo la talla de etiqueta.",
  },
  {
    titulo: "Defectos a la vista",
    texto: "Si tiene un detalle, te lo decimos antes. Sin sorpresas al recoger.",
  },
  {
    titulo: "Punto medio",
    texto: "Entregamos en Torreón, Gómez Palacio y Lerdo, en el día y horario que elijas.",
  },
];

const secciones = [
  { href: "/catalogo", titulo: "Catálogo", texto: "Explora y filtra todos los finds." },
  { href: "/me-queda", titulo: "¿Me queda?", texto: "Compara tus medidas con una prenda." },
  { href: "/apartado", titulo: "Apartado", texto: "Elige entrega y aparta por WhatsApp." },
];

export default function Inicio() {
  const destacadas = prendas.filter((p) => p.disponible).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:pt-32">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-piedra">
          Second hand · La Laguna
        </p>
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] sm:text-7xl">
          Finds con historia, medidas sin misterio.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-piedra">
          Ropa second hand seleccionada a mano. Sabes exactamente cómo te va a quedar
          antes de apartarla, y la recoges en un punto medio cerca de ti.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/catalogo" className="boton">
            Ver catálogo
          </Link>
          <Link href="/me-queda" className="boton-secundario">
            ¿Me queda?
          </Link>
        </div>
      </section>

      {/* Propuesta de valor */}
      <section className="border-y border-linea bg-hueso/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-3">
          {pilares.map((p) => (
            <div key={p.titulo}>
              <h2 className="font-serif text-2xl">{p.titulo}</h2>
              <p className="mt-2 text-sm text-piedra">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destacadas */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-serif text-3xl">Recién llegadas</h2>
          <Link
            href="/catalogo"
            className="text-xs uppercase tracking-[0.18em] text-piedra hover:text-tinta"
          >
            Ver todo →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
          {destacadas.map((p) => (
            <TarjetaPrenda key={p.id} prenda={p} />
          ))}
        </div>
      </section>

      {/* Navegación a secciones */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-px bg-linea sm:grid-cols-3">
          {secciones.map((s) => (
            <Link key={s.href} href={s.href} className="group bg-crema p-8 transition hover:bg-hueso">
              <h3 className="font-serif text-2xl">
                {s.titulo} <span className="inline-block transition group-hover:translate-x-1">→</span>
              </h3>
              <p className="mt-2 text-sm text-piedra">{s.texto}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
