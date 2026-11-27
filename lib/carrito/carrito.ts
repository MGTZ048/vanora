"use client";

/**
 * Carrito de apartado.
 *
 * Guarda únicamente los ids de las prendas en el localStorage del navegador
 * de la persona, para que no se pierdan al recargar. No se envía a ningún
 * servidor ni se registra uso: es solo estado local.
 *
 * Se usa `useSyncExternalStore` para que el servidor renderice el carrito
 * vacío y el navegador lo hidrate con lo guardado, sin errores de hidratación.
 */
import { useSyncExternalStore } from "react";

const CLAVE = "vanora-carrito";
const VACIO: string[] = [];

const suscriptores = new Set<() => void>();
let cache: string[] | null = null;

function leer(): string[] {
  if (cache) return cache;
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    const datos = crudo ? JSON.parse(crudo) : [];
    cache = Array.isArray(datos) ? datos.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function escribir(ids: string[]) {
  cache = ids;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
    // Si el navegador bloquea localStorage, el carrito vive solo en memoria.
  }
  suscriptores.forEach((fn) => fn());
}

function suscribir(fn: () => void) {
  suscriptores.add(fn);
  // Sincroniza entre pestañas abiertas.
  const alCambiarOtraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = null;
      fn();
    }
  };
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    suscriptores.delete(fn);
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}

/** Hook: ids de prendas en el carrito. */
export function useCarrito(): string[] {
  return useSyncExternalStore(suscribir, leer, () => VACIO);
}

/** Agrega una prenda (cada prenda second hand es pieza única: no se duplica). */
export function agregarAlCarrito(id: string) {
  const actual = leer();
  if (!actual.includes(id)) escribir([...actual, id]);
}

export function quitarDelCarrito(id: string) {
  escribir(leer().filter((x) => x !== id));
}

export function vaciarCarrito() {
  escribir([]);
}
