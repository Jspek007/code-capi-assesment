import { createGraphQLClient } from "../../graphql/client";
import {
  CommerceProvider,
  getProductByHandleResponse,
  getProductsResponse,
} from "../types";
import { Product } from "@/src/types/commerce";
import { GET_PRODUCT_BY_HANDLE_QUERY, GET_PRODUCT_QUERY } from "./queries";
import { mapProduct } from "./mapper";

export const createMockShopProvider = (
  endpoint = "https://mock.shop/api",
): CommerceProvider => {
  const client = createGraphQLClient({
    endpoint,
    defaultHeaders: {
      "X-Shopify-Storefront-Access-Token": "public",
    },
  });

  const getProducts = async (): Promise<Product[]> => {
    const data = await client.request<getProductsResponse>({
      query: GET_PRODUCT_QUERY,
      tags: ["products"],
    });

    return data.products.nodes.map((node) => mapProduct(node));
  };

  const getProductByHandle = async (
    handle: string,
  ): Promise<Product | null> => {
    const data = await client.request<getProductByHandleResponse>({
      query: GET_PRODUCT_BY_HANDLE_QUERY,
      variables: { handle },
      tags: [`product:${handle}`],
    });

    return data.product ? mapProduct(data.product) : null;
  };

  return {
    name: "Mockshop GraphQL",
    getProducts,
    getProductByHandle,
  };
};
