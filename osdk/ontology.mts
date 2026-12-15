import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4764 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A logged sales or return transaction at the games/toys store counter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionType: str(),
    totalAmount: dbl(),
    occurredAt: ts(),
    isReversed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A stock-keeping unit tracked in the store's toy/game merchandise inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorOrder = defineObject({
  apiName: "VendorOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered toy/game merchandise vendor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    orderAmount: dbl(),
    placedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffAssignment = defineObject({
  apiName: "FloorStaffAssignment",
  displayName: "Floor Staff Assignment",
  pluralDisplayName: "Floor Staff Assignments",
  description: "A scheduling record assigning a staff member to a shift on the store floor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Product Safety Concern Flag",
  pluralDisplayName: "Product Safety Concern Flags",
  description: "A flagged product-safety concern raised for a specific toy or game item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: int(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoreOperationPhase = defineObject({
  apiName: "StoreOperationPhase",
  displayName: "Store Operation Phase",
  pluralDisplayName: "Store Operation Phases",
  description: "A phase in the toy-game retail operations lifecycle managed by the governor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    isTerminal: bool(),
    superstepCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionForItem = defineLink({
  apiName: "transactionForItem",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "relatedTransactions",
      displayName: "relatedTransactions",
      pluralDisplayName: "relatedTransactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderForItem = defineLink({
  apiName: "orderForItem",
  one: {
    object: objVendorOrder,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "orderedItems",
      displayName: "orderedItems",
      pluralDisplayName: "orderedItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyFlagForItem = defineLink({
  apiName: "safetyFlagForItem",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffAssignedToPhase = defineLink({
  apiName: "staffAssignedToPhase",
  one: {
    object: objFloorStaffAssignment,
    metadata: {
      apiName: "storeOperationPhase",
      displayName: "storeOperationPhase",
      pluralDisplayName: "storeOperationPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoreOperationPhase,
    metadata: {
      apiName: "staffAssignments",
      displayName: "staffAssignments",
      pluralDisplayName: "staffAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsTransaction = defineLink({
  apiName: "phaseContainsTransaction",
  one: {
    object: objStoreOperationPhase,
    metadata: {
      apiName: "retailTransaction",
      displayName: "retailTransaction",
      pluralDisplayName: "retailTransaction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "phaseTransactions",
      displayName: "phaseTransactions",
      pluralDisplayName: "phaseTransactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRetailTransaction = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-transaction",
  displayName: "Log Retail Transaction",
  description: "Records a new sale or return transaction in the store ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionType: reqStr(),
    totalAmount: reqDbl(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Product Safety Concern",
  description: "Raises a new product-safety concern flag against an inventory item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorOrder = defineCreateObjectAction({
  objectType: objVendorOrder,
  apiName: "place-vendor-order",
  displayName: "Place Vendor Supply Order",
  description: "Creates a new purchase order with a registered toy/game merchandise vendor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    orderAmount: reqDbl(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFloorStaff = defineCreateObjectAction({
  objectType: objFloorStaffAssignment,
  apiName: "assign-floor-staff",
  displayName: "Assign Floor Staff",
  description: "Schedules a staff member to a store-floor shift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOperationPhase = defineCreateObjectAction({
  objectType: objStoreOperationPhase,
  apiName: "advance-operation-phase",
  displayName: "Advance Operation Phase",
  description: "Transitions the store operations lifecycle to the next phase via the governor superstep loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
