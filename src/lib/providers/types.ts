import { Product } from "@/src/types/commerce";

export interface CommerceProvider {
  readonly name: string;
  getProducts(): Promise<Product[]>;
  getProductByHandle(handle: string): Promise<Product | null>;
}

export interface imageDto {
  url: string;
  altText: string | null;
}

export interface moneyDto {
  amount: string;
  currencyCode: string;
}

export interface selectedOptionDto {
  name: string;
  value: string;
}

export interface variantDto {
  id: string;
  title: string;
  availableForSale: boolean;
  price: moneyDto;
  selectedOptions: selectedOptionDto[];
  image: imageDto | null;
}

export interface productOptionDto {
  name: string;
  values: string[];
}

export interface productDto {
  id: string;
  handle: string;
  title: string;
  description: string;
  availableForSale: boolean;
  featuredImage: imageDto | null;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  images: {
    nodes: imageDto[];
  };
  options: productOptionDto[];
  variants: {
    nodes: variantDto[];
  };
}

export interface getProductsResponse {
  products: {
    nodes: productDto[];
  };
}

export interface getProductByHandleResponse {
  product: productDto | null;
}
