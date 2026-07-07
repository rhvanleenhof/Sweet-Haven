import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "dark-truffles",
    name: "Dark Chocolate Truffles",
    description:
      "Hand-rolled truffles with 70% cacao, dusted in cocoa powder.",
    price: 12.99,
    category: "chocolate",
    image:
      "https://images.unsplash.com/photo-1548907042-2d770a6eb95c?w=600&h=600&fit=contain&bg=f0e6d9",
    badge: "Bestseller",
  },
  {
    id: "belgian-milk-bar",
    name: "Belgian Milk Chocolate Bar",
    description:
      "Creamy Belgian milk chocolate with a smooth, velvety finish.",
    price: 8.5,
    category: "chocolate",
    image:
      "https://images.unsplash.com/photo-1511381939415-e440154bbc42?w=600&h=600&fit=contain&bg=f0e6d9",
  },
  {
    id: "sea-salt-bonbons",
    name: "Sea Salt Caramel Bonbons",
    description:
      "Silky caramel centers dipped in dark chocolate with flaky salt.",
    price: 14.5,
    category: "chocolate",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&h=600&fit=contain&bg=f0e6d9",
    badge: "Popular",
  },
  {
    id: "praline-assortment",
    name: "Praline Assortment",
    description:
      "Twelve assorted pralines with hazelnut, almond, and pistachio.",
    price: 18.0,
    category: "chocolate",
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4cbcaa52?w=600&h=600&fit=contain&bg=f0e6d9",
    badge: "Premium",
  },
  {
    id: "caramel-fudge",
    name: "Caramel Fudge Box",
    description:
      "Rich buttery fudge layered with soft caramel and sea salt.",
    price: 15.0,
    category: "sweets",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8aaf64d163?w=600&h=600&fit=contain&bg=ffffff",
    badge: "New",
  },
  {
    id: "gummy-bears",
    name: "Gummy Bears Mix",
    description:
      "Fruity gummy bears in strawberry, lemon, orange, and grape.",
    price: 6.99,
    category: "sweets",
    image:
      "https://images.unsplash.com/photo-1582058094229-38669711dfa3?w=600&h=600&fit=contain&bg=ffffff",
  },
  {
    id: "honey-toffee",
    name: "Lavender Honey Toffee",
    description:
      "Crunchy toffee infused with lavender and wildflower honey.",
    price: 9.75,
    category: "sweets",
    image:
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=600&fit=contain&bg=ffffff",
  },
  {
    id: "rainbow-lollipops",
    name: "Rainbow Lollipops (6 pack)",
    description:
      "Swirled fruit-flavored lollipops — perfect for gifting.",
    price: 7.25,
    category: "sweets",
    image:
      "https://images.unsplash.com/photo-1563596461-3b2c2b8b42b8?w=600&h=600&fit=contain&bg=ffffff",
  },
];

export function getProductsByCategory(category: Product["category"]) {
  return products.filter((p) => p.category === category);
}
