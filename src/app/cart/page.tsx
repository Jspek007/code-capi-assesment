"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

const formatPrice = (amount: number, currencyCode: string) =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: currencyCode,
  }).format(amount);

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const totalsByCurrency = cart.items.reduce<Record<string, number>>(
    (totals, item) => {
      totals[item.currencyCode] =
        (totals[item.currencyCode] ?? 0) + item.price * item.quantity;
      return totals;
    },
    {},
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10 lg:px-12">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-strong">
        Your cart
      </h1>

      {cart.items.length === 0 ? (
        <section className="mt-8 space-y-4">
          <p className="text-ink-muted">Your cart is empty.</p>
          <Link
            href="/products"
            className="inline-flex rounded-md bg-brand px-4 py-2 text-on-brand hover:bg-brand-hover"
          >
            Browse products
          </Link>
        </section>
      ) : (
        <section className="mt-8">
          <ul className="divide-y divide-border-subtle">
            {cart.items.map((item) => (
              <li
                key={`${item.productId}:${item.variantId}`}
                className="flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <Link
                    href={`/products/${item.productHandle}`}
                    className="font-medium text-ink-strong hover:underline"
                  >
                    {item.productTitle}
                  </Link>
                  <p className="mt-1 text-sm text-ink-muted">
                    {item.variantTitle} · Qty {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-ink-strong">
                    {formatPrice(item.price * item.quantity, item.currencyCode)}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.productId, item.variantId)
                    }
                    className="mt-2 cursor-pointer text-sm text-ink-subtle underline hover:text-ink-strong"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-border-subtle pt-5">
            {Object.entries(totalsByCurrency).map(([currencyCode, total]) => (
              <p
                key={currencyCode}
                className="flex justify-between font-semibold text-ink-strong"
              >
                <span>Subtotal</span>
                <span>{formatPrice(total, currencyCode)}</span>
              </p>
            ))}
            <button
              type="button"
              onClick={clearCart}
              className="mt-4 cursor-pointer text-sm text-ink-subtle underline hover:text-ink-strong"
            >
              Clear cart
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
