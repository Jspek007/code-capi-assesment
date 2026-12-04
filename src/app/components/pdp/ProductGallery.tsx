"use client";

import { Product } from "@/src/types/commerce";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ProductGallery = (product: Product) => {
  useEffect(() => {
    console.log("Product data (browser):", product);
  }, [product]);

  const [activeImage, setActiveImage] = useState<{
    url: string;
    altText?: string;
  } | null>(null);

  return (
    <section>
      <div className="relative aspect-[2/2] w-full overflow-hidden rounded-xl bg-surface-muted">
        <Image
          src={activeImage?.url ?? product.featuredImage!.url}
          fill
          alt={activeImage?.altText ?? product.featuredImage!.altText}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <section>
        <div className="mt-4 flex gap-2">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(image)}
              className={`relative h-20 w-20 overflow-hidden rounded border pointer-events-auto cursor-pointer ${
                activeImage?.url === image.url
                  ? "border-brand"
                  : "border-border-subtle"
              }`}
            >
              <Image
                src={image.url}
                alt={image.altText ?? `Product image ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </section>
    </section>
  );
};
