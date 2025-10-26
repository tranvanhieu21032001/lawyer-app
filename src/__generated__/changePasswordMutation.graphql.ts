/**
 * @generated SignedSource<<a627f585160ec2e3123350b613755899>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
};
export type changePasswordMutation$variables = {
  input: ChangePasswordInput;
};
export type changePasswordMutation$data = {
  readonly changePassword: boolean;
};
export type changePasswordMutation = {
  response: changePasswordMutation$data;
  variables: changePasswordMutation$variables;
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
    "kind": "ScalarField",
    "name": "changePassword",
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "changePasswordMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "changePasswordMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "0c64e3baaff6fc6248dec8baa17a19e2",
    "id": null,
    "metadata": {},
    "name": "changePasswordMutation",
    "operationKind": "mutation",
    "text": "mutation changePasswordMutation(\n  $input: ChangePasswordInput!\n) {\n  changePassword(input: $input)\n}\n"
  }
};
})();

(node as any).hash = "97a654120b4af59f64ebd0e61ddc4ee0";

export default node;
