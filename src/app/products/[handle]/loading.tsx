export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-12">
      <section aria-hidden="true" className="grid grid-cols-2">
        <div>
          <div className="aspect-square w-full animate-pulse rounded-xl bg-surface-muted" />
          <div className="mt-4 flex gap-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-20 w-20 animate-pulse rounded bg-surface-muted"
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 px-10">
          <div className="h-8 w-3/4 animate-pulse rounded bg-surface-muted" />
          <div className="h-6 w-1/3 animate-pulse rounded bg-surface-muted" />
          <div className="mt-4 h-32 w-full animate-pulse rounded bg-surface-muted" />
          <div className="h-24 w-full animate-pulse rounded bg-surface-muted" />
          <div className="mt-4 h-11 w-full animate-pulse rounded bg-surface-muted" />
          <div className="h-11 w-full animate-pulse rounded bg-surface-muted" />
        </div>
      </section>
    </main>
  );
}
