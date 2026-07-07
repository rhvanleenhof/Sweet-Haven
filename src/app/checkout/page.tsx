import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = {
  title: "Checkout — Sweet Haven",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-chocolate-900">
        Checkout
      </h1>
      <p className="mt-2 text-chocolate-600">
        Enter your details to complete your order.
      </p>
      <div className="mt-8">
        <CheckoutForm />
      </div>
    </div>
  );
}
