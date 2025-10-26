/**
 * @generated SignedSource<<44649abbf2c5bb4efea65a7a9ec1b661>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type ClientStatus = "Active" | "Completed" | "Pending" | "%future added value";
export type CreateClientInput = {
  address?: string | null;
  email?: string | null;
  name: string;
  phone?: string | null;
  status?: ClientStatus | null;
};
export type createClientMutation$variables = {
  input: CreateClientInput;
};
export type createClientMutation$data = {
  readonly createClient: {
    readonly address: string | null;
    readonly createdAt: any;
    readonly email: string | null;
    readonly id: string;
    readonly name: string;
    readonly phone: string | null;
    readonly status: ClientStatus;
    readonly updatedAt: any;
  };
};
export type createClientMutation = {
  response: createClientMutation$data;
  variables: createClientMutation$variables;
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
    "concreteType": "Client",
    "kind": "LinkedField",
    "name": "createClient",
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
        "name": "name",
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
        "name": "phone",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "address",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "status",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "updatedAt",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "createdAt",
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
    "name": "createClientMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "createClientMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "0f81c3fc6da43b24517ac92acd6f3314",
    "id": null,
    "metadata": {},
    "name": "createClientMutation",
    "operationKind": "mutation",
    "text": "mutation createClientMutation(\n  $input: CreateClientInput!\n) {\n  createClient(input: $input) {\n    id\n    name\n    email\n    phone\n    address\n    status\n    updatedAt\n    createdAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "a63725005e03981075673e99406abf86";

export default node;
