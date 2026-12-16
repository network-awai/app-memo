// Validation rules for every Memo action. Declared parameter types, required flags and allowed
// values are enforced from ontology.json by ontology-runtime.mts; these rules add the domain
// checks that need the current state (fail-closed, one RuleError code per reason).
import { assertConsent } from "./consent.mts";
import { assertNoContactData, fail, ms, type DomainRule, type Row, type StoreView } from "./ontology-runtime.mts";

export const TRASH_RETENTION_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

const noteOf = (v: StoreView, id: unknown): Row => v.get("NoteRecord", String(id)) ?? fail("NOTE_NOT_FOUND");
const notTrashed = (n: Row) => {
  if (n.state === "trashed") fail("NOTE_IN_TRASH");
};
const notBefore = (later: unknown, earlier: unknown, code: string) => {
  if (earlier !== undefined && ms(later) < ms(earlier)) fail(code);
};
const sameOwner = (a: Row, b: Row) => {
  if (a.ownerHandle !== b.ownerHandle) fail("OWNER_MISMATCH");
};
const lower = (s: unknown) => String(s).trim().toLowerCase();

function uniqueLabelName(v: StoreView, owner: unknown, name: unknown, self?: unknown) {
  if (!String(name).trim()) fail("LABEL_NAME_BLANK");
  if (v.list("Label").some((l) => l.ownerHandle === owner && lower(l.name) === lower(name) && l.labelId !== self)) fail("LABEL_NAME_TAKEN");
}

function checklistNote(v: StoreView, checklistId: unknown): Row {
  const c = v.get("Checklist", String(checklistId)) ?? fail("CHECKLIST_NOT_FOUND");
  const n = noteOf(v, c.noteId);
  notTrashed(n);
  return n;
}

/** The title is the first non-blank line of the body; it is never stored as input. */
export function deriveTitle(body: unknown): string {
  return (typeof body === "string" ? body.split(/\r?\n/).map((l) => l.trim()).find((l) => l) : undefined) ?? "";
}

