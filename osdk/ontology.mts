// User ontology for network-awai/app-memo (Memo, a notes app measured against Google Keep).
// Only user data lives here. Repository-management types (model provenance, catalog entry,
// dependency floors, test suites) live in osdk/repo-meta/ontology.mts.
//
// Cross-app references (by api name, never copied):
//   Reminder.yoteiEventId     -> CalendarEvent (network-awai/app-yotei)
//   NoteShare.granteePersonId -> Person        (network-awai/app-renrakusaki)
import { bool, createAction, deleteAction, foreignObject, int, link, modifyAction, object, str, ts } from "./maker-kit.mts";

export const NOTE_COLORS = ["default", "red", "orange", "yellow", "green", "teal", "blue", "purple", "pink", "brown", "gray"] as const;
export const NOTE_STATES = ["active", "archived", "trashed"] as const;
export const NOTE_KINDS = ["text", "checklist"] as const;
export const REMINDER_RECURRENCES = ["none", "daily", "weekly", "monthly", "yearly"] as const;
export const REMINDER_STATES = ["scheduled", "dismissed"] as const;
export const SHARE_AUDIENCES = ["owned-org", "external-link", "external-send"] as const;
export const SHARE_STATES = ["active", "revoked"] as const;
const ACTORS = ["human", "agent"] as const;
const HANDLE = "^[a-z0-9][a-z0-9-]{2,62}[a-z0-9]$";

// ---------------------------------------------------------------------------
// Cross-app object types (reference stubs: api name + primary key)
// ---------------------------------------------------------------------------
export const calendarEventRef = foreignObject("CalendarEvent", "Calendar Event", "Calendar Events", "eventId");
export const personRef = foreignObject("Person", "Person", "People", "personId");

// ---------------------------------------------------------------------------
// Object types
// ---------------------------------------------------------------------------
export const note = object({
  apiName: "NoteRecord",
  displayName: "Note",
  pluralDisplayName: "Notes",
  description: "A note. Text or checklist, with a color, and in one of three places: active, archive or trash. Its title is derived from the first non-blank line of the body, never stored as input.",
  primaryKey: "noteId",
  title: "derivedTitle",
  properties: {
    noteId: str, ownerHandle: str, derivedTitle: str, body: str, kind: str, color: str, state: str,
    createdAt: ts, updatedAt: ts, archivedAt: ts, trashedAt: ts,
  },
});

export const notePin = object({
  apiName: "NotePin",
  displayName: "Pin",
  pluralDisplayName: "Pins",
  description: "Pins a note to the top of the list. Pinning is a view decision, not a sort key; unpinning deletes the pin.",
  primaryKey: "pinId",
  title: "pinId",
  properties: { pinId: str, noteId: str, ownerHandle: str, pinnedAt: ts },
});

export const label = object({
  apiName: "Label",
  displayName: "Label",
  pluralDisplayName: "Labels",
  description: "A user-defined label. Names are unique per owner, compared case-insensitively.",
  primaryKey: "labelId",
  title: "name",
  properties: { labelId: str, ownerHandle: str, name: str, createdAt: ts, updatedAt: ts },
});

export const noteLabel = object({
  apiName: "NoteLabel",
  displayName: "Note Label",
  pluralDisplayName: "Note Labels",
  description: "Puts one label on one note (many-to-many between notes and labels).",
  primaryKey: "noteLabelId",
  title: "noteLabelId",
  properties: { noteLabelId: str, noteId: str, labelId: str, createdAt: ts },
});

export const checklist = object({
  apiName: "Checklist",
  displayName: "Checklist",
  pluralDisplayName: "Checklists",
  description: "The checklist body of a checklist note (at most one per note).",
  primaryKey: "checklistId",
  title: "checklistId",
  properties: { checklistId: str, noteId: str, hideCheckedItems: bool, createdAt: ts, updatedAt: ts },
});

export const checklistItem = object({
  apiName: "ChecklistItem",
  displayName: "Checklist Item",
  pluralDisplayName: "Checklist Items",
  description: "One line of a checklist; can be indented one level under another item.",
  primaryKey: "itemId",
  title: "text",
  properties: {
    itemId: str, checklistId: str, text: str, position: int, parentItemId: str, isChecked: bool,
    checkedAt: ts, createdAt: ts, updatedAt: ts,
  },
});

export const reminder = object({
  apiName: "Reminder",
  displayName: "Reminder",
  pluralDisplayName: "Reminders",
  description: "A time reminder on a note. It may point at the Yotei CalendarEvent it was created with.",
  primaryKey: "reminderId",
  title: "reminderId",
  properties: {
    reminderId: str, noteId: str, ownerHandle: str, remindAt: ts, recurrence: str, state: str,
    yoteiEventId: str, createdAt: ts, updatedAt: ts,
  },
});

