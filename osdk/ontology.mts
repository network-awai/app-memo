import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNote = defineObject({
  apiName: "Note",
  displayName: "Note",
  pluralDisplayName: "Notes",
  description: "A user-authored note of kind text or checklist. Title is derived from the first non-blank line of body, never stored. Lifecycle states: active, archived, trashed.",
  primaryKeyPropertyApiName: "noteId",
  titlePropertyApiName: "noteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noteId: str(),
    body: str(),
    color: str(),
    kind: str(),
    state: str(),
    isPinned: bool(),
    ownerActorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChecklist = defineObject({
  apiName: "Checklist",
  displayName: "Checklist",
  pluralDisplayName: "Checklists",
  description: "A checklist container attached to a checklist-kind note, holding ordered checklist items.",
  primaryKeyPropertyApiName: "checklistId",
  titlePropertyApiName: "checklistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistId: str(),
    noteId: str(),
    statusLabel: str(),
    domainRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChecklistItem = defineObject({
  apiName: "ChecklistItem",
  displayName: "Checklist Item",
  pluralDisplayName: "Checklist Items",
  description: "A single item within a checklist, with a checked/unchecked state.",
  primaryKeyPropertyApiName: "checklistItemId",
  titlePropertyApiName: "checklistItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistItemId: str(),
    checklistId: str(),
    text: str(),
    isCompleted: bool(),
    sortOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabel = defineObject({
  apiName: "Label",
  displayName: "Label",
  pluralDisplayName: "Labels",
  description: "A user-defined tag that can be applied to notes for categorization and filtering.",
  primaryKeyPropertyApiName: "labelId",
  titlePropertyApiName: "labelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    labelId: str(),
    name: str(),
    color: str(),
    statusLabel: str(),
    noteId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNoteShare = defineObject({
  apiName: "NoteShare",
  displayName: "Note Share",
  pluralDisplayName: "Note Shares",
  description: "A sharing record granting access to a note. Audience types: owned-org, external-link, external-send. States: active, revoked.",
  primaryKeyPropertyApiName: "shareId",
  titlePropertyApiName: "shareId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shareId: str(),
    noteId: str(),
    granteePersonId: str(),
    audience: str(),
    state: str(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReminder = defineObject({
  apiName: "Reminder",
  displayName: "Reminder",
  pluralDisplayName: "Reminders",
  description: "A time-based reminder attached to a note. Supports recurrence patterns: none, daily, weekly, monthly, yearly. States: scheduled, dismissed.",
  primaryKeyPropertyApiName: "reminderId",
  titlePropertyApiName: "reminderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reminderId: str(),
    noteId: str(),
    yoteiEventId: str(),
    triggerAt: ts(),
    recurrence: str(),
    state: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNoteHasChecklist = defineLink({
  apiName: "noteHasChecklist",
  one: {
    object: objNote,
    metadata: {
      apiName: "checklists",
      displayName: "checklists",
      pluralDisplayName: "checklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChecklist,
    metadata: {
      apiName: "parentNote",
      displayName: "parentNote",
      pluralDisplayName: "parentNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noteId",
});

export const linkChecklistHasItem = defineLink({
  apiName: "checklistHasItem",
  one: {
    object: objChecklist,
    metadata: {
      apiName: "items",
      displayName: "items",
      pluralDisplayName: "items",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChecklistItem,
    metadata: {
      apiName: "parentChecklist",
      displayName: "parentChecklist",
      pluralDisplayName: "parentChecklist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checklistId",
});

export const linkNoteCarriesLabel = defineLink({
  apiName: "noteCarriesLabel",
  one: {
    object: objNote,
    metadata: {
      apiName: "labels",
      displayName: "labels",
      pluralDisplayName: "labels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabel,
    metadata: {
      apiName: "taggedNotes",
      displayName: "taggedNotes",
      pluralDisplayName: "taggedNotes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noteId",
});

export const linkNoteHasShare = defineLink({
  apiName: "noteHasShare",
  one: {
    object: objNote,
    metadata: {
      apiName: "shares",
      displayName: "shares",
      pluralDisplayName: "shares",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNoteShare,
    metadata: {
      apiName: "sharedNote",
      displayName: "sharedNote",
      pluralDisplayName: "sharedNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noteId",
});

export const linkNoteHasReminder = defineLink({
  apiName: "noteHasReminder",
  one: {
    object: objNote,
    metadata: {
      apiName: "reminders",
      displayName: "reminders",
      pluralDisplayName: "reminders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReminder,
    metadata: {
      apiName: "remindedNote",
      displayName: "remindedNote",
      pluralDisplayName: "remindedNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noteId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appMemoNotesToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appMemoNotesGovernedRecords",
      displayName: "appMemoNotesGovernedRecords",
      pluralDisplayName: "appMemoNotesGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNote,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appMemoNotesToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appMemoNotesDomainItems",
      displayName: "appMemoNotesDomainItems",
      pluralDisplayName: "appMemoNotesDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNote,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateNote = defineCreateObjectAction({
  objectType: objNote,
  apiName: "create-note",
  displayName: "Create Note",
  description: "Creates a new note with body, color, and kind. Title is derived from the first non-blank line of body.",
  status: "active",
  parameterConfiguration: {
    noteId: reqStr(),
    body: reqStr(),
    color: reqStr(),
    kind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNote = defineCreateObjectAction({
  objectType: objNote,
  apiName: "update-note",
  displayName: "Update Note",
  description: "Modifies the body, color, or kind of an existing note. Derived title is recomputed automatically.",
  status: "active",
  parameterConfiguration: {
    noteId: reqStr(),
    body: reqStr(),
    color: reqStr(),
    kind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveNote = defineCreateObjectAction({
  objectType: objNote,
  apiName: "archive-note",
  displayName: "Archive Note",
  description: "Transitions a note from active state to archived state, removing it from the default view.",
  status: "active",
  parameterConfiguration: {
    noteId: reqStr(),
    body: reqStr(),
    color: reqStr(),
    kind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShareNote = defineCreateObjectAction({
  objectType: objNoteShare,
  apiName: "share-note",
  displayName: "Share Note",
  description: "Creates a share record granting access to a note with a specified audience type.",
  status: "active",
  parameterConfiguration: {
    shareId: reqStr(),
    noteId: reqStr(),
    granteePersonId: reqStr(),
    audience: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSetReminder = defineCreateObjectAction({
  objectType: objReminder,
  apiName: "set-reminder",
  displayName: "Set Reminder",
  description: "Creates or updates a reminder on a note with a trigger time and optional recurrence pattern.",
  status: "active",
  parameterConfiguration: {
    reminderId: reqStr(),
    noteId: reqStr(),
    yoteiEventId: reqStr(),
    triggerAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinNote = defineCreateObjectAction({
  objectType: objNote,
  apiName: "pin-note",
  displayName: "Pin Note",
  description: "Marks a note as pinned. Pinning is a view decision, not a sort decision — it does not override user-chosen sort order.",
  status: "active",
  parameterConfiguration: {
    noteId: reqStr(),
    body: reqStr(),
    color: reqStr(),
    kind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
