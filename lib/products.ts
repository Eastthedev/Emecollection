export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
  colors?: string[]
  sizes?: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Ankara Print Maxi Dress",
    price: 129.99,
    image: "/products/ankara-maxi-dress.jpg",
    description:
      "Stunning maxi dress featuring vibrant Ankara print with modern silhouette. Perfect for special occasions or everyday elegance.",
    category: "Dresses",
    colors: ["Orange", "Blue", "Green"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Kente Wrap Dress",
    price: 149.99,
    image: "/products/kente-wrap-dress.jpg",
    description:
      "Elegant wrap dress with traditional Kente patterns. Flattering fit with adjustable waist tie and flowing skirt.",
    category: "Dresses",
    colors: ["Multi", "Gold", "Red"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 3,
    name: "Contemporary African Print Shirt",
    price: 89.99,
    image: "/products/african-print-shirt.jpg",
    description:
      "Modern button-down shirt with bold African print. Tailored fit perfect for both casual and formal settings.",
    category: "Shirts",
    colors: ["Orange", "Blue", "Purple"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 4,
    name: "Dashiki Style Tunic",
    price: 79.99,
    image: "/products/dashiki-tunic.jpg",
    description:
      "Comfortable tunic with traditional Dashiki embroidery. Relaxed fit with intricate detailing around the neckline.",
    category: "Shirts",
    colors: ["White", "Black", "Cream"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 5,
    name: "Beaded Statement Necklace",
    price: 49.99,
    image: "/products/beaded-necklace.jpg",
    description:
      "Handcrafted beaded necklace with traditional African patterns. Makes a bold statement with any outfit.",
    category: "Accessories",
    colors: ["Multi", "Gold", "Silver"],
    sizes: ["One Size"],
  },
  {
    id: 6,
    name: "Woven Clutch Bag",
    price: 59.99,
    image: "/products/woven-clutch.jpg",
    description:
      "Elegant woven clutch with leather accents. Perfect for evening events or adding texture to your look.",
    category: "Accessories",
    colors: ["Natural", "Black", "Brown"],
    sizes: ["One Size"],
  },
  {
    id: 7,
    name: "Mudcloth Print Jumpsuit",
    price: 159.99,
    image: "/products/mudcloth-jumpsuit.jpg",
    description:
      "Contemporary jumpsuit featuring authentic Mudcloth print. Wide-leg design with adjustable waist belt.",
    category: "Dresses",
    colors: ["Black/White", "Brown/Cream"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 8,
    name: "Batik Print Blazer",
    price: 139.99,
    image: "/products/batik-blazer.jpg",
    description:
      "Sophisticated blazer with Batik print lining. Tailored fit perfect for professional or smart-casual wear.",
    category: "Shirts",
    colors: ["Navy", "Charcoal", "Burgundy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 9,
    name: "Cowrie Shell Earrings",
    price: 39.99,
    image: "/products/cowrie-earrings.jpg",
    description:
      "Delicate earrings featuring cowrie shells and brass accents. Lightweight and comfortable for all-day wear.",
    category: "Accessories",
    colors: ["Natural", "Gold"],
    sizes: ["One Size"],
  },
  {
    id: 10,
    name: "Adire Midi Skirt",
    price: 99.99,
    image: "/products/adire-skirt.jpg",
    description: "Beautiful midi skirt with traditional Adire tie-dye pattern. High-waisted design with side pockets.",
    category: "Dresses",
    colors: ["Indigo", "Blue", "Purple"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 11,
    name: "Embroidered Kaftan",
    price: 119.99,
    image: "/products/embroidered-kaftan.jpg",
    description: "Luxurious kaftan with intricate embroidery. Flowing silhouette perfect for comfort and style.",
    category: "Shirts",
    colors: ["White", "Gold", "Emerald"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 12,
    name: "Brass Cuff Bracelet",
    price: 44.99,
    image: "/products/brass-cuff.jpg",
    description: "Bold brass cuff with traditional African motifs. Adjustable fit with oxidized finish.",
    category: "Accessories",
    colors: ["Brass", "Silver", "Copper"],
    sizes: ["One Size"],
  },
]
