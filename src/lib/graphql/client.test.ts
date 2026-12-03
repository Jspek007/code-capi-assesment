import { createGraphQLClient } from "./client";

describe("createGraphQLClient", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends GraphQL requests to the configured endpoint", async () => {
    const endpoint = "https://example.com/graphql";
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { product: "slides" } }), {
        status: 200,
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const client = createGraphQLClient({ endpoint });

    await expect(
      client.request<{ product: string }>({ query: "query { product }" }),
    ).resolves.toEqual({ product: "slides" });
    expect(fetchMock).toHaveBeenCalledWith(
      endpoint,
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("throws when the GraphQL response contains errors", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ errors: [{ message: "Product not found" }] }), {
        status: 200,
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const client = createGraphQLClient({
      endpoint: "https://example.com/graphql",
    });

    await expect(
      client.request({ query: "query { product }" }),
    ).rejects.toThrow("Product not found");
  });
});
