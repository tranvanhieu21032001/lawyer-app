import { graphql } from "react-relay";
import relayEnvironment from "../../../lib/relay/environment";
import { commitMutationPromise } from "../../../lib/relay/commitMutation";
import type { changePasswordMutation } from "../../../__generated__/changePasswordMutation.graphql";

const CHANGE_PASSWORD_MUTATION = graphql`
  mutation changePasswordMutation($input: ChangePasswordInput!) {
    changePassword(input: $input)
  }
`;

export async function commitChangePassword(
  input: changePasswordMutation["variables"]["input"]
) {
  const response = await commitMutationPromise<changePasswordMutation["response"]>(
    relayEnvironment,
    {
      mutation: CHANGE_PASSWORD_MUTATION,
      variables: { input },
    }
  );

  return response.changePassword;
}
