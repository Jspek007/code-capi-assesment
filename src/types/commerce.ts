export interface ProductImage {
  url: string;
  altText: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  currencyCode: string;
  availableForSale: boolean;
  selectedOptions: Record<string, string>;
  image: ProductImage | null;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  category: string;
  featuredImage: ProductImage | null;
  images: ProductImage[];
  colors: ColorOption[];
  sizes: string[];
  variants: ProductVariant[];
  specs: {
    vendor: string;
    productType: string;
    tags: string[];
    descriptionHtml: string;
  };
  minPrice: number;
  currencyCode: string;
  availableForSale: boolean;
}
