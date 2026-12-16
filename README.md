# app-memo

**Notes, on [`mokuroku`](https://github.com/kotoba-lang/mokuroku).**

Design: [ADR-2608035000](https://github.com/com-junkawasaki/root/blob/main/90-docs/adr/2608035000-app-standard-application-suite-on-a-shared-catalog-kernel.edn).

Capability: `fs/app-data`. Nothing in this repo performs the effect — the host
supplies the provider function, and that is where the grant is spent.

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

`fs/app-data` is the app's private store, not the user's filesystem. A notes
app has no business reading Documents; it reads the notes it created. Same
capability aiueos's `examples/apps/notes.edn` requests, for the same reason.

## Ontology (OSDK)

`osdk/ontology.mts` is the user ontology, measured against Google Keep. It only describes
user data:

| Object type | What it is |
|---|---|
| `NoteRecord` (Note) | A text or checklist note: color, active / archived / trashed, derived title. |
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
kbb -M:local:test    # sibling checkouts
kbb -M:test          # pinned git deps
kbb -M:lint
```

design-quality: 100.00 on every window state including awaiting-grant (2026-08-03).
