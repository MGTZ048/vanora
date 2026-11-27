/**
 * Construye el mensaje y el enlace de WhatsApp del apartado (Integrante B).
 * Se usa el formato oficial https://wa.me/<número>?text=<mensaje>.
 * No se envía nada automáticamente: la persona revisa el mensaje y lo manda ella.
 */
import { horasApartado, whatsappTienda, type PuntoEntrega } from "@/config/entrega";
import type { Prenda } from "@/data/tipos";
import { formatoPrecio } from "@/lib/formato";

export interface DatosApartado {
  nombre: string;
  prendas: Prenda[];
  punto: PuntoEntrega;
  fechaTexto: string;
  horario: string;
}

export function construirMensaje(d: DatosApartado): string {
  const total = d.prendas.reduce((s, p) => s + p.precio, 0);
  const lineas = [
    `¡Hola Vanora! Soy ${d.nombre.trim() || "(sin nombre)"} y quiero apartar:`,
    "",
    ...d.prendas.map(
      (p) => `• ${p.nombre} (${p.id.toUpperCase()}) — talla ${p.tallaEtiqueta} — ${formatoPrecio(p.precio)}`,
    ),
    "",
    `Total: ${formatoPrecio(total)}`,
    `Entrega: ${d.punto.ciudad}, ${d.punto.lugar} (${d.punto.referencia})`,
    `Día: ${d.fechaTexto}`,
    `Horario: ${d.horario}`,
    "",
    `Entiendo que el apartado dura ${horasApartado} horas. ¿Me confirman?`,
  ];
  return lineas.join("\n");
}

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${whatsappTienda}?text=${encodeURIComponent(mensaje)}`;
}
