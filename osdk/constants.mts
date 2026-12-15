export const REPO_FULL_NAME = "network-awai/app-notes" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-notes-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appnotes" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppNotes" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Notes Ontology" as const;
export const ONTOLOGY_SUMMARY = "A domain ontology for a notes application built on mokuroku, modeling notes, pinning, model provenance, and the shared catalog kernel." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-notes-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NoteRecord": "entityId",
  "NotePin": "entityId",
  "ModelProvenance": "entityId",
  "CatalogEntry": "entityId",
  "DependencyFloor": "entityId",
  "TestSuite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-note": {
    "objectType": "NoteRecord",
    "primaryKey": "entityId"
  },
  "toggle-pin": {
    "objectType": "NotePin",
    "primaryKey": "entityId"
  },
  "publish-model-provenance": {
    "objectType": "ModelProvenance",
    "primaryKey": "entityId"
  },
  "register-catalog-entry": {
    "objectType": "CatalogEntry",
    "primaryKey": "entityId"
  },
  "enforce-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "TestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
