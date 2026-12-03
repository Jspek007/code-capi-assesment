"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export const StoreHeader = () => {
  const { cart } = useCart();
  const itemCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <header className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-12">
      <nav
        aria-label="Main navigation"
        className="mt-4 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-ink">GraphQL Storefront</h1>
          <Link href="/products" className="text-ink-muted">
            View Products
          </Link>
        </div>
        <Link
          href="/cart"
          aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          className="relative ml-auto flex items-center text-ink-muted"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4
    2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {itemCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-medium text-on-brand"
            >
              {itemCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};
