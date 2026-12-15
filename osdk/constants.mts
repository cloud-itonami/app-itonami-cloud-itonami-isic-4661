export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4661" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-466-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fuelwholesaledepotoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4661" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fuel Depot Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for ISIC Rev.4 4661 fuel-wholesale-depot back-office operations coordination covering receipt, dispatch, inventory, scheduling, safety flagging, and supplier procurement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fuel-wholesale-depot-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FuelShipmentRecord": "entityId",
  "TankerDeliverySchedule": "entityId",
  "DepotInventoryLevel": "entityId",
  "SafetyConcernFlag": "entityId",
  "SupplierProcurementOrder": "entityId",
  "DepotOperatingPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-shipment-record": {
    "objectType": "FuelShipmentRecord",
    "primaryKey": "entityId"
  },
  "schedule-tanker-delivery": {
    "objectType": "TankerDeliverySchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "place-procurement-order": {
    "objectType": "SupplierProcurementOrder",
    "primaryKey": "entityId"
  },
  "transition-depot-phase": {
    "objectType": "DepotOperatingPhase",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
