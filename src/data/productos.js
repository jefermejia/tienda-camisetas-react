// Base de datos local de camisetas usadas en el catálogo.
// Cada objeto representa un producto con sus características.
const productos = [
  {
    id: 1,
    nombre: "Atlético de Madrid",
    region: "Europa",
    pais: "Spain",
    precio: 160000,
    tallas: ["S", "L", "XL"],
    imagen: "/img/eu-1.jpg",
    descripcion: "Camiseta inspirada en el Atlético de Madrid."
  },
  {
    id: 2,
    nombre: "PSG (Paris Saint-Germain)",
    region: "Europa",
    pais: "France",
    precio: 150000,
    tallas: ["M", "L"],
    imagen: "/img/eu-2.jpg",
    descripcion: "Camiseta inspirada en el Paris Saint-Germain."
  },
  {
    id: 3,
    nombre: "Juventus",
    region: "Europa",
    pais: "Italy",
    precio: 140000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/eu-3.jpg",
    descripcion: "Camiseta inspirada en la Juventus."
  },
  {
    id: 4,
    nombre: "Real Madrid - Mbappé",
    region: "Europa",
    pais: "Spain",
    precio: 145000,
    tallas: ["L", "XL"],
    imagen: "/img/eu-4.jpg",
    descripcion: "Camiseta inspirada en el Real Madrid versión Mbappé."
  },
  {
    id: 5,
    nombre: "Milan (AC Milan)",
    region: "Europa",
    pais: "Italy",
    precio: 155000,
    tallas: ["M", "L", "XL"],
    imagen: "/img/eu-5.jpg",
    descripcion: "Camiseta inspirada en el AC Milan."
  },
  {
    id: 6,
    nombre: "Liverpool",
    region: "Europa",
    pais: "United Kingdom",
    precio: 165000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/eu-6.jpg",
    descripcion: "Camiseta inspirada en el Liverpool."
  },
  {
    id: 7,
    nombre: "Manchester City",
    region: "Europa",
    pais: "United Kingdom",
    precio: 150000,
    tallas: ["L"],
    imagen: "/img/eu-7.jpg",
    descripcion: "Camiseta inspirada en el Manchester City."
  },
  {
    id: 8,
    nombre: "Napoli",
    region: "Europa",
    pais: "Italy",
    precio: 140000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/eu-8.jpg",
    descripcion: "Camiseta inspirada en el Napoli."
  },
  {
    id: 9,
    nombre: "Portugal Edición Especial",
    region: "Europa",
    pais: "Portugal",
    precio: 160000,
    tallas: ["M", "L", "XL"],
    imagen: "/img/eu-9.jpg",
    descripcion: "Camiseta edición especial de Portugal."
  },

  {
    id: 10,
    nombre: "Boca Juniors",
    region: "Suramérica",
    pais: "Argentina",
    precio: 160000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/su-1.jpg",
    descripcion: "Camiseta inspirada en Boca Juniors."
  },
  {
    id: 11,
    nombre: "Atlético Nacional",
    region: "Suramérica",
    pais: "Colombia",
    precio: 150000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/su-2.jpg",
    descripcion: "Camiseta inspirada en Atlético Nacional."
  },
  {
    id: 12,
    nombre: "Atlético Mineiro",
    region: "Suramérica",
    pais: "Brazil",
    precio: 140000,
    tallas: ["M", "L", "XL"],
    imagen: "/img/su-3.jpg",
    descripcion: "Camiseta inspirada en Atlético Mineiro."
  },
  {
    id: 13,
    nombre: "River Plate",
    region: "Suramérica",
    pais: "Argentina",
    precio: 145000,
    tallas: ["S", "M", "L"],
    imagen: "/img/su-4.jpg",
    descripcion: "Camiseta inspirada en River Plate."
  },
  {
    id: 14,
    nombre: "Independiente de Avellaneda",
    region: "Suramérica",
    pais: "Argentina",
    precio: 155000,
    tallas: ["M", "L"],
    imagen: "/img/su-5.jpg",
    descripcion: "Camiseta inspirada en Independiente de Avellaneda."
  },
  {
    id: 15,
    nombre: "Botafogo",
    region: "Suramérica",
    pais: "Brazil",
    precio: 165000,
    tallas: ["S", "M", "XL"],
    imagen: "/img/su-6.jpg",
    descripcion: "Camiseta inspirada en Botafogo."
  },
  {
    id: 16,
    nombre: "U de Chile",
    region: "Suramérica",
    pais: "Chile",
    precio: 150000,
    tallas: ["M"],
    imagen: "/img/su-7.jpg",
    descripcion: "Camiseta inspirada en Universidad de Chile."
  },
  {
    id: 17,
    nombre: "Liga de Quito",
    region: "Suramérica",
    pais: "Ecuador",
    precio: 140000,
    tallas: ["S", "M", "L", "XL"],
    imagen: "/img/su-8.jpg",
    descripcion: "Camiseta inspirada en Liga de Quito."
  },
  {
    id: 18,
    nombre: "Selección Colombia Retro",
    region: "Suramérica",
    pais: "Colombia",
    precio: 160000,
    tallas: ["S", "M", "L"],
    imagen: "/img/su-9.jpg",
    descripcion: "Camiseta retro de la Selección Colombia."
  }
];

export default productos;