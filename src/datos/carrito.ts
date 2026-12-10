/*
  Lógica compartida del carrito en el navegador (localStorage).
*/

export interface ItemCarrito {
  id: number;
  nombre: string;
  talla: string;
  color?: string;
  precio: number;
  cantidad: number;
  imagen: string;
  alt: string;
  oferta?: boolean;
}

const CLAVE_STORAGE = "alessa_carrito_v1";
export const EVENTO_CARRITO = "alessa:carrito-actualizado";

export function obtenerCarrito(): ItemCarrito[] {
  try {
    const crudo = localStorage.getItem(CLAVE_STORAGE);
    if (!crudo) return [];
    const datos: unknown = JSON.parse(crudo);
    return Array.isArray(datos) ? (datos as ItemCarrito[]) : [];
  } catch {
    return [];
  }
}

export function guardarCarrito(items: ItemCarrito[]): void {
  try {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(items));
  } catch {
    // Ignorar si el navegador bloquea el almacenamiento.
  }
  window.dispatchEvent(new CustomEvent(EVENTO_CARRITO));
}

export function agregarAlCarrito(nuevo: ItemCarrito): void {
  const items = obtenerCarrito();
  const existente = items.find(
    (item) =>
      item.id === nuevo.id &&
      item.talla === nuevo.talla &&
      (item.color ?? "") === (nuevo.color ?? "") &&
      Boolean(item.oferta) === Boolean(nuevo.oferta),
  );

  if (existente) {
    existente.cantidad += nuevo.cantidad;
  } else {
    items.push(nuevo);
  }

  guardarCarrito(items);
}

export function actualizarCantidad(indice: number, cambio: number): void {
  const items = obtenerCarrito();
  const item = items[indice];
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    items.splice(indice, 1);
  }
  guardarCarrito(items);
}

export function eliminarDelCarrito(indice: number): void {
  const items = obtenerCarrito();
  if (indice < 0 || indice >= items.length) return;
  items.splice(indice, 1);
  guardarCarrito(items);
}

export function vaciarCarrito(): void {
  guardarCarrito([]);
}

export function contarItems(items: ItemCarrito[]): number {
  return items.reduce((total, item) => total + item.cantidad, 0);
}

export function calcularSubtotal(items: ItemCarrito[]): number {
  return items.reduce((total, item) => total + item.precio * item.cantidad, 0);
}

export function formatearPrecio(monto: number): string {
  return `$${monto.toFixed(2)}`;
}

export function parsearPrecio(texto: string): number {
  return Number.parseFloat(texto.replace(/[^0-9.]/g, "")) || 0;
}
