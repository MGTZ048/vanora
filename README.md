# Vanora — finds second hand en La Laguna

**Initial Untested Product (IUP) · v1** — proyecto escolar.

🔗 **En vivo:** https://vanora-six.vercel.app

Vanora es una tienda en línea de ropa second hand (_finds_) con entrega en punto
medio en **Torreón, Gómez Palacio y Lerdo**.

---

## La necesidad

Comprar ropa de segunda mano por redes sociales en La Laguna suele ser frustrante:

- **La talla de etiqueta no dice nada.** Una "M" de una marca puede ser una "S" de
  otra, y las prendas usadas además pueden haber encogido o cedido.
- **Los defectos aparecen al recoger.** Manchas, botones faltantes o desgaste que no
  se veían en la foto.
- **Coordinar la entrega es lento.** Muchos mensajes para acordar lugar, día y hora,
  y vendedoras que solo entregan en una ciudad.

## El usuario

Mujeres jóvenes (18–30 años) de la zona metropolitana de La Laguna que buscan ropa
con estilo a buen precio, les importa la moda sostenible y compran desde el celular,
pero han tenido malas experiencias comprando a ciegas por Instagram o Marketplace.

## Propuesta de valor

> **Finds con historia, medidas sin misterio.**

1. **Medidas reales en cm** de cada prenda, no solo la talla de etiqueta.
2. **"¿Me queda?"**: escribes tus medidas y la app te dice si te queda, te queda
   justa o no te queda, y **por qué**.
3. **Defectos siempre visibles** en la ficha, con un estado claro (excelente / muy
   bueno / bueno).
4. **Entrega en punto medio** en las tres ciudades, eligiendo día y horario, y el
   apartado se cierra con un mensaje de WhatsApp ya escrito.

---

## Quién hizo qué

| Sección | Ruta | Integrante | Archivos |
| --- | --- | --- | --- |
| Catálogo (grid, filtros, búsqueda) | `/catalogo` | **Integrante A** | `app/catalogo/`, `components/catalogo/` |
| Ficha de prenda (galería, medidas, defectos, Apartar) | `/prenda/[id]` | **Integrante A** | `app/prenda/[id]/`, `components/prenda/` |
| ¿Me queda? (comparador de medidas) | `/me-queda` | **Integrante B** | `app/me-queda/`, `components/me-queda/`, `lib/me-queda/`, `config/tolerancias.ts` |
| Apartado (carrito, entrega, WhatsApp) | `/apartado` | **Integrante B** | `app/apartado/`, `components/apartado/`, `lib/apartado/`, `config/entrega.ts` |
| Home y piezas compartidas | `/` | Ambas | `app/page.tsx`, `components/comunes/`, `data/`, `lib/carrito/`, `lib/formato.ts` |

Cada sección vive en su propia ruta y carpeta de componentes para poder aislarla
(p. ej. probarla o presentarla por separado). Los únicos puntos de contacto entre
secciones son:

- `data/` — tipos (`tipos.ts`) e inventario (`prendas.ts`).
- `lib/carrito/carrito.ts` — el botón **Apartar** (A) agrega ids; la sección
  **Apartado** (B) los lee.
- El enlace de la ficha a `/me-queda?prenda=<id>` para preseleccionar la prenda.

## Estructura

```
app/
  page.tsx              Home
  catalogo/             /catalogo                (A)
  prenda/[id]/          /prenda/[id]             (A)
  me-queda/             /me-queda                (B)
  apartado/             /apartado                (B)
components/
  comunes/              Encabezado, pie, foto placeholder, títulos
  catalogo/  prenda/    (A)
  me-queda/  apartado/  (B)
config/
  tolerancias.ts        Holguras para "¿Me queda?" (editables)
  entrega.ts            Puntos, días, horarios y número de WhatsApp
data/
  tipos.ts              Tipos de Prenda, Medidas, etc.
  prendas.ts            24 prendas de ejemplo
lib/
  carrito/              Carrito compartido (localStorage)
  me-queda/comparar.ts  Motor de comparación (función pura)
  apartado/             Fechas de entrega y mensaje de WhatsApp
```

## Cómo funciona "¿Me queda?"

Las medidas de busto, cintura y cadera de cada prenda son **contorno completo**
(medida en plano × 2). Para cada una se calcula la holgura:

```
holgura = medida de la prenda − medida del cuerpo
```

y se compara contra los rangos de `config/tolerancias.ts`:

| Holgura | Resultado |
| --- | --- |
| menor que `minima` | **No te queda** (le faltan cm) |
| entre `minima` y `comoda` | **Te queda justa** |
| entre `comoda` y `maxima` | **Te queda** |
| mayor que `maxima` | **No te queda** (te quedaría grande) |

El largo es opcional: se compara con el largo que la persona prefiere (±cm
definidos en `largo.ok` y `largo.justa`). El veredicto final es el **peor** de
todas las medidas comparadas, y cada medida muestra su explicación.
Hay ajustes por categoría (p. ej. las chamarras piden más holgura y los jeans
menos tolerancia en cintura).

## Privacidad

Esta versión **no captura datos de uso**: no hay analítica, cookies de rastreo
ni base de datos. Las medidas que escribe la persona solo se usan en pantalla.
El carrito guarda únicamente ids de prendas en el `localStorage` del propio
navegador. El mensaje de WhatsApp lo envía la persona, no la app.

## Datos de ejemplo y placeholders

- El inventario está en `data/prendas.ts`. Para agregar una prenda, copia un
  objeto y cambia sus valores.
- Las fotos son placeholders. Para usar fotos reales, colócalas en `public/fotos/`
  y pon la ruta en `src`, p. ej. `{ src: "/fotos/vn-001-frente.jpg", alt: "…" }`.
- **Antes de presentar**, cambia `whatsappTienda` en `config/entrega.ts` por el
  número real (formato `521` + 10 dígitos, sin espacios).

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
npm run lint
```

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Fuentes: Cormorant
Garamond (títulos) e Inter (texto).

## Desplegar en Vercel

1. Sube este repositorio a GitHub (o GitLab/Bitbucket).
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio. Vercel
   detecta Next.js automáticamente; no hace falta configurar variables de entorno.
3. Presiona **Deploy**.

O desde la terminal: `npx vercel` (vista previa) y `npx vercel --prod` (producción).
