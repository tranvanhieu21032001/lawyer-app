export class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export type GraphQLRequestOptions<TVariables = Record<string, unknown>> = {
  query: string;
  variables?: TVariables;
  endpoint: string;
  accessToken?: string | null;
  signal?: AbortSignal;
};

export type GraphQLResponse<TData> = {
  data?: TData;
  errors?: Array<{ message: string }>;
};

export async function graphqlRequest<TData, TVariables = Record<string, unknown>>({
  query,
  variables,
  endpoint,
  accessToken,
  signal
}: GraphQLRequestOptions<TVariables>): Promise<TData> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
    },
    body: JSON.stringify({ query, variables }),
    signal
  });

  if (response.status === 401 || response.status === 403) {
    throw new UnauthorizedError();
  }

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const result = (await response.json()) as GraphQLResponse<TData>;

  if (result.errors?.length) {
    const unauthorizedError = result.errors.find((error) =>
      (error.message ?? '').toLowerCase().includes('unauthorized')
    );
    if (unauthorizedError) {
      throw new UnauthorizedError(unauthorizedError.message);
    }

    throw new Error(result.errors[0]?.message ?? 'GraphQL request failed');
  }

  if (!result.data) {
    throw new Error('GraphQL response does not contain data');
  }

  return result.data;
}
