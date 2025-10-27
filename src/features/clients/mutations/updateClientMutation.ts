import { graphql } from 'react-relay';
import { ConnectionHandler } from 'relay-runtime';
import relayEnvironment from '../../../lib/relay/environment';
import { commitMutationPromise } from '../../../lib/relay/commitMutation';
import type { updateClientMutation } from '../../../__generated__/updateClientMutation.graphql';

const UPDATE_CLIENT_MUTATION = graphql`
  mutation updateClientMutation($input: UpdateClientInput!) {
    updateClient(input: $input) {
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

export async function commitUpdateClient(
  input: updateClientMutation['variables']['input'],
  search: string
) {
  const trimmedSearch = search.trim() || null;

  const response = await commitMutationPromise<updateClientMutation['response']>(
    relayEnvironment,
    {
      mutation: UPDATE_CLIENT_MUTATION,
      variables: {
        input
      },
      updater: (store) => {
        const updatedClient = store.getRootField('updateClient');
        if (!updatedClient) return;

        // Tìm node hiện có trong store theo id
        const clientId = updatedClient.getValue('id') as string;
        const existingNode = store.get(clientId);

        if (existingNode) {
          // ✅ Cập nhật từng field để trigger re-render trong Relay
          const fields = [
            'name',
            'email',
            'phone',
            'address',
            'status',
            'updatedAt',
            'createdAt'
          ];

          for (const field of fields) {
            const value = updatedClient.getValue(field);
            if (value !== undefined) {
              existingNode.setValue(value, field);
            }
          }
        } else {
          // Trong trường hợp node chưa có (hiếm khi xảy ra), thêm mới vào connection
          const root = store.getRoot();
          const connection = ConnectionHandler.getConnection(root, 'ClientsPage_clients', {
            search: trimmedSearch
          });

          if (connection) {
            const edge = ConnectionHandler.createEdge(
              store,
              connection,
              updatedClient,
              'ClientEdge'
            );
            ConnectionHandler.insertEdgeBefore(connection, edge);
          }
        }
      }
    }
  );

  return response.updateClient;
}
