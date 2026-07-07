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
      <section className="relative overflow-hidden bg-gradient-to-br from-chocolate-900 via-chocolate-800 to-chocolate-600">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1548907042-2d770a6eb95c?w=1200&h=400&fit=contain&bg=3d2614"
            alt=""
            fill
            sizes="100vw"
            className="object-contain object-center"
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 bg-chocolate-900/40" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-chocolate-200">
            Our Collection
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-chocolate-50">
            Chocolates
          </h1>
          <p className="mt-3 max-w-xl text-chocolate-100">
            Rich, velvety, and handcrafted — explore our range of truffles,
            bars, bonbons, and pralines.
          </p>
        </div>
      </section>

      <div className="bg-gradient-to-b from-chocolate-200 via-chocolate-100 to-chocolate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <ProductGrid products={chocolates} />
        </div>
      </div>
    </>
  );
}