export const noteShare = object({
  apiName: "NoteShare",
  displayName: "Share",
  pluralDisplayName: "Shares",
  description: "Shares a note with a collaborator (a renrakusaki Person). Consent-gated by KOTOBA-164; stores only ids and digests.",
  primaryKey: "shareId",
  title: "shareId",
  properties: {
    shareId: str, noteId: str, granteePersonId: str, audience: str, state: str, actorKind: str, ownerConfirmed: bool,
    consentScope: str, consentRecordDigest: str, consentExpiresAt: ts, createdAt: ts, revokedAt: ts,
  },
});

// ---------------------------------------------------------------------------
// Link types
// ---------------------------------------------------------------------------
export const notePins = link("memo-note-pins", note, "note", notePin, "pins", "noteId");
export const noteLabels = link("memo-note-labels", note, "note", noteLabel, "labels", "noteId");
export const labelNotes = link("memo-label-notes", label, "label", noteLabel, "noteLabels", "labelId");
export const noteChecklist = link("memo-note-checklist", note, "note", checklist, "checklists", "noteId");
export const checklistItems = link("memo-checklist-items", checklist, "checklist", checklistItem, "items", "checklistId");
export const noteReminders = link("memo-note-reminders", note, "note", reminder, "reminders", "noteId");
export const noteShares = link("memo-note-shares", note, "note", noteShare, "shares", "noteId");
export const reminderCalendarEvent = link("memo-reminder-calendar-event", calendarEventRef, "calendarEvent", reminder, "memoReminders", "yoteiEventId");
export const sharePerson = link("memo-share-person", personRef, "grantee", noteShare, "memoShares", "granteePersonId");

// ---------------------------------------------------------------------------
// Action types (validation rules: osdk/domain-rules.mts)
// ---------------------------------------------------------------------------
export const createNote = createAction(note, "create-note", "Create note", "memo.note.create: create a text or checklist note in the active list.", {
  noteId: str.type, ownerHandle: { type: "string", regex: HANDLE },
  body: { type: "string", required: false, maxLength: 20000 }, kind: { type: "string", oneOf: NOTE_KINDS },
  color: { type: "string", oneOf: NOTE_COLORS }, createdAt: ts.type,
});
export const updateNote = modifyAction(note, "update-note", "Edit note", "memo.note.update: change the body of a note that is not in the trash (the title follows the first line).", {
  body: { type: "string", maxLength: 20000 }, updatedAt: ts.type,
});
export const setNoteColor = modifyAction(note, "set-note-color", "Change color", "memo.note.color: set the background color.", {
  color: { type: "string", oneOf: NOTE_COLORS }, updatedAt: ts.type,
});
export const archiveNote = modifyAction(note, "archive-note", "Archive", "memo.note.archive: move an active note to the archive.", {
  state: { type: "string", oneOf: ["archived"] }, archivedAt: ts.type, updatedAt: ts.type,
});
export const unarchiveNote = modifyAction(note, "unarchive-note", "Unarchive", "memo.note.unarchive: move an archived note back to the active list.", {
  state: { type: "string", oneOf: ["active"] }, updatedAt: ts.type,
});
export const trashNote = modifyAction(note, "trash-note", "Delete (move to trash)", "memo.note.trash: move a note to the trash; it is deleted for good 7 days later.", {
  state: { type: "string", oneOf: ["trashed"] }, trashedAt: ts.type, updatedAt: ts.type,
});
export const restoreNote = modifyAction(note, "restore-note", "Restore", "memo.note.restore: move a trashed note back to the active list.", {
  state: { type: "string", oneOf: ["active"] }, updatedAt: ts.type,
});
export const deleteNote = deleteAction(note, "delete-note-forever", "Delete forever", "memo.note.delete: delete a trashed note for good (only from the trash, only without pins, labels, checklist, reminders or shares left).");

export const pinNote = createAction(notePin, "pin-note", "Pin", "memo.pin.create: pin a note that is not in the trash.", {
  pinId: str.type, noteId: str.type, ownerHandle: { type: "string", regex: HANDLE }, pinnedAt: ts.type,
});
export const unpinNote = deleteAction(notePin, "unpin-note", "Unpin", "memo.pin.delete: unpin a note.");

