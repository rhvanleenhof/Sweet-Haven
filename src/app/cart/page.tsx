import { CartContent } from "@/components/CartContent";

export const metadata = {
  title: "Cart — Sweet Haven",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-chocolate-900">
        Your cart
      </h1>
      <p className="mt-2 text-chocolate-600">
        Review your items before checkout.
      </p>
      <div className="mt-8">
        <CartContent />
      </div>
    </div>
  );
}
