import { Product, ProductImage } from "@/src/types/commerce";
import { productDto } from "../types";
import { mapColorNameToHex } from "@/src/lib/domain/variantUtils";

export const mapProduct = (dto: productDto, category = "Apparel"): Product => {
  const colorOption = dto.options.find(
    (opt) => opt.name.toLowerCase() === "color",
  );

  const sizeOption = dto.options.find(
    (opt) => opt.name.toLowerCase() === "size",
  );

  const optimizeImageUrl = (url: string, width = 240): string => {
    if (!url.includes("://shopify.com")) return url;

    const seperator = url.includes("?") ? "&" : "?";
    return `${url}${seperator}width=${width}`;
  };

  const variants = dto.variants.nodes.map((node) => ({
    id: node.id,
    title: node.title,
    price: Number(node.price.amount),
    currencyCode: node.price.currencyCode,
    availableForSale: node.availableForSale,
    selectedOptions: Object.fromEntries(
      node.selectedOptions.map((option) => [option.name, option.value]),
    ),
    image: node.image
      ? {
          url: optimizeImageUrl(node.image.url),
          altText: node.image.altText || dto.title,
        }
      : null,
  }));

  const baseImages = (dto.images?.nodes ?? []).map((node) => ({
    url: optimizeImageUrl(node.url),
    altText: node.altText || dto.title,
  }));

  const variantImages = variants
    .map((variant) => variant.image)
    .filter((image): image is ProductImage => image !== null);

  const uniqueImages = Array.from(
    new Map(
      [...baseImages, ...variantImages].map((img) => [img.url, img]),
    ).values(),
  );

  const prices = variants.map((variant) => variant.price);

  return {
    id: dto.id,
    handle: dto.handle,
    title: dto.title,
    description: dto.description,
    category,
    featuredImage: dto.featuredImage
      ? {
          url: optimizeImageUrl(dto.featuredImage.url),
          altText: dto.featuredImage.altText || dto.title,
        }
      : null,
    images: uniqueImages.map((img) => ({
      url: optimizeImageUrl(img.url),
      altText: img.altText,
    })),
    colors: (colorOption?.values ?? []).map((name) => ({
      name,
      hex: mapColorNameToHex(name),
    })),
    sizes: sizeOption?.values ?? [],
    variants,
    specs: {
      vendor: dto.vendor,
      productType: dto.productType,
      tags: dto.tags,
      descriptionHtml: dto.descriptionHtml,
    },
    minPrice: prices.length > 0 ? Math.min(...prices) : 0,
    currencyCode: variants[0]?.currencyCode ?? "EUR",
    availableForSale: dto.availableForSale,
  };
};
