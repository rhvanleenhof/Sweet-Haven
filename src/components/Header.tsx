"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { shopInfo } from "@/data/shop";
import { CartDropdown } from "@/components/CartDropdown";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/chocolates", label: "Chocolates" },
  { href: "/sweets", label: "Sweets" },
];

export function Header() {
  const { itemCount } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-berry/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group">
          <p className="bg-gradient-to-r from-berry via-coral to-lavender bg-clip-text font-serif text-xl font-bold text-transparent">
            {shopInfo.name}
          </p>
          <p className="text-xs font-medium text-chocolate-600">
            {shopInfo.tagline}
          </p>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition sm:px-4 sm:py-2 ${
                pathname === link.href
                  ? "bg-berry text-white"
                  : "text-chocolate-800 hover:bg-berry-light hover:text-berry"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="relative ml-1 sm:ml-2">
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 rounded-full bg-gradient-to-r from-coral-deep to-berry-deep px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90 sm:px-4 sm:py-2"
            >
              Cart
              {itemCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sunshine px-1 text-xs font-bold text-chocolate-900">
                  {itemCount}
                </span>
              )}
            </Link>
            <CartDropdown />
          </div>
        </nav>
      </div>
    </header>
  );
}
