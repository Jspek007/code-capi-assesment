export class GraphQLClientError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly graphQLErrors?: Array<{ message: string }>,
  ) {
    super(message);
    this.name = "GraphQLClientError";
  }
}

export interface GraphQLRequestOptions<TVariables> {
  query: string;
  variables?: TVariables;
  revalidate?: number;
  tags?: string[];
  headers?: Record<string, string>;
  timeoutMs?: number;
}

interface GraphQLResponse<TData> {
  data?: TData;
  errors?: Array<{ message: string }>;
}

export interface GraphQLClientConfig {
  endpoint: string;
  defaultHeaders?: Record<string, string>;
  defaultTimeoutMs?: number;
}

export const createGraphQLClient = ({
  endpoint,
  defaultHeaders = {},
  defaultTimeoutMs = 8000,
}: GraphQLClientConfig) => {
  async function request<TData, TVariables = Record<string, unknown>>(
    options: GraphQLRequestOptions<TVariables>,
  ): Promise<TData> {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...defaultHeaders,
        ...options.headers,
      },
      body: JSON.stringify({
        query: options.query,
        variables: options.variables,
      }),
      signal: AbortSignal.timeout(options.timeoutMs ?? defaultTimeoutMs),
      next: {
        revalidate: options.revalidate ?? 300,
        tags: options.tags,
      },
    });

    if (!response.ok) {
      throw new GraphQLClientError(
        `GraphQL HTTP error: ${response.status} ${response.statusText}`,
      );
    }

    const jsonResponse: GraphQLResponse<TData> = await response.json();

    if (jsonResponse.errors?.length) {
      throw new GraphQLClientError(
        jsonResponse.errors.map((error) => error.message).join(", "),
        response.status,
        jsonResponse.errors,
      );
    }

    if (!jsonResponse.data) {
      throw new GraphQLClientError(
        "GraphQL response returned no data",
        response.status,
      );
    }

    return jsonResponse.data;
  }

  return { request };
};

export type GraphQLClient = ReturnType<typeof createGraphQLClient>;
