/*
  Catálogo de productos. Cada tarjeta del sitio sale de esta lista.
*/
import type { ImageMetadata } from "astro";
import ropa1 from "../assets/ropa1.jpg";
import ropa2 from "../assets/ropa2.jpg";
import ropa3 from "../assets/ropa3.jpg";
import blusaNegra from "../assets/blusa.negra.jpg";
import conjuntoAzul from "../assets/conjunto.azul.jpg";
import faldaNegraDeSeda from "../assets/falda.negra.de.seda.jpg";
import jeans from "../assets/jeans.jpg";
import tacones from "../assets/tacones.jpg";

export interface ColorPrenda {
  nombre: string;
  clase: string;
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: "Jeans" | "Conjuntos" | "Tops" | "Básicos" | "Calzado";
  precio: string;
  precioNumerico: number;
  precioOferta?: string;
  descuento?: string;
  imagen: ImageMetadata;
  alt: string;
  tallas: string[];
  colores: ColorPrenda[];
}

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Blusa y pantalón",
    categoria: "Conjuntos",
    precio: "$50.00",
    precioNumerico: 50,
    precioOferta: "$40.00",
    descuento: "20%",
    imagen: ropa1,
    alt: "Blusa color crema y pantalón negro colgados en perchas",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Crema", clase: "swatch-crema" },
      { nombre: "Negro", clase: "swatch-negro" },
      { nombre: "Beige", clase: "swatch-beige" },
    ],
  },
  {
    id: 2,
    nombre: "Conjunto crema",
    categoria: "Conjuntos",
    precio: "$60.00",
    precioNumerico: 60,
    precioOferta: "$54.00",
    descuento: "10%",
    imagen: ropa2,
    alt: "Dos mujeres con conjuntos color crema frente al cielo",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Crema", clase: "swatch-crema" },
      { nombre: "Beige", clase: "swatch-beige" },
      { nombre: "Blanco", clase: "swatch-blanco" },
    ],
  },
  {
    id: 3,
    nombre: "Chaqueta y jean",
    categoria: "Jeans",
    precio: "$57.00",
    precioNumerico: 57,
    precioOferta: "$51.30",
    descuento: "10%",
    imagen: ropa3,
    alt: "Mujer con chaqueta y jean de mezclilla, con la mano en el bolsillo",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Azul", clase: "swatch-azul" },
      { nombre: "Celeste", clase: "swatch-celeste" },
    ],
  },
  {
    id: 4,
    nombre: "Blusa negra",
    categoria: "Tops",
    precio: "$35.99",
    precioNumerico: 35.99,
    imagen: blusaNegra,
    alt: "Blusa negra de corte moderno para mujer",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Negro", clase: "swatch-negro" },
      { nombre: "Blanco", clase: "swatch-blanco" },
      { nombre: "Vino", clase: "swatch-vino" },
    ],
  },
  {
    id: 5,
    nombre: "Conjunto azul",
    categoria: "Conjuntos",
    precio: "$65.99",
    precioNumerico: 65.99,
    imagen: conjuntoAzul,
    alt: "Conjunto femenino en tono azul",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Azul", clase: "swatch-azul" },
      { nombre: "Celeste", clase: "swatch-celeste" },
      { nombre: "Blanco", clase: "swatch-blanco" },
    ],
  },
  {
    id: 6,
    nombre: "Falda negra de seda",
    categoria: "Básicos",
    precio: "$39.99",
    precioNumerico: 39.99,
    imagen: faldaNegraDeSeda,
    alt: "Falda negra de seda con caída fluida",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Negro", clase: "swatch-negro" },
      { nombre: "Vino", clase: "swatch-vino" },
      { nombre: "Crema", clase: "swatch-crema" },
    ],
  },
  {
    id: 7,
    nombre: "Jeans",
    categoria: "Jeans",
    precio: "$49.99",
    precioNumerico: 49.99,
    imagen: jeans,
    alt: "Jean de tiro alto en tono azul lavado",
    tallas: ["XS", "S", "M", "L"],
    colores: [
      { nombre: "Azul", clase: "swatch-azul" },
      { nombre: "Celeste", clase: "swatch-celeste" },
      { nombre: "Azul oscuro", clase: "swatch-azul-oscuro" },
    ],
  },
  {
    id: 8,
    nombre: "Tacones",
    categoria: "Calzado",
    precio: "$47.99",
    precioNumerico: 47.99,
    imagen: tacones,
    alt: "Tacones elegantes de vestir para mujer",
    tallas: ["36", "37", "38", "39"],
    colores: [
      { nombre: "Negro", clase: "swatch-negro" },
      { nombre: "Nude", clase: "swatch-nude" },
      { nombre: "Café", clase: "swatch-cafe" },
    ],
  },
];
