// Query types (Functions) for Memo: the questions the Keep-style UI asks of the store.
import { defineQuery, ms, type QueryType, type Row, type StoreView } from "./ontology-runtime.mts";

const NOTE = { type: "object", objectType: "NoteRecord" } as const;
const listOf = <T,>(of: T) => ({ type: "list", of }) as const;
const byUpdatedDesc = (a: Row, b: Row) => ms(b.updatedAt) - ms(a.updatedAt) || String(a.noteId).localeCompare(String(b.noteId));
const ownNotes = (v: StoreView, owner: unknown) => v.list("NoteRecord").filter((n) => n.ownerHandle === owner);

export const notesByLabel = defineQuery({
  apiName: "notesByLabel",
  displayName: "Notes with a label",
  description: "Notes carrying the label, newest edit first. Trashed notes never show; archived ones only on request.",
  parameters: {
    labelId: { dataType: { type: "string" }, required: true },
    includeArchived: { dataType: { type: "boolean" }, required: false },
  },
  output: listOf(NOTE),
  run(v, p: { labelId: string; includeArchived?: boolean }) {
    const ids = new Set(v.list("NoteLabel").filter((x) => x.labelId === p.labelId).map((x) => x.noteId));
    return v
      .list("NoteRecord")
      .filter((n) => ids.has(n.noteId) && (n.state === "active" || (p.includeArchived === true && n.state === "archived")))
      .sort(byUpdatedDesc);
  },
});

export const pinnedNotes = defineQuery({
  apiName: "pinnedNotes",
  displayName: "Pinned notes",
  description: "The owner's pinned active notes, most recently pinned first.",
  parameters: { ownerHandle: { dataType: { type: "string" }, required: true } },
  output: listOf(NOTE),
  run(v, p: { ownerHandle: string }) {
    const pins = new Map(v.list("NotePin").filter((x) => x.ownerHandle === p.ownerHandle).map((x) => [x.noteId, ms(x.pinnedAt)]));
    return ownNotes(v, p.ownerHandle)
      .filter((n) => n.state === "active" && pins.has(n.noteId))
      .sort((a, b) => pins.get(b.noteId)! - pins.get(a.noteId)! || String(a.noteId).localeCompare(String(b.noteId)));
  },
});

export const remindersDue = defineQuery({
  apiName: "remindersDue",
  displayName: "Reminders due",
  description: "Scheduled reminders of the owner due at or before `asOf` (plus an optional look-ahead), on notes not in the trash, soonest first.",
  parameters: {
    ownerHandle: { dataType: { type: "string" }, required: true },
    asOf: { dataType: { type: "timestamp" }, required: true },
    lookAheadMinutes: { dataType: { type: "integer" }, required: false },
  },
  output: listOf({ type: "object", objectType: "Reminder" }),
  run(v, p: { ownerHandle: string; asOf: string; lookAheadMinutes?: number }) {
    const until = ms(p.asOf) + (p.lookAheadMinutes ?? 0) * 60_000;
    return v
      .list("Reminder")
      .filter((r) => r.ownerHandle === p.ownerHandle && r.state === "scheduled" && ms(r.remindAt) <= until)
      .filter((r) => v.get("NoteRecord", String(r.noteId))?.state !== "trashed")
      .sort((a, b) => ms(a.remindAt) - ms(b.remindAt) || String(a.reminderId).localeCompare(String(b.reminderId)));
  },
});

export const searchNotes = defineQuery({
  apiName: "searchNotes",
  displayName: "Search notes",
  description: "Case-insensitive search over body (and so the derived title), checklist item text and label names; trashed notes excluded.",
  parameters: {
    ownerHandle: { dataType: { type: "string" }, required: true },
    text: { dataType: { type: "string" }, required: true },
  },
  output: listOf(NOTE),
  run(v, p: { ownerHandle: string; text: string }) {
    const q = p.text.trim().toLowerCase();
    if (!q) return [];
    const has = (s: unknown) => typeof s === "string" && s.toLowerCase().includes(q);
    const checklistOf = new Map(v.list("Checklist").map((c) => [c.checklistId, c.noteId]));
    const itemHit = new Set(v.list("ChecklistItem").filter((i) => has(i.text)).map((i) => checklistOf.get(i.checklistId)));
    const labelHit = new Set(v.list("Label").filter((l) => has(l.name)).map((l) => l.labelId));
    const labelNote = new Set(v.list("NoteLabel").filter((x) => labelHit.has(x.labelId)).map((x) => x.noteId));
    return ownNotes(v, p.ownerHandle)
      .filter((n) => n.state !== "trashed" && (has(n.body) || itemHit.has(n.noteId) || labelNote.has(n.noteId)))
      .sort(byUpdatedDesc);
  },
});

export const notesInPlace = defineQuery({
  apiName: "notesInPlace",
  displayName: "Notes in active / archive / trash",
  description: "The owner's notes in one place (active, archived or trashed), newest edit first.",
  parameters: {
    ownerHandle: { dataType: { type: "string" }, required: true },
    state: { dataType: { type: "string" }, required: true },
  },
  output: listOf(NOTE),
  run(v, p: { ownerHandle: string; state: string }) {
    return ownNotes(v, p.ownerHandle).filter((n) => n.state === p.state).sort(byUpdatedDesc);
  },
});

export const checklistProgress = defineQuery({
  apiName: "checklistProgress",
  displayName: "Checklist progress",
  description: "Items of a checklist in position order, with checked / total counts.",
  parameters: { checklistId: { dataType: { type: "string" }, required: true } },
  output: {
    type: "struct",
    fields: { checked: { type: "integer" }, total: { type: "integer" }, items: listOf({ type: "object", objectType: "ChecklistItem" }) },
  },
  run(v, p: { checklistId: string }) {
    const items = v
      .list("ChecklistItem")
      .filter((i) => i.checklistId === p.checklistId)
      .sort((a, b) => Number(a.position) - Number(b.position) || String(a.itemId).localeCompare(String(b.itemId)));
    return { checked: items.filter((i) => i.isChecked === true).length, total: items.length, items };
  },
});

export const QUERY_TYPES: Record<string, QueryType<any, any>> = {
  notesByLabel,
  pinnedNotes,
  remindersDue,
  searchNotes,
  notesInPlace,
  checklistProgress,
};
