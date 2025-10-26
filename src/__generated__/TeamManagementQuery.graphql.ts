/**
 * @generated SignedSource<<f7e09496ae6de12a6950c3eac4d145a7>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type UserRole = "Admin" | "Analyst" | "Viewer" | "%future added value";
export type TeamManagementQuery$variables = {};
export type TeamManagementQuery$data = {
  readonly roles: ReadonlyArray<{
    readonly createdAt: any;
    readonly description: string | null;
    readonly name: UserRole;
    readonly permissions: ReadonlyArray<string>;
    readonly updatedAt: any;
  }>;
  readonly users: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly avatarUrl: string | null;
        readonly createdAt: any;
        readonly email: string;
        readonly firstName: string | null;
        readonly id: string;
        readonly isActive: boolean;
        readonly jobTitle: string | null;
        readonly lastName: string | null;
        readonly role: UserRole;
        readonly updatedAt: any;
      };
    }>;
  };
};
export type TeamManagementQuery = {
  response: TeamManagementQuery$data;
  variables: TeamManagementQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "createdAt",
  "storageKey": null
},
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "updatedAt",
  "storageKey": null
},
v2 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "UserConnection",
    "kind": "LinkedField",
    "name": "users",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "UserEdge",
        "kind": "LinkedField",
        "name": "edges",
        "plural": true,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "User",
            "kind": "LinkedField",
            "name": "node",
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
                "name": "email",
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
                "name": "jobTitle",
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
                "name": "avatarUrl",
                "storageKey": null
              },
              (v0/*: any*/),
              (v1/*: any*/)
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ],
    "storageKey": null
  },
  {
    "alias": null,
    "args": null,
    "concreteType": "Role",
    "kind": "LinkedField",
    "name": "roles",
    "plural": true,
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
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "permissions",
        "storageKey": null
      },
      (v0/*: any*/),
      (v1/*: any*/)
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "TeamManagementQuery",
    "selections": (v2/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "TeamManagementQuery",
    "selections": (v2/*: any*/)
  },
  "params": {
    "cacheID": "6e0e40a73a09f187d9faf9aeaefa9b93",
    "id": null,
    "metadata": {},
    "name": "TeamManagementQuery",
    "operationKind": "query",
    "text": "query TeamManagementQuery {\n  users {\n    edges {\n      node {\n        id\n        firstName\n        lastName\n        email\n        role\n        jobTitle\n        isActive\n        avatarUrl\n        createdAt\n        updatedAt\n      }\n    }\n  }\n  roles {\n    name\n    description\n    permissions\n    createdAt\n    updatedAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "3736a65953e6e361ac6a089dc290d04b";

export default node;
