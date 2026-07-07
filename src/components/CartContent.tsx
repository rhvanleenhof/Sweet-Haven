"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartContent() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-lavender/40 bg-lavender-light p-12 text-center">
        <h2 className="font-serif text-2xl font-semibold text-chocolate-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-chocolate-600">
          Browse our chocolates and sweets to fill it up!
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/chocolates"
            className="rounded-full bg-gradient-to-r from-chocolate-800 to-berry-deep px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            Shop chocolates
          </Link>
          <Link
            href="/sweets"
            className="rounded-full bg-gradient-to-r from-coral-deep to-lavender-deep px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            Shop sweets
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.product.id}
              className="flex gap-4 rounded-2xl border border-berry/10 bg-white p-4 shadow-sm sm:items-center"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif font-semibold text-chocolate-900">
                    {item.product.name}
                  </h3>
                  <p className="text-sm text-chocolate-600">
                    {formatPrice(item.product.price)} each
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-berry/20">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="px-3 py-1 text-berry transition hover:bg-berry-light"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="px-3 py-1 text-berry transition hover:bg-berry-light"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="min-w-16 text-right font-semibold text-berry">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-sm text-chocolate-500 transition hover:text-coral"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-fit rounded-2xl border border-mint/20 bg-mint-light p-6">
        <h2 className="font-serif text-xl font-semibold text-chocolate-900">
          Order summary
        </h2>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between text-chocolate-600">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-chocolate-600">
            <span>Shipping</span>
            <span>{subtotal >= 25 ? "Free" : formatPrice(4.99)}</span>
          </div>
        </div>
        <div className="mt-4 flex justify-between border-t border-mint/30 pt-4 font-semibold text-chocolate-900">
          <span>Total</span>
          <span>
            {formatPrice(subtotal >= 25 ? subtotal : subtotal + 4.99)}
          </span>
        </div>
        {subtotal < 25 && (
          <p className="mt-2 text-xs text-chocolate-500">
            Add {formatPrice(25 - subtotal)} more for free shipping!
          </p>
        )}
        <Link
          href="/checkout"
          className="mt-6 block w-full rounded-full bg-gradient-to-r from-mint-deep to-sky-deep py-3 text-center text-sm font-medium text-white transition hover:opacity-90"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
}
