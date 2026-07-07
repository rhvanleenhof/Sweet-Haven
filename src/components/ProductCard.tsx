"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

const accentColors: Record<Product["category"], string> = {
  chocolate: "from-chocolate-800 to-berry-deep",
  sweets: "from-coral-deep to-lavender-deep",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-white shadow-md transition hover:-translate-y-1 hover:border-berry/30 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-sunshine px-2.5 py-0.5 text-xs font-bold text-chocolate-900">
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
          <span className="text-lg font-bold text-berry">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className={`rounded-full bg-gradient-to-r ${accentColors[product.category]} px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 active:scale-95`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
