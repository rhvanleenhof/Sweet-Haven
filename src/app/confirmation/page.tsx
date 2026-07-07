import Link from "next/link";

export const metadata = {
  title: "Order Confirmed — Sweet Haven",
};

export default function ConfirmationPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <div className="rounded-2xl border-2 border-mint/30 bg-gradient-to-b from-mint-light to-white p-12 shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-mint to-sky">
          <svg
            className="h-8 w-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-chocolate-900">
          Thank you for your order!
        </h1>
        <p className="mt-3 text-chocolate-600">
          Your sweet treats are on their way. You&apos;ll receive a confirmation
          email shortly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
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
    </div>
  );
}
