/**
 * @generated SignedSource<<157c9d6d1dca9183588b8314952f561c>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type UserRole = "Admin" | "Analyst" | "Viewer" | "%future added value";
export type LoginInput = {
  email: string;
  password: string;
};
export type authSliceLoginMutation$variables = {
  input: LoginInput;
};
export type authSliceLoginMutation$data = {
  readonly login: {
    readonly accessToken: string;
    readonly user: {
      readonly avatarUrl: string | null;
      readonly email: string;
      readonly firstName: string | null;
      readonly id: string;
      readonly jobTitle: string | null;
      readonly lastName: string | null;
      readonly permissions: ReadonlyArray<string>;
      readonly role: UserRole;
      readonly roleDetails: {
        readonly description: string | null;
        readonly name: UserRole;
        readonly permissions: ReadonlyArray<string>;
      } | null;
    };
  };
};
export type authSliceLoginMutation = {
  response: authSliceLoginMutation$data;
  variables: authSliceLoginMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "permissions",
  "storageKey": null
},
v2 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "AuthPayload",
    "kind": "LinkedField",
    "name": "login",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "accessToken",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "concreteType": "User",
        "kind": "LinkedField",
        "name": "user",
        "plural": false,
        "selections": [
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
            "name": "lastName",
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
            "name": "avatarUrl",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "role",
            "storageKey": null
          },
          (v1/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Role",
            "kind": "LinkedField",
            "name": "roleDetails",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "name",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "description",
                "storageKey": null
              },
              (v1/*: any*/)
            ],
            "storageKey": null
          }
        ],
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
    "name": "authSliceLoginMutation",
    "selections": (v2/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "authSliceLoginMutation",
    "selections": (v2/*: any*/)
  },
  "params": {
    "cacheID": "99f118c6a0c534b421194371546bd803",
    "id": null,
    "metadata": {},
    "name": "authSliceLoginMutation",
    "operationKind": "mutation",
    "text": "mutation authSliceLoginMutation(\n  $input: LoginInput!\n) {\n  login(input: $input) {\n    accessToken\n    user {\n      id\n      email\n      firstName\n      lastName\n      jobTitle\n      avatarUrl\n      role\n      permissions\n      roleDetails {\n        name\n        description\n        permissions\n      }\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "b0229602cf99c438dccc063d902a679c";

export default node;
