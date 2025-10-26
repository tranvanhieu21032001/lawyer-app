import { graphql } from "react-relay";
import relayEnvironment from "../../../lib/relay/environment";
import { commitMutationPromise } from "../../../lib/relay/commitMutation";
import type { updateProfileMutation } from "../../../__generated__/updateProfileMutation.graphql";

const UPDATE_PROFILE_MUTATION = graphql`
  mutation updateProfileMutation($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      avatarUrl
      bio
      createdAt
      email
      firstName
      id
      isActive
      jobTitle
      lastName
      permissions
      role
      updatedAt
    }
  }
`;

export async function commitUpdateProfile(
  input: updateProfileMutation['variables']['input']
) {
  const response = await commitMutationPromise<updateProfileMutation["response"]>(
    relayEnvironment,
    {
      mutation: UPDATE_PROFILE_MUTATION,
      variables: { input }
    }
  );

  return response.updateProfile;
}
