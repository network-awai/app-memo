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
  description: "Common governed interface for network-awai/app-notes under ADR-2608130100 and ADR-0093.",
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

export const objNoteRecord = defineObject({
  apiName: "NoteRecord",
  displayName: "Note",
  pluralDisplayName: "Notes",
  description: "A single note stored in the app's private fs/app-data store. Title is derived from the first non-blank line of the body, never stored separately.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    body: str(),
    derivedTitle: str(),
    isPinned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNotePin = defineObject({
  apiName: "NotePin",
  displayName: "Pin",
  pluralDisplayName: "Pins",
  description: "A pinning decision that elevates a note in the list view. Pinning is a view decision, not a sort decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noteEntityId: str(),
    pinnedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelProvenance = defineObject({
  apiName: "ModelProvenance",
  displayName: "Model Provenance",
  pluralDisplayName: "Model Provenances",
  description: "Provenance metadata for the WASM-compiled notes model, tracking build origin and publication state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommitSha: str(),
    buildTimestamp: ts(),
    publicationStatus: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "An entry in the shared catalog kernel (itonami-lib blueprint schema), classifying this application by ISIC Rev.5.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "An explicitly pinned dependency floor in deps.edn, preventing silent version drift from sibling repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    pinnedSha: str(),
    depRoot: str(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestSuite = defineObject({
  apiName: "TestSuite",
  displayName: "Test Suite",
  pluralDisplayName: "Test Suites",
  description: "A kotoba.test-compatible test suite covering model parity and unit tests for the notes application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testFilePath: str(),
    lastRunAt: ts(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNoteHasPin = defineLink({
  apiName: "noteHasPin",
  one: {
    object: objNoteRecord,
    metadata: {
      apiName: "pins",
      displayName: "pins",
      pluralDisplayName: "pins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNotePin,
    metadata: {
      apiName: "note",
      displayName: "note",
      pluralDisplayName: "note",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryCoversApp = defineLink({
  apiName: "catalogEntryCoversApp",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "notes",
      displayName: "notes",
      pluralDisplayName: "notes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNoteRecord,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelProvenanceForSuite = defineLink({
  apiName: "modelProvenanceForSuite",
  one: {
    object: objModelProvenance,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestSuite,
    metadata: {
      apiName: "modelProvenance",
      displayName: "modelProvenance",
      pluralDisplayName: "modelProvenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyFloorGuardsSuite = defineLink({
  apiName: "dependencyFloorGuardsSuite",
  one: {
    object: objDependencyFloor,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestSuite,
    metadata: {
      apiName: "dependencyFloor",
      displayName: "dependencyFloor",
      pluralDisplayName: "dependencyFloor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryListsFloor = defineLink({
  apiName: "catalogEntryListsFloor",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "dependencyFloors",
      displayName: "dependencyFloors",
      pluralDisplayName: "dependencyFloors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyFloor,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateNote = defineCreateObjectAction({
  objectType: objNoteRecord,
  apiName: "create-note",
  displayName: "Create Note",
  description: "Creates a new note record in the app's private fs/app-data store, deriving the title from the first non-blank line of the body.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    body: reqStr(),
    derivedTitle: reqStr(),
    isPinned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTogglePin = defineCreateObjectAction({
  objectType: objNotePin,
  apiName: "toggle-pin",
  displayName: "Toggle Pin",
  description: "Creates or removes a pin on a note. Pinning is a view decision, not a sort decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noteEntityId: reqStr(),
    pinnedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishModelProvenance = defineCreateObjectAction({
  objectType: objModelProvenance,
  apiName: "publish-model-provenance",
  displayName: "Publish Model Provenance",
  description: "Marks a WASM model build as published, recording the source commit SHA and build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommitSha: reqStr(),
    buildTimestamp: reqTs(),
    publicationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCatalogEntry = defineCreateObjectAction({
  objectType: objCatalogEntry,
  apiName: "register-catalog-entry",
  displayName: "Register Catalog Entry",
  description: "Registers or updates a blueprint entry in the shared catalog kernel with ISIC Rev.5 classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceDependencyFloor = defineCreateObjectAction({
  objectType: objDependencyFloor,
  apiName: "enforce-dependency-floor",
  displayName: "Enforce Dependency Floor",
  description: "Pins or updates an explicit dependency floor to prevent silent version drift from sibling repositories.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    pinnedSha: reqStr(),
    depRoot: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestSuite = defineCreateObjectAction({
  objectType: objTestSuite,
  apiName: "run-test-suite",
  displayName: "Run Test Suite",
  description: "Executes a kotoba.test-compatible test suite and records the pass/fail status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testFilePath: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
