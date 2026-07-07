"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

const accentColors: Record<Product["category"], string> = {
  chocolate: "from-chocolate-700 to-chocolate-900",
  sweets: "rainbow-gradient",
};

const cardStyles: Record<Product["category"], string> = {
  chocolate:
    "border-chocolate-300 bg-chocolate-50 hover:border-chocolate-500 hover:shadow-chocolate-200/50",
  sweets:
    "border-2 border-transparent bg-white [background:linear-gradient(white,white)_padding-box,linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ec4899)_border-box] hover:shadow-lg",
};

const imageBg: Record<Product["category"], string> = {
  chocolate: "bg-chocolate-100",
  sweets: "bg-white",
};

const priceColors: Record<Product["category"], string> = {
  chocolate: "text-chocolate-700",
  sweets: "text-purple-600",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border-2 shadow-md transition hover:-translate-y-1 hover:shadow-xl ${cardStyles[product.category]}`}
    >
      <div
        className={`relative h-64 overflow-hidden ${imageBg[product.category]}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4 transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-bold ${
              product.category === "chocolate"
                ? "bg-chocolate-200 text-chocolate-900"
                : "bg-sunshine text-chocolate-900"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold text-chocolate-900">
          {product.name}
        </h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-chocolate-600">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className={`text-lg font-bold ${priceColors[product.category]}`}>
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className={`rounded-full px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 active:scale-95 ${
              product.category === "sweets"
                ? "rainbow-gradient"
                : `bg-gradient-to-r ${accentColors[product.category]}`
            }`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
