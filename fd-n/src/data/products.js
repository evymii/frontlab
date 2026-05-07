export const products = [
  {
    id: "1",
    name: "Wildflower Hoodie",
    price: 120000,
    image: "/images/eco3.jpg",
    sale: null,
    featured: true,
  },
  {
    id: "2",
    name: "The Prompt Magazine",
    price: 120000,
    image: "/images/eco2.jpg",
    sale: null,
  },
  {
    id: "3",
    name: "Chunky Glyph Tee",
    price: 120000,
    image: "/images/eco4.jpg",
    sale: null,
  },
  {
    id: "4",
    name: "All Smiles Nalgene",
    price: 120000,
    image: "/images/eco3.jpg",
    sale: 10,
  },
  {
    id: "5",
    name: "Inkblot Tee",
    price: 120000,
    image: "/images/eco4.jpg",
    sale: null,
  },
  {
    id: "6",
    name: "Gestures Longsleeve",
    price: 120000,
    image: "/images/eco2.jpg",
    sale: null,
  },
  {
    id: "7",
    name: "Chunky Glyph Cap",
    price: 120000,
    image: "/images/eco3.jpg",
    sale: null,
  },
  {
    id: "8",
    name: "Local Styles Crewneck",
    price: 120000,
    image: "/images/eco2.jpg",
    sale: null,
  },
  {
    id: "9",
    name: "Doodle Hoodie",
    price: 120000,
    image: "/images/eco4.jpg",
    sale: null,
  },
  {
    id: "10",
    name: "Independent Corners Tee",
    price: 120000,
    image: "/images/eco3.jpg",
    sale: null,
  },
];

export function getProduct(id) {
  return products.find((p) => p.id === id);
}

export function formatPrice(amount) {
  return amount.toLocaleString("en-US").replace(/,/g, "'") + "₮";
}