export const createLabel = createAction(label, "create-label", "Create label", "memo.label.create: create a label; names are unique per owner.", {
  labelId: str.type, ownerHandle: { type: "string", regex: HANDLE }, name: { type: "string", minLength: 1, maxLength: 50 }, createdAt: ts.type,
});
export const renameLabel = modifyAction(label, "rename-label", "Rename label", "memo.label.rename: rename a label; names stay unique per owner.", {
  name: { type: "string", minLength: 1, maxLength: 50 }, updatedAt: ts.type,
});
export const deleteLabel = deleteAction(label, "delete-label", "Delete label", "memo.label.delete: delete a label that is on no note.");
export const addNoteLabel = createAction(noteLabel, "add-note-label", "Add label", "memo.note-label.add: put a label on a note of the same owner (once).", {
  noteLabelId: str.type, noteId: str.type, labelId: str.type, createdAt: ts.type,
});
export const removeNoteLabel = deleteAction(noteLabel, "remove-note-label", "Remove label", "memo.note-label.remove: take a label off a note.");

export const createChecklist = createAction(checklist, "create-checklist", "Add checklist", "memo.checklist.create: give a checklist note its checklist (one per note).", {
  checklistId: str.type, noteId: str.type, hideCheckedItems: bool.type, createdAt: ts.type,
});
export const updateChecklist = modifyAction(checklist, "update-checklist", "Checklist options", "memo.checklist.update: show or hide checked items.", {
  hideCheckedItems: bool.type, updatedAt: ts.type,
});
export const deleteChecklist = deleteAction(checklist, "delete-checklist", "Remove checklist", "memo.checklist.delete: remove an empty checklist.");
export const addChecklistItem = createAction(checklistItem, "add-checklist-item", "Add item", "memo.checklist-item.add: add an item, optionally indented under a top-level item.", {
  itemId: str.type, checklistId: str.type, text: { type: "string", maxLength: 1000 }, position: int.type,
  parentItemId: { type: "string", required: false }, createdAt: ts.type,
});
export const updateChecklistItem = modifyAction(checklistItem, "update-checklist-item", "Edit item", "memo.checklist-item.update: change the text or position of an item.", {
  text: { type: "string", required: false, maxLength: 1000 }, position: { type: "integer", required: false }, updatedAt: ts.type,
});
export const checkChecklistItem = modifyAction(checklistItem, "check-checklist-item", "Tick / untick", "memo.checklist-item.check: tick or untick an item.", {
  isChecked: bool.type, checkedAt: { type: "timestamp", required: false }, updatedAt: ts.type,
});
export const deleteChecklistItem = deleteAction(checklistItem, "delete-checklist-item", "Delete item", "memo.checklist-item.delete: delete an item that has no indented children.");

export const setReminder = createAction(reminder, "set-reminder", "Remind me", "memo.reminder.set: add a time reminder to a note (one scheduled reminder per note).", {
  reminderId: str.type, noteId: str.type, ownerHandle: { type: "string", regex: HANDLE }, remindAt: ts.type,
  recurrence: { type: "string", oneOf: REMINDER_RECURRENCES }, state: { type: "string", oneOf: ["scheduled"] },
  yoteiEventId: { type: "string", required: false }, createdAt: ts.type,
});
export const updateReminder = modifyAction(reminder, "update-reminder", "Change reminder", "memo.reminder.update: move a scheduled reminder or change how it repeats.", {
  remindAt: ts.type, recurrence: { type: "string", oneOf: REMINDER_RECURRENCES }, updatedAt: ts.type,
});
export const dismissReminder = modifyAction(reminder, "dismiss-reminder", "Mark done", "memo.reminder.dismiss: mark a reminder done.", {
  state: { type: "string", oneOf: ["dismissed"] }, updatedAt: ts.type,
});
export const deleteReminder = deleteAction(reminder, "delete-reminder", "Delete reminder", "memo.reminder.delete: remove a reminder.");

export const shareNote = createAction(noteShare, "share-note", "Add collaborator", "memo.share.create: share a note with a Person. External transmission: admitted only by the KOTOBA-164 consent gate (osdk/consent.mts).", {
  shareId: str.type, noteId: str.type, granteePersonId: str.type, audience: { type: "string", oneOf: SHARE_AUDIENCES },
  state: { type: "string", oneOf: ["active"] }, actorKind: { type: "string", oneOf: ACTORS }, ownerConfirmed: bool.type,
  consentRecordDigest: { type: "string", required: false, regex: "^[0-9a-f]{64}$" }, consentExpiresAt: { type: "timestamp", required: false },
  createdAt: ts.type,
});
export const revokeNoteShare = modifyAction(noteShare, "revoke-note-share", "Remove collaborator", "memo.share.revoke: stop sharing a note with a Person.", {
  state: { type: "string", oneOf: ["revoked"] }, revokedAt: ts.type,
});
export const deleteNoteShare = deleteAction(noteShare, "delete-note-share", "Forget share", "memo.share.delete: delete a revoked share record.");
