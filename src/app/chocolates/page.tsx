import Image from "next/image";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Chocolates — Sweet Haven",
  description: "Shop handcrafted chocolates — truffles, bonbons, pralines, and more.",
};

export default function ChocolatesPage() {
  const chocolates = getProductsByCategory("chocolate");

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-r from-chocolate-900 via-berry to-coral">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1548907042-2d770a6eb95c?w=1200&h=400&fit=crop"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            aria-hidden
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-sunshine">
            Our Collection
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-white">
            Chocolates
          </h1>
          <p className="mt-3 max-w-xl text-white/90">
            Rich, velvety, and handcrafted — explore our range of truffles,
            bars, bonbons, and pralines.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProductGrid products={chocolates} />
      </div>
    </>
  );
}
