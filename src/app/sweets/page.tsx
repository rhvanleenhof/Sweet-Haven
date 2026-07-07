import Image from "next/image";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Sweets — Sweet Haven",
  description: "Shop colorful artisan sweets — fudge, gummies, toffee, and lollipops.",
};

export default function SweetsPage() {
  const sweets = getProductsByCategory("sweets");

  return (
    <>
      <section className="rainbow-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1582058094229-38669711dfa3?w=1200&h=400&fit=contain&bg=ffffff"
            alt=""
            fill
            sizes="100vw"
            className="object-contain object-center"
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-white drop-shadow-md">
            Our Collection
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-white drop-shadow-md">
            Sweets
          </h1>
          <p className="mt-3 max-w-xl text-white drop-shadow-sm">
            Bright, playful, and bursting with flavor — fudge, gummies, toffee,
            and lollipops made with real ingredients.
          </p>
        </div>
      </section>

      <div className="rainbow-gradient-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <ProductGrid products={sweets} />
        </div>
      </div>
    </>
  );
}
