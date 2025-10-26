import { Environment, Network, RecordSource, Store } from 'relay-runtime';
import type { GraphQLResponse } from '../graphql/client';

const GRAPHQL_ENDPOINT =
  import.meta.env.VITE_GRAPHQL_ENDPOINT ?? 'http://localhost:3000/graphql';

type AccessTokenResolver = () => string | null | undefined;
type UnauthorizedCallback = () => void;

let resolveAccessToken: AccessTokenResolver | undefined;
let handleUnauthorized: UnauthorizedCallback | undefined;

export const configureRelayEnvironment = (options: {
  getAccessToken: AccessTokenResolver;
  onUnauthorized: UnauthorizedCallback;
}) => {
  resolveAccessToken = options.getAccessToken;
  handleUnauthorized = options.onUnauthorized;
};

async function fetchGraphQL(params: { text?: string | null }, variables: Record<string, unknown>) {
  if (!params.text) {
    throw new Error('GraphQL request missing operation text');
  }

  const accessToken = resolveAccessToken?.() ?? null;

  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
    },
    body: JSON.stringify({
      query: params.text,
      variables
    })
  });

  if (response.status === 401 || response.status === 403) {
    handleUnauthorized?.();
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`GraphQL request failed (${response.status})`);
  }

  const json = (await response.json()) as GraphQLResponse<unknown>;

  const unauthorizedError = json.errors?.find((error) =>
    (error.message ?? '').toLowerCase().includes('unauthorized')
  );

  if (unauthorizedError) {
    handleUnauthorized?.();
    throw new Error(unauthorizedError.message || 'Unauthorized');
  }

  return json;
}

const relayEnvironment = new Environment({
  network: Network.create(fetchGraphQL),
  store: new Store(new RecordSource())
});

export default relayEnvironment;
