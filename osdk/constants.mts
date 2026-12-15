export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-552-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.campgroundoperationsisic5520" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5520" as const;
export const ONTOLOGY_DISPLAY_NAME = "Campground & RV Park Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for camping grounds, recreational vehicle parks, and trailer parks (ISIC Rev.4 5520) with proposal-driven oversight, site management, and guest safety coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/campground-operations-isic-5520-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteOccupancyRecord": "entityId",
  "FacilityMaintenanceSchedule": "entityId",
  "SupplyRestockOrder": "entityId",
  "GuestSafetyConcern": "entityId",
  "GovernorDecision": "entityId",
  "RolloutPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-site-occupancy-record": {
    "objectType": "SiteOccupancyRecord",
    "primaryKey": "entityId"
  },
  "schedule-facility-maintenance": {
    "objectType": "FacilityMaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "coordinate-supply-restock": {
    "objectType": "SupplyRestockOrder",
    "primaryKey": "entityId"
  },
  "flag-guest-safety-concern": {
    "objectType": "GuestSafetyConcern",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
