/**
 * @generated SignedSource<<1e4110099925c27385ff0ac19c815215>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type UserRole = "Admin" | "Analyst" | "Viewer" | "%future added value";
export type TopBarUserQuery$variables = {};
export type TopBarUserQuery$data = {
  readonly me: {
    readonly avatarUrl: string | null;
    readonly email: string;
    readonly firstName: string | null;
    readonly id: string;
    readonly lastName: string | null;
    readonly role: UserRole;
  };
};
export type TopBarUserQuery = {
  response: TopBarUserQuery$data;
  variables: TopBarUserQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "User",
    "kind": "LinkedField",
    "name": "me",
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
        "name": "avatarUrl",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "role",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "TopBarUserQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "TopBarUserQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "18eac231c23c1df09ac812a0d4167a92",
    "id": null,
    "metadata": {},
    "name": "TopBarUserQuery",
    "operationKind": "query",
    "text": "query TopBarUserQuery {\n  me {\n    id\n    firstName\n    lastName\n    email\n    avatarUrl\n    role\n  }\n}\n"
  }
};
})();

(node as any).hash = "5fb74a3dbe8e58b819c7a85d067bcedd";

export default node;
