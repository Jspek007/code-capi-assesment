import { Product } from "@/src/types/commerce";

export function ProductInformationAccordion({
  product,
}: {
  product: Product;
}) {
  return (
    <section
      aria-label="Product information"
      className="mt-4 divide-y divide-border-subtle border-y border-border-subtle"
    >
      <details className="py-4">
        <summary className="cursor-pointer font-medium text-ink">
          Description
        </summary>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {product.description}
        </p>
      </details>

      <details className="py-4">
        <summary className="cursor-pointer font-medium text-ink">
          Product details
        </summary>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm text-ink-muted">
          {product.specs.vendor && (
            <>
              <dt className="font-medium text-ink">Vendor</dt>
              <dd>{product.specs.vendor}</dd>
            </>
          )}
          {product.specs.productType && (
            <>
              <dt className="font-medium text-ink">Type</dt>
              <dd>{product.specs.productType}</dd>
            </>
          )}
          {product.specs.tags.length > 0 && (
            <>
              <dt className="font-medium text-ink">Tags</dt>
              <dd>{product.specs.tags.join(", ")}</dd>
            </>
          )}
        </dl>
      </details>
    </section>
  );
}