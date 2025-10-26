import { graphql } from 'react-relay';
import { ConnectionHandler } from 'relay-runtime';
import relayEnvironment from '../../../lib/relay/environment';
import { commitMutationPromise } from '../../../lib/relay/commitMutation';
import type { createClientMutation } from '../../../__generated__/createClientMutation.graphql';

const CREATE_CLIENT_MUTATION = graphql`
  mutation createClientMutation($input: CreateClientInput!) {
    createClient(input: $input) {
      id
      name
      email
      phone
      address
      status
      updatedAt
      createdAt
    }
  }
`;

export async function commitCreateClient(
  input: createClientMutation['variables']['input'],
  search: string
) {
  const trimmedSearch = search.trim() || null;

  const response = await commitMutationPromise<createClientMutation['response']>(
    relayEnvironment,
    {
      mutation: CREATE_CLIENT_MUTATION,
      variables: {
        input
      },
      updater: (store) => {
        const newClient = store.getRootField('createClient');
        if (!newClient) {
          return;
        }

        const root = store.getRoot();
        const connection = ConnectionHandler.getConnection(root, 'ClientsPage_clients', {
          search: trimmedSearch
        });

        if (!connection) {
          return;
        }

        const edge = ConnectionHandler.createEdge(
          store,
          connection,
          newClient,
          'ClientEdge'
        );

        ConnectionHandler.insertEdgeBefore(connection, edge);
      }
    }
  );

  return response.createClient;
}
