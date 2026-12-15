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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5520 under ADR-2608130100 and ADR-0093.",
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

export const objSiteOccupancyRecord = defineObject({
  apiName: "SiteOccupancyRecord",
  displayName: "Site Occupancy Record",
  pluralDisplayName: "Site Occupancy Records",
  description: "A registered and verified record of a campsite or RV pitch being occupied by a guest party.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteId: str(),
    guestPartyId: str(),
    checkInTimestamp: ts(),
    checkOutTimestamp: ts(),
    isVerified: bool(),
    occupancyStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityMaintenanceSchedule = defineObject({
  apiName: "FacilityMaintenanceSchedule",
  displayName: "Facility Maintenance Schedule",
  pluralDisplayName: "Facility Maintenance Schedules",
  description: "A scheduled maintenance task for campground facilities such as restrooms, power hookups, or playground equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityId: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    isRecurring: bool(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyRestockOrder = defineObject({
  apiName: "SupplyRestockOrder",
  displayName: "Supply Restock Order",
  pluralDisplayName: "Supply Restock Orders",
  description: "An order to restock campground supplies such as firewood, propane, linens, or cleaning materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    supplyCategory: str(),
    quantityRequested: int(),
    quantityReceived: int(),
    orderTimestamp: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuestSafetyConcern = defineObject({
  apiName: "GuestSafetyConcern",
  displayName: "Guest Safety Concern",
  pluralDisplayName: "Guest Safety Concerns",
  description: "A flagged safety concern related to guest welfare, site conditions, or facility hazards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernId: str(),
    severityLevel: int(),
    reportedTimestamp: ts(),
    resolvedTimestamp: ts(),
    requiresEscalation: bool(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the campground governor after reviewing a proposal and advisor input.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    proposalId: str(),
    decisionOutcome: str(),
    decidedTimestamp: ts(),
    advisorConfidence: dbl(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A staged rollout phase (0 through 3) defining which operations are permitted at each maturity level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    allowedOperations: str(),
    isActive: bool(),
    activatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteOccupancyRecordBelongsToPhase = defineLink({
  apiName: "siteOccupancyRecordBelongsToPhase",
  one: {
    object: objSiteOccupancyRecord,
    metadata: {
      apiName: "occupancyRecords",
      displayName: "occupancyRecords",
      pluralDisplayName: "occupancyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuestSafetyConcernTriggeredGovernorDecision = defineLink({
  apiName: "guestSafetyConcernTriggeredGovernorDecision",
  one: {
    object: objGuestSafetyConcern,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "concern",
      displayName: "concern",
      pluralDisplayName: "concern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityMaintenanceScheduleAssignedToPhase = defineLink({
  apiName: "facilityMaintenanceScheduleAssignedToPhase",
  one: {
    object: objFacilityMaintenanceSchedule,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "phaseRef3",
      displayName: "phaseRef3",
      pluralDisplayName: "phaseRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyRestockOrderReviewedByGovernorDecision = defineLink({
  apiName: "supplyRestockOrderReviewedByGovernorDecision",
  one: {
    object: objSupplyRestockOrder,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuestSafetyConcernLinkedToSiteOccupancyRecord = defineLink({
  apiName: "guestSafetyConcernLinkedToSiteOccupancyRecord",
  one: {
    object: objGuestSafetyConcern,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteOccupancyRecord,
    metadata: {
      apiName: "occupancyRecord",
      displayName: "occupancyRecord",
      pluralDisplayName: "occupancyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSiteOccupancyRecord = defineCreateObjectAction({
  objectType: objSiteOccupancyRecord,
  apiName: "log-site-occupancy-record",
  displayName: "Log Site Occupancy Record",
  description: "Create a new site occupancy record for a guest party at a specific site. Only permitted during Phase 1 and above.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteId: reqStr(),
    guestPartyId: reqStr(),
    checkInTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFacilityMaintenance = defineCreateObjectAction({
  objectType: objFacilityMaintenanceSchedule,
  apiName: "schedule-facility-maintenance",
  displayName: "Schedule Facility Maintenance",
  description: "Propose a new facility maintenance task with a scheduled date and priority level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyRestock = defineCreateObjectAction({
  objectType: objSupplyRestockOrder,
  apiName: "coordinate-supply-restock",
  displayName: "Coordinate Supply Restock",
  description: "Submit a supply restock order proposal for campground consumables.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    supplyCategory: reqStr(),
    quantityRequested: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagGuestSafetyConcern = defineCreateObjectAction({
  objectType: objGuestSafetyConcern,
  apiName: "flag-guest-safety-concern",
  displayName: "Flag Guest Safety Concern",
  description: "Report a guest safety concern with severity level and description for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernId: reqStr(),
    severityLevel: reqInt(),
    reportedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Commit a governor decision (commit, hold, or escalate) in response to a reviewed proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    proposalId: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Transition the system to a new rollout phase, updating allowed operations and deactivating the previous phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    allowedOperations: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
