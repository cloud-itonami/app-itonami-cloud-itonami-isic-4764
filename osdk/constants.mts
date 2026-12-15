export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4764" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-476-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toygameretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4764" as const;
export const ONTOLOGY_DISPLAY_NAME = "ToyGameRetailAdvisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4764 retail operations covering sales transactions, inventory, vendor supply coordination, floor-staff scheduling, and product-safety-concern flagging for specialized games and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/toy-game-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "InventoryItem": "entityId",
  "VendorOrder": "entityId",
  "FloorStaffAssignment": "entityId",
  "SafetyConcernFlag": "entityId",
  "StoreOperationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "place-vendor-order": {
    "objectType": "VendorOrder",
    "primaryKey": "entityId"
  },
  "assign-floor-staff": {
    "objectType": "FloorStaffAssignment",
    "primaryKey": "entityId"
  },
  "advance-operation-phase": {
    "objectType": "StoreOperationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
