/**
 * Configuración de entrega en punto medio (Integrante B).
 * Cambia aquí los puntos, horarios y el número de WhatsApp de la tienda.
 */

export interface PuntoEntrega {
  id: string;
  ciudad: "Torreón" | "Gómez Palacio" | "Lerdo";
  lugar: string;
  referencia: string;
}

export const puntosEntrega: PuntoEntrega[] = [
  {
    id: "torreon",
    ciudad: "Torreón",
    lugar: "Bosque Venustiano Carranza",
    referencia: "Entrada principal sobre Av. Juárez",
  },
  {
    id: "gomez",
    ciudad: "Gómez Palacio",
    lugar: "Plaza principal del centro",
    referencia: "Frente al kiosco",
  },
  {
    id: "lerdo",
    ciudad: "Lerdo",
    lugar: "Plaza de Armas de Lerdo",
    referencia: "Junto al kiosco",
  },
];

/** Días de la semana con entrega (0 = domingo … 6 = sábado). */
export const diasConEntrega = [1, 2, 3, 4, 5, 6];

/** Cuántos días hacia adelante se pueden elegir. */
export const diasDisponiblesAdelante = 7;

export const horarios = ["11:00 – 13:00", "16:00 – 18:00", "18:00 – 20:00"];

/**
 * Número de WhatsApp de Vanora en formato internacional, sin "+" ni espacios.
 * ⚠️ Placeholder del IUP: reemplazar por el número real antes de presentar.
 */
export const whatsappTienda = "5218710000000";

/** Horas que se mantiene un apartado antes de liberarse. */
export const horasApartado = 48;
