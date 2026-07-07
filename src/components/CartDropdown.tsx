"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

const AUTO_DISMISS_MS = 5000;

export function CartDropdown() {
  const { lastAdded, itemCount, subtotal } = useCart();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Re-open (and reset the dismiss timer) every time an item is added.
  useEffect(() => {
    if (!lastAdded) return;
    setOpen(true);
    const timer = setTimeout(() => setOpen(false), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [lastAdded]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent | TouchEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open || !lastAdded) return null;

  const { product } = lastAdded;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Added to basket"
      className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-berry/15 bg-white p-4 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-80"
    >
      <p className="text-sm font-semibold text-mint-deep">Added to basket</p>
      <div className="mt-3 flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cream">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="56px"
            className="object-contain p-1"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-serif font-semibold text-chocolate-900">
            {product.name}
          </p>
          <p className="text-sm text-chocolate-600">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
      <p className="mt-3 border-t border-chocolate-200/60 pt-3 text-sm text-chocolate-600">
        {itemCount} {itemCount === 1 ? "item" : "items"} in your basket ·{" "}
        {formatPrice(subtotal)}
      </p>
      <div className="mt-3 flex gap-2">
        <Link
          href="/cart"
          onClick={() => setOpen(false)}
          className="flex-1 rounded-full bg-gradient-to-r from-mint-deep to-sky-deep py-2 text-center text-sm font-medium text-white transition hover:opacity-90"
        >
          View basket
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="flex-1 rounded-full border border-chocolate-200 py-2 text-sm font-medium text-chocolate-800 transition hover:bg-berry-light"
        >
          Keep shopping
        </button>
      </div>
    </div>
  );
}
