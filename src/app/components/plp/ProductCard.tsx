"use client";

import { Product } from "@/src/types/commerce";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-muted">
        <Link
          href={`/products/${product.handle}`}
          className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label={`View ${product.title}`}
        >
          {product.featuredImage ? (
            <>
              {!isLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse bg-surface-hover/80"
                />
              )}
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText}
                fill
                loading="eager"
                priority={priority}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                onLoad={() => setIsLoaded(true)}
                className={`object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-medium text-ink-disabled">
              No image available
            </div>
          )}
        </Link>
      </div>
    </article>
  );
}
