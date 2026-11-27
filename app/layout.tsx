import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Encabezado } from "@/components/comunes/Encabezado";
import { PieDePagina } from "@/components/comunes/PieDePagina";
import "./globals.css";

// Serif elegante para títulos, sans neutra para texto corrido.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vanora — Finds second hand en La Laguna",
    template: "%s · Vanora",
  },
  description:
    "Ropa second hand seleccionada, con medidas reales y entrega en punto medio en Torreón, Gómez Palacio y Lerdo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Encabezado />
        <main className="flex-1">{children}</main>
        <PieDePagina />
      </body>
    </html>
  );
}
