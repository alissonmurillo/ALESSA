/*
  Catálogo de productos. Cada tarjeta del sitio sale de esta lista.
*/
import type { ImageMetadata } from "astro";
import ropa1 from "../assets/ropa1.jpg";
import ropa2 from "../assets/ropa2.jpg";
import ropa3 from "../assets/ropa3.jpg";

export interface Producto {
  id: number;
  nombre: string;
  precio: string;
  precioOferta?: string;
  descuento?: string;
  imagen: ImageMetadata;
  alt: string;
}

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Blusa y pantalón",
    precio: "$50.00",
    precioOferta: "$40.00",
    descuento: "20%",
    imagen: ropa1,
    alt: "Blusa color crema y pantalón negro colgados en perchas",
  },
  {
    id: 2,
    nombre: "Conjunto crema",
    precio: "$60.00",
    precioOferta: "$54.00",
    descuento: "10%",
    imagen: ropa2,
    alt: "Dos mujeres con conjuntos color crema frente al cielo",
  },
  {
    id: 3,
    nombre: "Chaqueta y jean",
    precio: "$57.00",
    precioOferta: "$51.30",
    descuento: "10%",
    imagen: ropa3,
    alt: "Mujer con chaqueta y jean de mezclilla, con la mano en el bolsillo",
  },
  {
    id: 4,
    nombre: "Blusa y pantalón",
    precio: "$50.00",
    precioOferta: "$40.00",
    descuento: "20%",
    imagen: ropa1,
    alt: "Blusa color crema y pantalón negro colgados en perchas",
  },
  {
    id: 5,
    nombre: "Conjunto crema",
    precio: "$60.00",
    precioOferta: "$54.00",
    descuento: "10%",
    imagen: ropa2,
    alt: "Dos mujeres con conjuntos color crema frente al cielo",
  },
  {
    id: 6,
    nombre: "Chaqueta y jean",
    precio: "$57.00",
    precioOferta: "$51.30",
    descuento: "10%",
    imagen: ropa3,
    alt: "Mujer con chaqueta y jean de mezclilla, con la mano en el bolsillo",
  },
];
