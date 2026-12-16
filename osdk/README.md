<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-memo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-memo-v1`
- **Display Name**: Memo Notes Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appMemoNotesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appMemoNotesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Note` (PK: `noteId`) — A user-authored note of kind text or checklist. Title is derived from the first non-blank line of body, never stored. Lifecycle states: active, archived, trashed.
- `Checklist` (PK: `checklistId`) — A checklist container attached to a checklist-kind note, holding ordered checklist items.
- `ChecklistItem` (PK: `checklistItemId`) — A single item within a checklist, with a checked/unchecked state.
- `Label` (PK: `labelId`) — A user-defined tag that can be applied to notes for categorization and filtering.
- `NoteShare` (PK: `shareId`) — A sharing record granting access to a note. Audience types: owned-org, external-link, external-send. States: active, revoked.
- `Reminder` (PK: `reminderId`) — A time-based reminder attached to a note. Supports recurrence patterns: none, daily, weekly, monthly, yearly. States: scheduled, dismissed.
