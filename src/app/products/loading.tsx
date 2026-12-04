export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-12">
      <section aria-hidden="true" className="grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[4/5] animate-pulse rounded-xl border border-border-subtle bg-surface-muted"
          />
        ))}
      </section>
    </main>
  );
}
