/**
 * @generated SignedSource<<8d7835ac53efa5b1496ca9a2b8f4c5aa>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type CaseStatus = "Completed" | "InProgress" | "IssuesDetected" | "Pending" | "%future added value";
export type CreateCaseInput = {
  caseCode: string;
  clientId?: string | null;
  clientName?: string | null;
  documentIds?: ReadonlyArray<string> | null;
  filingDate: string;
  jurisdiction: string;
  name: string;
  notes?: string | null;
  opposingParty: string;
  status?: CaseStatus | null;
};
export type createCaseMutation$variables = {
  input: CreateCaseInput;
};
export type createCaseMutation$data = {
  readonly createCase: {
    readonly caseCode: string;
    readonly client: {
      readonly id: string;
      readonly name: string;
    } | null;
    readonly createdAt: any;
    readonly filingDate: any;
    readonly id: string;
    readonly name: string;
    readonly opposingParty: string;
    readonly status: CaseStatus;
    readonly updatedAt: any;
  };
};
export type createCaseMutation = {
  response: createCaseMutation$data;
  variables: createCaseMutation$variables;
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
  "name": "id",
  "storageKey": null
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v3 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "Case",
    "kind": "LinkedField",
    "name": "createCase",
    "plural": false,
    "selections": [
      (v1/*: any*/),
      (v2/*: any*/),
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "caseCode",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "concreteType": "Client",
        "kind": "LinkedField",
        "name": "client",
        "plural": false,
        "selections": [
          (v1/*: any*/),
          (v2/*: any*/)
        ],
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "opposingParty",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "filingDate",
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
        "name": "createdAt",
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
    "name": "createCaseMutation",
    "selections": (v3/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "createCaseMutation",
    "selections": (v3/*: any*/)
  },
  "params": {
    "cacheID": "7325093d88d0d32478fd0a26c3b7d8cc",
    "id": null,
    "metadata": {},
    "name": "createCaseMutation",
    "operationKind": "mutation",
    "text": "mutation createCaseMutation(\n  $input: CreateCaseInput!\n) {\n  createCase(input: $input) {\n    id\n    name\n    caseCode\n    client {\n      id\n      name\n    }\n    opposingParty\n    filingDate\n    status\n    createdAt\n    updatedAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "b9de01c42b4c603a143323821bb31140";

export default node;
