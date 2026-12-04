import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-disabled">
        404 — Not Found
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-strong">
        This piece is no longer available.
      </h1>
      <p className="mt-2 text-sm text-ink-subtle">
        The garment or archive entry you are looking for may have sold out,
        retired to our permanent archive, or moved to an alternate seasonal
        capsule. We invite you to discover our new arrivals or search our active
        collection.
      </p>
      <section className="flex gap-4">
        <Link
          href="/products"
          className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover"
        >
          Back to our collection{" "}
        </Link>
        <div className="mt-6 rounded-lg bg-surface px-5 py-2.5 text.sm font-medium text-ink-strong transition-colors border-1 border-solid">
          Search our collection
        </div>
      </section>
    </main>
  );
}
