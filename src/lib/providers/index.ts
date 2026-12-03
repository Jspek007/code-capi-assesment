import { createMockShopProvider } from "./mockshop/mockShopProvider";
import { CommerceProvider } from "./types";

const endpoint =
  process.env.COMMERCE_GRAPHQL_ENDPOINT ?? "https://mock.shop/api";

export const commerceProvider: CommerceProvider =
  createMockShopProvider(endpoint);
