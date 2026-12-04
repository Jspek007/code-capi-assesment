import type { Metadata } from "next";
import { commerceProvider } from "@/src/lib/providers";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ProductInformationAccordion } from "@/src/app/components/pdp/Accordion";
import { ProductGallery } from "@/src/app/components/pdp/ProductGallery";
import { VariantSelector } from "@/src/app/components/pdp/VariantSelector";

interface ProductDetailsPageProps {
  params: Promise<{ handle: string }>;
}

const getProductByHandle = cache((handle: string) =>
  commerceProvider.getProductByHandle(handle),
);

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const title = `${product.title} | GraphQL Storefront`;
  const image = product.featuredImage ?? product.images[0];

  return {
    title,
    description: product.description,
    openGraph: {
      title,
      description: product.description,
      siteName: "GraphQL Storefront",
      type: "website",
      ...(image && {
        images: [{ url: image.url, alt: image.altText || product.title }],
      }),
    },
  };
}

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-12">
      <ProductDetails params={params} />
    </main>
  );
}

async function ProductDetails({ params }: ProductDetailsPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  return (
    <section className="grid grid-cols-2">
      <ProductGallery {...product} />
      <section className="flex flex-col gap-4 px-10">
        <h1 className="text-2xl font-bold text-ink">{product.title}</h1>
        <section className="flex items-center gap-4 justify-between">
          <p className="text-lg font-semibold text-ink-muted">
            ${product.minPrice.toFixed(2)}
          </p>
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${
              product.availableForSale
                ? "bg-success-subtle text-success"
                : "bg-surface-muted text-ink-subtle"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                product.availableForSale
                  ? "bg-success-indicator"
                  : "bg-ink-disabled"
              }`}
            />
            {product.availableForSale ? "In Stock" : "Out of Stock"}
          </div>
        </section>
        <ProductInformationAccordion product={product} />
        <section className="mt-4 flex flex-col gap-4">
          <VariantSelector
            productId={product.id}
            productHandle={product.handle}
            productTitle={product.title}
            colors={product.colors}
            sizes={product.sizes}
            variants={product.variants}
          />
        </section>

        <button className="rounded-md bg-surface-muted px-4 py-2 text-ink hover:bg-surface-hover">
          Add to Wishlist
        </button>
      </section>
    </section>
  );
}

