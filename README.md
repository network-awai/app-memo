# app-memo

**Notes, on the app's own React/OSDK stack.**

Design: [ADR-2608035000](https://github.com/com-junkawasaki/root/blob/main/90-docs/adr/2608035000-app-standard-application-suite-on-a-shared-catalog-kernel.edn).

Storage is the app's private on-device ontology runtime. The React screen talks
only to the generated OSDK client, and the Android host keeps the data.

With Awai Drive (Hozon) installed, the notes are encrypted in this app and kept in
Drive's storage host (AWAI-4117): `ui/src-tauri/memo-storage`, on the pinned crates
in `ui/src-tauri/awai-fs`. Each device creates a recovery key; the key and a backup
file bring the notes to another device. An older, changed or foreign copy is refused
with a sentence that says why. Without Drive the notes stay in this app's own file.
How the copies are chosen, and the limits, are in awai-fs `docs/android-app-storage.md`.

## Three decisions

**A title is derived, never stored.** It is the first non-blank line of the
body. A stored title drifts — the user edits the first line and the list keeps
showing what they typed last week — and deriving makes that impossible.

**Pinning is a view decision, not a sort decision.** Baking pinned-first into
the comparator means a user who sorts by title still gets pinned notes first,
which is not what they asked for.

**A first run is not a failure.** Unlike a process table, an empty note store
is normal — it is what a new install looks like. Saying "nothing matches" to
someone who has never written a note describes a filter they never set.

## Ontology (OSDK)

`osdk/ontology.mts` is the user ontology, measured against Google Keep. It only describes
user data:

| Object type | What it is |
|---|---|
| `Note` | A text or checklist note: color, active / archived / trashed, derived title. |
| `NotePin` | A pin; unpinning deletes it. |
| `Label`, `NoteLabel` | User labels and which notes carry them. |
| `Checklist`, `ChecklistItem` | The checklist of a checklist note and its items (one indent level). |
| `Reminder` | A time reminder, optionally pointing at a Yotei `CalendarEvent`. |
| `NoteShare` | A collaborator share with a renrakusaki `Person`, gated by the KOTOBA-164 consent rule. |

`CalendarEvent` (app-yotei) and `Person` (app-renrakusaki) are referenced by api name and
primary key, never copied. Every action has validation rules in `osdk/domain-rules.mts`;
the Functions (`notesByLabel`, `pinnedNotes`, `remindersDue`, `searchNotes`,
`notesInPlace`, `checklistProgress`) are in `osdk/functions.mts`. Repository records
(model provenance, catalog entry, dependency floors, test suites) live in the separate
`osdk/repo-meta/ontology.mts`. Fixtures are synthetic and PII-free.

```sh
pnpm --dir osdk install
pnpm --dir osdk run generate-sdk   # after editing ontology.mts or repo-meta/ontology.mts
pnpm --dir osdk run check          # drift checks, typecheck, action and Function tests
```

## Test

```sh
pnpm --dir ui test
pnpm --dir ui run typecheck
pnpm --dir ui run build
pnpm --dir osdk run check
```
