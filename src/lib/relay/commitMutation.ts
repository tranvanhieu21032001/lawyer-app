import type { CommitMutationConfig, DeclarativeMutationConfig, Environment } from 'react-relay';
import { commitMutation } from 'react-relay';

type CommitConfig<T extends Record<string, unknown>> = CommitMutationConfig<T> & {
  configs?: DeclarativeMutationConfig[];
};

export function commitMutationPromise<T extends Record<string, unknown>>(
  environment: Environment,
  config: CommitConfig<T>
) {
  return new Promise<T>((resolve, reject) => {
    commitMutation(environment, {
      ...config,
      onCompleted: (response, errors) => {
        if (errors?.length) {
          reject(new Error(errors[0]?.message ?? 'Mutation failed'));
          return;
        }
        config.onCompleted?.(response, errors);
        resolve(response);
      },
      onError: (error) => {
        config.onError?.(error);
        reject(error);
      }
    });
  });
}
