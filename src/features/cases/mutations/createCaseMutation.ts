import { graphql } from "react-relay";
import { ConnectionHandler } from "relay-runtime";
import relayEnvironment from "../../../lib/relay/environment";
import { commitMutationPromise } from "../../../lib/relay/commitMutation";
import type { createCaseMutation } from "../../../__generated__/createCaseMutation.graphql";

const CREATE_CASE_MUTATION = graphql`
  mutation createCaseMutation($input: CreateCaseInput!) {
    createCase(input: $input) {
      id
      name
      caseCode
      client {
        id
        name
      }
      opposingParty
      filingDate
      status
      createdAt
      updatedAt
    }
  }
`;

export async function commitCreateCase(
  input: createCaseMutation["variables"]["input"],
  search: string
) {
  const trimmedSearch = search.trim() || null;

  const response = await commitMutationPromise<createCaseMutation["response"]>(
    relayEnvironment,
    {
      mutation: CREATE_CASE_MUTATION,
      variables: {
        input,
      },
      updater: (store) => {
        const created = store.getRootField("createCase");

        if (!created) {
          return;
        }

        const root = store.getRoot();
        const connection = ConnectionHandler.getConnection(
          root,
          "CasesPage_cases",
          {
            search: trimmedSearch,
          }
        );

        if (!connection) {
          return;
        }

        const edge = ConnectionHandler.createEdge(
          store,
          connection,
          created,
          "CaseEdge"
        );
        ConnectionHandler.insertEdgeBefore(connection, edge);
      },
    }
  );

  return response.createCase;
}
