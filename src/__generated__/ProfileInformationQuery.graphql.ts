/**
 * @generated SignedSource<<b5d2aa3df1eccf62a9e96b0508c07334>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type ProfileInformationQuery$variables = {};
export type ProfileInformationQuery$data = {
  readonly me: {
    readonly avatarUrl: string | null;
    readonly bio: string | null;
    readonly email: string;
    readonly firstName: string | null;
    readonly id: string;
    readonly jobTitle: string | null;
    readonly lastName: string | null;
  };
};
export type ProfileInformationQuery = {
  response: ProfileInformationQuery$data;
  variables: ProfileInformationQuery$variables;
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
        "name": "jobTitle",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "lastName",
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
    "name": "ProfileInformationQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "ProfileInformationQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "d21adfc93168e1e09b3e26240f1c98cf",
    "id": null,
    "metadata": {},
    "name": "ProfileInformationQuery",
    "operationKind": "query",
    "text": "query ProfileInformationQuery {\n  me {\n    id\n    avatarUrl\n    bio\n    email\n    firstName\n    jobTitle\n    lastName\n  }\n}\n"
  }
};
})();

(node as any).hash = "a17938d130f7638253f77fa1de2a10a3";

export default node;
