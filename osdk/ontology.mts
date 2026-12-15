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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4661 under ADR-2608130100 and ADR-0093.",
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

export const objFuelShipmentRecord = defineObject({
  apiName: "FuelShipmentRecord",
  displayName: "Fuel Shipment Record",
  pluralDisplayName: "Fuel Shipment Records",
  description: "An append-only ledger entry documenting a fuel receipt or dispatch event at the depot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    volumeLitres: dbl(),
    direction: str(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTankerDeliverySchedule = defineObject({
  apiName: "TankerDeliverySchedule",
  displayName: "Tanker Delivery Schedule",
  pluralDisplayName: "Tanker Delivery Schedules",
  description: "A scheduled tanker-truck or pipeline delivery operation to or from the depot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    carrierId: str(),
    status: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepotInventoryLevel = defineObject({
  apiName: "DepotInventoryLevel",
  displayName: "Depot Inventory Level",
  pluralDisplayName: "Depot Inventory Levels",
  description: "A point-in-time snapshot of fuel inventory levels across storage tanks at the depot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tankId: str(),
    currentVolume: dbl(),
    capacityVolume: dbl(),
    snapshotAt: ts(),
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
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during depot operations requiring review or escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    description: str(),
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

export const objSupplierProcurementOrder = defineObject({
  apiName: "SupplierProcurementOrder",
  displayName: "Supplier Procurement Order",
  pluralDisplayName: "Supplier Procurement Orders",
  description: "A procurement order placed with a fuel supplier for depot restocking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierId: str(),
    orderedVolume: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepotOperatingPhase = defineObject({
  apiName: "DepotOperatingPhase",
  displayName: "Depot Operating Phase",
  pluralDisplayName: "Depot Operating Phases",
  description: "A phase in the depot's operational lifecycle managed by the Governor StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    isActive: bool(),
    governorNodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShipmentBelongsToPhase = defineLink({
  apiName: "shipmentBelongsToPhase",
  one: {
    object: objFuelShipmentRecord,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotOperatingPhase,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryScheduleForTank = defineLink({
  apiName: "deliveryScheduleForTank",
  one: {
    object: objTankerDeliverySchedule,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotInventoryLevel,
    metadata: {
      apiName: "tankLevel",
      displayName: "tankLevel",
      pluralDisplayName: "tankLevel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernRaisedDuringPhase = defineLink({
  apiName: "safetyConcernRaisedDuringPhase",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotOperatingPhase,
    metadata: {
      apiName: "phaseRef3",
      displayName: "phaseRef3",
      pluralDisplayName: "phaseRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementOrderFillsTank = defineLink({
  apiName: "procurementOrderFillsTank",
  one: {
    object: objSupplierProcurementOrder,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotInventoryLevel,
    metadata: {
      apiName: "tankLevelRef4",
      displayName: "tankLevelRef4",
      pluralDisplayName: "tankLevelRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryScheduleCarriesShipment = defineLink({
  apiName: "deliveryScheduleCarriesShipment",
  one: {
    object: objTankerDeliverySchedule,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelShipmentRecord,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogShipmentRecord = defineCreateObjectAction({
  objectType: objFuelShipmentRecord,
  apiName: "log-shipment-record",
  displayName: "Log Shipment Record",
  description: "Appends a new fuel receipt or dispatch record to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    volumeLitres: reqDbl(),
    direction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleTankerDelivery = defineCreateObjectAction({
  objectType: objTankerDeliverySchedule,
  apiName: "schedule-tanker-delivery",
  displayName: "Schedule Tanker Delivery",
  description: "Creates or updates a tanker-truck or pipeline delivery schedule entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    carrierId: reqStr(),
    status: reqStr(),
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
  displayName: "Flag Safety Concern",
  description: "Raises a new safety concern flag for review by the licensed operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceProcurementOrder = defineCreateObjectAction({
  objectType: objSupplierProcurementOrder,
  apiName: "place-procurement-order",
  displayName: "Place Procurement Order",
  description: "Initiates a new procurement order with a fuel supplier for depot restocking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierId: reqStr(),
    orderedVolume: reqDbl(),
    orderDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionDepotPhase = defineCreateObjectAction({
  objectType: objDepotOperatingPhase,
  apiName: "transition-depot-phase",
  displayName: "Transition Depot Phase",
  description: "Advances the depot to a new operating phase via the Governor StateGraph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a previously raised safety concern as resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
