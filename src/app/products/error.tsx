"use client";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h2 className="text-lg font-semibold text-ink-strong">
        Products could not be loaded
      </h2>
      <p className="mt-2 text-sm text-ink-subtle">{error.message}</p>
      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-on-brand hover:bg-brand-hover"
      >
        Please try again
      </button>
    </div>
  );
}
