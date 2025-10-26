/**
 * @generated SignedSource<<7de60c633c703b16724f5e2d8cf4790c>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type UserRole = "Admin" | "Analyst" | "Viewer" | "%future added value";
export type UpdateProfileInput = {
  avatarUrl?: string | null;
  bio?: string | null;
  email?: string | null;
  firstName?: string | null;
  jobTitle?: string | null;
  lastName?: string | null;
};
export type updateProfileMutation$variables = {
  input: UpdateProfileInput;
};
export type updateProfileMutation$data = {
  readonly updateProfile: {
    readonly avatarUrl: string | null;
    readonly bio: string | null;
    readonly createdAt: any;
    readonly email: string;
    readonly firstName: string | null;
    readonly id: string;
    readonly isActive: boolean;
    readonly jobTitle: string | null;
    readonly lastName: string | null;
    readonly permissions: ReadonlyArray<string>;
    readonly role: UserRole;
    readonly updatedAt: any;
  };
};
export type updateProfileMutation = {
  response: updateProfileMutation$data;
  variables: updateProfileMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "User",
    "kind": "LinkedField",
    "name": "updateProfile",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "avatarUrl",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "bio",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "createdAt",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "email",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "firstName",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "isActive",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "jobTitle",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "lastName",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "permissions",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "role",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "updatedAt",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "updateProfileMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "updateProfileMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "f9c3b59443d377cf1d72151bf2a673ea",
    "id": null,
    "metadata": {},
    "name": "updateProfileMutation",
    "operationKind": "mutation",
    "text": "mutation updateProfileMutation(\n  $input: UpdateProfileInput!\n) {\n  updateProfile(input: $input) {\n    avatarUrl\n    bio\n    createdAt\n    email\n    firstName\n    id\n    isActive\n    jobTitle\n    lastName\n    permissions\n    role\n    updatedAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "d784fe4cb244d3230d5dfb8372eb000f";

export default node;