export const RULES: Record<string, DomainRule> = {
  "create-note": (p) => {
    assertNoContactData(p.body);
    if (p.kind === "text" && !String(p.body ?? "").trim()) fail("NOTE_EMPTY");
    return { state: "active", derivedTitle: deriveTitle(p.body), updatedAt: p.createdAt };
  },
  "update-note": (p, _v, { target }) => {
    notTrashed(target!);
    assertNoContactData(p.body);
    if (target!.kind === "text" && !String(p.body).trim()) fail("NOTE_EMPTY");
    notBefore(p.updatedAt, target!.createdAt, "TIME_BEFORE_CREATION");
    return { derivedTitle: deriveTitle(p.body) };
  },
  "set-note-color": (p, _v, { target }) => {
    notTrashed(target!);
    notBefore(p.updatedAt, target!.createdAt, "TIME_BEFORE_CREATION");
  },
  "archive-note": (p, v, { target }) => {
    if (target!.state !== "active") fail("NOTE_NOT_ACTIVE");
    notBefore(p.archivedAt, target!.createdAt, "TIME_BEFORE_CREATION");
    // Archiving unpins, as in Keep: the pin must be removed first (one write per action).
    if (v.list("NotePin").some((x) => x.noteId === target!.noteId)) fail("UNPIN_BEFORE_ARCHIVE");
  },
  "unarchive-note": (_p, _v, { target }) => {
    if (target!.state !== "archived") fail("NOTE_NOT_ARCHIVED");
  },
  "trash-note": (p, v, { target }) => {
    notTrashed(target!);
    if (v.list("NotePin").some((x) => x.noteId === target!.noteId)) fail("UNPIN_BEFORE_TRASH");
    notBefore(p.trashedAt, target!.createdAt, "TIME_BEFORE_CREATION");
  },
  "restore-note": (_p, _v, { target }) => {
    if (target!.state !== "trashed") fail("NOTE_NOT_IN_TRASH");
  },
  "delete-note-forever": (_p, v, { target }) => {
    if (target!.state !== "trashed") fail("NOTE_NOT_IN_TRASH");
    const id = target!.noteId;
    for (const t of ["NotePin", "NoteLabel", "Checklist", "Reminder", "NoteShare"]) {
      if (v.list(t).some((x) => x.noteId === id)) fail(`NOTE_HAS_${t.toUpperCase()}`);
    }
  },

  "pin-note": (p, v) => {
    const n = noteOf(v, p.noteId);
    notTrashed(n);
    if (n.state !== "active") fail("NOTE_NOT_ACTIVE");
    if (n.ownerHandle !== p.ownerHandle) fail("OWNER_MISMATCH");
    if (v.list("NotePin").some((x) => x.noteId === p.noteId)) fail("ALREADY_PINNED");
  },
  "unpin-note": () => {},

  "create-label": (p, v) => uniqueLabelName(v, p.ownerHandle, p.name),
  "rename-label": (p, v, { target }) => {
    uniqueLabelName(v, target!.ownerHandle, p.name, target!.labelId);
    notBefore(p.updatedAt, target!.createdAt, "TIME_BEFORE_CREATION");
  },
  "delete-label": (_p, v, { target }) => {
    if (v.list("NoteLabel").some((x) => x.labelId === target!.labelId)) fail("LABEL_IN_USE");
  },
  "add-note-label": (p, v) => {
    const n = noteOf(v, p.noteId);
    notTrashed(n);
    const l = v.get("Label", String(p.labelId)) ?? fail("LABEL_NOT_FOUND");
    sameOwner(n, l);
    if (v.list("NoteLabel").some((x) => x.noteId === p.noteId && x.labelId === p.labelId)) fail("LABEL_ALREADY_ON_NOTE");
  },
  "remove-note-label": () => {},

  "create-checklist": (p, v) => {
    const n = noteOf(v, p.noteId);
    notTrashed(n);
    if (n.kind !== "checklist") fail("NOTE_NOT_CHECKLIST");
    if (v.list("Checklist").some((c) => c.noteId === p.noteId)) fail("CHECKLIST_EXISTS");
    return { updatedAt: p.createdAt };
  },
  "update-checklist": (p, v, { target }) => {
    checklistNote(v, target!.checklistId);
    notBefore(p.updatedAt, target!.createdAt, "TIME_BEFORE_CREATION");
  },
  "delete-checklist": (_p, v, { target }) => {
    if (v.list("ChecklistItem").some((i) => i.checklistId === target!.checklistId)) fail("CHECKLIST_NOT_EMPTY");
  },
  "add-checklist-item": (p, v) => {
    checklistNote(v, p.checklistId);
    assertNoContactData(p.text);
    if ((p.position as number) < 0) fail("POSITION_NEGATIVE");
    if (p.parentItemId !== undefined) {
      const parent = v.get("ChecklistItem", String(p.parentItemId)) ?? fail("PARENT_ITEM_NOT_FOUND");
      if (parent.checklistId !== p.checklistId) fail("PARENT_ITEM_OTHER_CHECKLIST");
      if (parent.parentItemId) fail("INDENT_ONE_LEVEL_ONLY");
    }
    return { isChecked: false, updatedAt: p.createdAt };
  },
  "update-checklist-item": (p, v, { target }) => {
    checklistNote(v, target!.checklistId);
    if (p.text === undefined && p.position === undefined) fail("NOTHING_TO_UPDATE");
    if (p.position !== undefined && (p.position as number) < 0) fail("POSITION_NEGATIVE");
    assertNoContactData(p.text);
  },
  "check-checklist-item": (p, v, { target }) => {
    checklistNote(v, target!.checklistId);
    if (p.isChecked === true && p.checkedAt === undefined) fail("CHECKED_AT_REQUIRED");
    if (p.isChecked === false && p.checkedAt !== undefined) fail("UNCHECKED_ITEM_HAS_CHECKED_AT");
  },
  "delete-checklist-item": (_p, v, { target }) => {
    if (v.list("ChecklistItem").some((i) => i.parentItemId === target!.itemId)) fail("ITEM_HAS_CHILDREN");
  },

  "set-reminder": (p, v, { now }) => {
    const n = noteOf(v, p.noteId);
    notTrashed(n);
    if (n.ownerHandle !== p.ownerHandle) fail("OWNER_MISMATCH");
    if (ms(p.remindAt) <= now.getTime()) fail("REMINDER_IN_PAST");
    if (v.list("Reminder").some((r) => r.noteId === p.noteId && r.state === "scheduled")) fail("REMINDER_EXISTS");
    return { updatedAt: p.createdAt };
  },
  "update-reminder": (p, _v, { target, now }) => {
    if (target!.state !== "scheduled") fail("REMINDER_NOT_SCHEDULED");
    if (ms(p.remindAt) <= now.getTime()) fail("REMINDER_IN_PAST");
  },
  "dismiss-reminder": (_p, _v, { target }) => {
    if (target!.state !== "scheduled") fail("REMINDER_NOT_SCHEDULED");
  },
  "delete-reminder": () => {},

  "share-note": (p, v, { now }) => {
    const n = noteOf(v, p.noteId);
    notTrashed(n);
    if (v.list("NoteShare").some((s) => s.noteId === p.noteId && s.granteePersonId === p.granteePersonId && s.state === "active")) fail("ALREADY_SHARED");
    const consentScope = assertConsent(
      { audience: p.audience, actorKind: p.actorKind, humanConfirmed: p.ownerConfirmed, consentRecordDigest: p.consentRecordDigest, consentExpiresAt: p.consentExpiresAt },
      now,
    );
    return { consentScope };
  },
  "revoke-note-share": (p, _v, { target }) => {
    if (target!.state !== "active") fail("SHARE_NOT_ACTIVE");
    notBefore(p.revokedAt, target!.createdAt, "TIME_BEFORE_CREATION");
  },
  "delete-note-share": (_p, _v, { target }) => {
    if (target!.state !== "revoked") fail("REVOKE_BEFORE_DELETE");
  },
};

/** Notes whose trash retention ran out (the purge job calls delete-note-forever for each). */
export function trashExpired(n: Row, now: Date): boolean {
  return n.state === "trashed" && now.getTime() - ms(n.trashedAt) >= TRASH_RETENTION_DAYS * DAY;
}
