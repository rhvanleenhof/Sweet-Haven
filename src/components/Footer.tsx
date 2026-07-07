import Link from "next/link";
import { shopInfo } from "@/data/shop";

export function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-br from-chocolate-900 via-berry/90 to-lavender text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-serif text-lg font-bold">{shopInfo.name}</p>
          <p className="mt-2 text-sm text-white/80">{shopInfo.tagline}</p>
          <p className="mt-3 text-sm text-white/70">
            Handcrafted with love, one batch at a time.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sunshine">
            Shop
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/80">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/chocolates" className="transition hover:text-white">
              Chocolates
            </Link>
            <Link href="/sweets" className="transition hover:text-white">
              Sweets
            </Link>
            <Link href="/cart" className="transition hover:text-white">
              Cart
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sunshine">
            Contact
          </p>
          <div className="mt-3 flex flex-col gap-1 text-sm text-white/80">
            <p>{shopInfo.contact.phone}</p>
            <p>{shopInfo.contact.email}</p>
            <p>{shopInfo.contact.instagram}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} {shopInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
