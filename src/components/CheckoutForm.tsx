"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

interface CardFields {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

type CardErrors = Partial<Record<keyof CardFields, string>>;

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function luhnValid(digits: string) {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

function validateCard(fields: CardFields): CardErrors {
  const errors: CardErrors = {};

  if (!fields.cardName.trim()) {
    errors.cardName = "Enter the name on your card.";
  }

  const digits = fields.cardNumber.replace(/\s/g, "");
  if (digits.length < 13 || digits.length > 19) {
    errors.cardNumber = "Card number must be 13\u201319 digits.";
  } else if (!luhnValid(digits)) {
    errors.cardNumber = "This card number doesn't look valid \u2014 please check it.";
  }

  const match = /^(\d{2})\/(\d{2})$/.exec(fields.expiry);
  if (!match) {
    errors.expiry = "Use MM/YY format.";
  } else {
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    const now = new Date();
    if (month < 1 || month > 12) {
      errors.expiry = "Month must be between 01 and 12.";
    } else if (
      year < now.getFullYear() ||
      (year === now.getFullYear() && month < now.getMonth() + 1)
    ) {
      errors.expiry = "This card has expired.";
    }
  }

  if (!/^\d{3,4}$/.test(fields.cvc)) {
    errors.cvc = "CVC must be 3 or 4 digits.";
  }

  return errors;
}

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [card, setCard] = useState<CardFields>({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [touched, setTouched] = useState<
    Partial<Record<keyof CardFields, boolean>>
  >({});
  const [showAllErrors, setShowAllErrors] = useState(false);

  const cardErrors = validateCard(card);

  function visibleError(field: keyof CardFields) {
    return touched[field] || showAllErrors ? cardErrors[field] : undefined;
  }

  function setCardField(field: keyof CardFields, value: string) {
    setCard((prev) => ({ ...prev, [field]: value }));
  }

  function markTouched(field: keyof CardFields) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  const shipping = subtotal >= 25 ? 0 : 4.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-lavender/40 bg-lavender-light p-12 text-center">
        <p className="text-chocolate-600">Nothing to checkout yet.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link
            href="/chocolates"
            className="text-sm font-medium text-berry underline"
          >
            Shop chocolates
          </Link>
          <Link
            href="/sweets"
            className="text-sm font-medium text-coral underline"
          >
            Shop sweets
          </Link>
        </div>
      </div>
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (Object.keys(cardErrors).length > 0) {
      setShowAllErrors(true);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      router.push("/confirmation");
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <fieldset className="rounded-2xl border border-berry/10 bg-white p-6 shadow-sm">
          <legend className="px-1 font-serif text-lg font-semibold text-chocolate-900">
            Contact
          </legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-chocolate-700">First name</span>
              <input
                required
                name="firstName"
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
            </label>
            <label className="block text-sm">
              <span className="text-chocolate-700">Last name</span>
              <input
                required
                name="lastName"
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-chocolate-700">Email</span>
              <input
                required
                type="email"
                name="email"
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-berry/10 bg-white p-6 shadow-sm">
          <legend className="px-1 font-serif text-lg font-semibold text-chocolate-900">
            Shipping address
          </legend>
          <div className="mt-4 grid gap-4">
            <label className="block text-sm">
              <span className="text-chocolate-700">Street address</span>
              <input
                required
                name="address"
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-sm">
                <span className="text-chocolate-700">City</span>
                <input
                  required
                  name="city"
                  className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
                />
              </label>
              <label className="block text-sm">
                <span className="text-chocolate-700">State</span>
                <input
                  required
                  name="state"
                  className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
                />
              </label>
              <label className="block text-sm">
                <span className="text-chocolate-700">ZIP</span>
                <input
                  required
                  name="zip"
                  className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
                />
              </label>
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-berry/10 bg-white p-6 shadow-sm">
          <legend className="px-1 font-serif text-lg font-semibold text-chocolate-900">
            Payment
          </legend>
          <div className="mt-4 grid gap-4">
            <label className="block text-sm">
              <span className="text-chocolate-700">Name on card</span>
              <input
                name="cardName"
                autoComplete="cc-name"
                value={card.cardName}
                onChange={(e) => setCardField("cardName", e.target.value)}
                onBlur={() => markTouched("cardName")}
                aria-invalid={Boolean(visibleError("cardName"))}
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
              {visibleError("cardName") && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {visibleError("cardName")}
                </p>
              )}
            </label>
            <label className="block text-sm">
              <span className="text-chocolate-700">Card number</span>
              <input
                name="cardNumber"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                value={card.cardNumber}
                onChange={(e) =>
                  setCardField("cardNumber", formatCardNumber(e.target.value))
                }
                onBlur={() => markTouched("cardNumber")}
                aria-invalid={Boolean(visibleError("cardNumber"))}
                className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
              />
              {visibleError("cardNumber") && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {visibleError("cardNumber")}
                </p>
              )}
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-chocolate-700">Expiry (MM/YY)</span>
                <input
                  name="expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={card.expiry}
                  onChange={(e) =>
                    setCardField("expiry", formatExpiry(e.target.value))
                  }
                  onBlur={() => markTouched("expiry")}
                  aria-invalid={Boolean(visibleError("expiry"))}
                  className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
                />
                {visibleError("expiry") && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {visibleError("expiry")}
                  </p>
                )}
              </label>
              <label className="block text-sm">
                <span className="text-chocolate-700">CVC</span>
                <input
                  name="cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  value={card.cvc}
                  onChange={(e) =>
                    setCardField(
                      "cvc",
                      e.target.value.replace(/\D/g, "").slice(0, 4),
                    )
                  }
                  onBlur={() => markTouched("cvc")}
                  aria-invalid={Boolean(visibleError("cvc"))}
                  className="mt-1 w-full rounded-lg border border-chocolate-200 px-3 py-2 outline-none focus:border-chocolate-500 focus:ring-1 focus:ring-chocolate-500"
                />
                {visibleError("cvc") && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {visibleError("cvc")}
                  </p>
                )}
              </label>
            </div>
            <p className="text-xs text-chocolate-500">
              Demo only — card details are never stored or sent anywhere.
            </p>
          </div>
        </fieldset>
      </div>

      <div className="h-fit rounded-2xl border border-mint/20 bg-mint-light p-6">
        <h2 className="font-serif text-xl font-semibold text-chocolate-900">
          Your order
        </h2>
        <ul className="mt-4 space-y-3 border-b border-chocolate-200 pb-4">
          {items.map((item) => (
            <li
              key={item.product.id}
              className="flex justify-between text-sm text-chocolate-700"
            >
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span>
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 text-sm text-chocolate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
        </div>
        <div className="mt-4 flex justify-between border-t border-chocolate-200 pt-4 font-semibold text-chocolate-900">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-full bg-gradient-to-r from-mint-deep to-sky-deep py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? "Placing order…" : "Place order"}
        </button>
        <p className="mt-3 text-center text-xs text-chocolate-500">
          Demo checkout — no real payment is processed.
        </p>
      </div>
    </form>
  );
}
