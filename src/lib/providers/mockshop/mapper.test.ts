import { productDto } from "../types";
import { mapProduct } from "./mapper";
import { Product } from "@/src/types/commerce";

describe("mapProduct", () => {
  it("maps a product from the provider format to the internal format", () => {
    const providerProduct = {
      id: "product-1",
      handle: "product-handle",
      title: "Product Title",
      description: "Product Description",
      availableForSale: true,
      featuredImage: null,
      descriptionHtml: "Product Description",
      vendor: "Example Vendor",
      productType: "Apparel",
      tags: ["cotton"],
      images: {
        nodes: [
          { url: "/image1.jpg", altText: "Image 1" },
          { url: "/image2.jpg", altText: "Image 2" },
        ],
      },
      variants: {
        nodes: [
          {
            id: "variant-1",
            title: "Red / S",
            availableForSale: true,
            price: { amount: "10", currencyCode: "USD" },
            selectedOptions: [
              { name: "color", value: "Red" },
              { name: "size", value: "S" },
            ],
            image: null,
          },
          {
            id: "variant-2",
            title: "Blue / M",
            availableForSale: true,
            price: { amount: "10", currencyCode: "USD" },
            selectedOptions: [
              { name: "color", value: "Blue" },
              { name: "size", value: "M" },
            ],
            image: null,
          },
        ],
      },
      options: [
        { name: "Color", values: ["Red", "Blue"] },
        { name: "Size", values: ["S", "M"] },
      ],
    } as unknown as productDto;

    const expectedProduct = {
      id: "product-1",
      handle: "product-handle",
      title: "Product Title",
      description: "Product Description",
      category: "Apparel",
      featuredImage: null,
      images: [
        { url: "/image1.jpg", altText: "Image 1" },
        { url: "/image2.jpg", altText: "Image 2" },
      ],
      variants: [
        {
          id: "variant-1",
          title: "Red / S",
          price: 10,
          currencyCode: "USD",
          availableForSale: true,
          selectedOptions: { color: "Red", size: "S" },
          image: null,
        },
        {
          id: "variant-2",
          title: "Blue / M",
          price: 10,
          currencyCode: "USD",
          availableForSale: true,
          selectedOptions: { color: "Blue", size: "M" },
          image: null,
        },
      ],
    } as unknown as Product;

    const mappedProduct = mapProduct(providerProduct);

    expect(mappedProduct).toMatchObject(expectedProduct);
  });
});
