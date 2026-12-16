// Every Memo action: one accepted case and at least one rejected case. The last test fails when
// an action declared in ontology.json has no case here. Fixtures are synthetic and PII-free.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { createDomainOsdkRuntime, readIr } from "./runtime.mts";
import type { Params } from "./ontology-runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const T0 = "2026-12-16T08:00:00.000Z";
const T1 = "2026-12-16T08:30:00.000Z";
const LATER = "2026-12-20T09:00:00.000Z";
const OWNER = "owner-a1";
const CONSENT = { consentRecordDigest: "c".repeat(64), consentExpiresAt: "2026-12-17T00:00:00.000Z" };

const covered = new Set<string>();
type Rt = ReturnType<typeof createDomainOsdkRuntime>;
function ok(rt: Rt, action: string, params: Params) {
  const r = rt.execute(action, params, NOW);
  assert.equal(r.ok, true, `${action}: ${r.ok ? "" : r.code}`);
  covered.add(action);
  return r;
}
function rejects(rt: Rt, action: string, params: Params, code: string) {
  const r = rt.execute(action, params, NOW);
  assert.deepEqual(r, { ok: false, code }, action);
}

/** A store with one text note, one checklist note, a label and a checklist. */
function world(): Rt {
  const rt = createDomainOsdkRuntime();
  ok(rt, "create-note", { noteId: "n1", ownerHandle: OWNER, body: "Groceries\nmilk", kind: "text", color: "default", createdAt: T0 });
  ok(rt, "create-note", { noteId: "n2", ownerHandle: OWNER, body: "Packing", kind: "checklist", color: "yellow", createdAt: T0 });
  ok(rt, "create-label", { labelId: "l1", ownerHandle: OWNER, name: "Home", createdAt: T0 });
  ok(rt, "create-checklist", { checklistId: "c1", noteId: "n2", hideCheckedItems: false, createdAt: T0 });
  return rt;
}

describe("Memo actions", () => {
  it("create-note", () => {
    const rt = world();
    assert.equal(rt.view.get("NoteRecord", "n1")?.state, "active");
    rejects(rt, "create-note", { noteId: "n1", ownerHandle: OWNER, body: "x", kind: "text", color: "default", createdAt: T0 }, "DUPLICATE_PRIMARY_KEY");
    rejects(rt, "create-note", { noteId: "n9", ownerHandle: OWNER, kind: "text", color: "default", createdAt: T0 }, "NOTE_EMPTY");
    rejects(rt, "create-note", { noteId: "n9", ownerHandle: OWNER, body: "x", kind: "text", color: "magenta", createdAt: T0 }, "PARAM_NOT_ALLOWED:color");
    rejects(rt, "create-note", { noteId: "n9", ownerHandle: "Taro Yamada", body: "x", kind: "text", color: "default", createdAt: T0 }, "PARAM_PATTERN:ownerHandle");
    rejects(rt, "create-note", { noteId: "n9", ownerHandle: OWNER, body: "mail a@b.example", kind: "text", color: "default", createdAt: T0 }, "TEXT_CONTAINS_CONTACT_DATA");
  });
  it("update-note", () => {
    const rt = world();
    assert.equal(rt.view.get("NoteRecord", "n1")?.derivedTitle, "Groceries");
    ok(rt, "update-note", { objectToModifyParameter: "n1", body: "\n  Shopping \nmilk, eggs", updatedAt: T1 });
    assert.equal(rt.view.get("NoteRecord", "n1")?.derivedTitle, "Shopping");
    rejects(rt, "update-note", { objectToModifyParameter: "n1", body: "  ", updatedAt: T1 }, "NOTE_EMPTY");
    rejects(rt, "update-note", { objectToModifyParameter: "n1", updatedAt: T1 }, "PARAM_REQUIRED:body");
    rejects(rt, "update-note", { objectToModifyParameter: "nx", body: "x", updatedAt: T1 }, "OBJECT_NOT_FOUND");
  });
  it("set-note-color", () => {
    const rt = world();
    ok(rt, "set-note-color", { objectToModifyParameter: "n1", color: "teal", updatedAt: T1 });
    rejects(rt, "set-note-color", { objectToModifyParameter: "n1", color: "teal", updatedAt: "2026-12-01T00:00:00.000Z" }, "TIME_BEFORE_CREATION");
  });
  it("archive-note / unarchive-note", () => {
    const rt = world();
    ok(rt, "pin-note", { pinId: "p1", noteId: "n1", ownerHandle: OWNER, pinnedAt: T1 });
    rejects(rt, "archive-note", { objectToModifyParameter: "n1", state: "archived", archivedAt: T1, updatedAt: T1 }, "UNPIN_BEFORE_ARCHIVE");
    ok(rt, "unpin-note", { objectToDeleteParameter: "p1" });
    ok(rt, "archive-note", { objectToModifyParameter: "n1", state: "archived", archivedAt: T1, updatedAt: T1 });
    rejects(rt, "archive-note", { objectToModifyParameter: "n1", state: "archived", archivedAt: T1, updatedAt: T1 }, "NOTE_NOT_ACTIVE");
    ok(rt, "unarchive-note", { objectToModifyParameter: "n1", state: "active", updatedAt: T1 });
    rejects(rt, "unarchive-note", { objectToModifyParameter: "n1", state: "active", updatedAt: T1 }, "NOTE_NOT_ARCHIVED");
  });
  it("trash-note / restore-note / delete-note-forever", () => {
    const rt = world();
    rejects(rt, "delete-note-forever", { objectToDeleteParameter: "n1" }, "NOTE_NOT_IN_TRASH");
    ok(rt, "trash-note", { objectToModifyParameter: "n1", state: "trashed", trashedAt: T1, updatedAt: T1 });
    rejects(rt, "update-note", { objectToModifyParameter: "n1", body: "x", updatedAt: T1 }, "NOTE_IN_TRASH");
    rejects(rt, "trash-note", { objectToModifyParameter: "n1", state: "trashed", trashedAt: T1, updatedAt: T1 }, "NOTE_IN_TRASH");
    ok(rt, "restore-note", { objectToModifyParameter: "n1", state: "active", updatedAt: T1 });
    rejects(rt, "restore-note", { objectToModifyParameter: "n1", state: "active", updatedAt: T1 }, "NOTE_NOT_IN_TRASH");
    ok(rt, "add-note-label", { noteLabelId: "nl1", noteId: "n1", labelId: "l1", createdAt: T1 });
    ok(rt, "trash-note", { objectToModifyParameter: "n1", state: "trashed", trashedAt: T1, updatedAt: T1 });
    rejects(rt, "delete-note-forever", { objectToDeleteParameter: "n1" }, "NOTE_HAS_NOTELABEL");
    ok(rt, "remove-note-label", { objectToDeleteParameter: "nl1" });
    ok(rt, "delete-note-forever", { objectToDeleteParameter: "n1" });
    assert.equal(rt.view.get("NoteRecord", "n1"), undefined);
  });
  it("pin-note / unpin-note", () => {
    const rt = world();
    ok(rt, "pin-note", { pinId: "p1", noteId: "n1", ownerHandle: OWNER, pinnedAt: T1 });
    rejects(rt, "pin-note", { pinId: "p2", noteId: "n1", ownerHandle: OWNER, pinnedAt: T1 }, "ALREADY_PINNED");
    rejects(rt, "pin-note", { pinId: "p3", noteId: "n2", ownerHandle: "owner-b2", pinnedAt: T1 }, "OWNER_MISMATCH");
    ok(rt, "unpin-note", { objectToDeleteParameter: "p1" });
    rejects(rt, "unpin-note", { objectToDeleteParameter: "p1" }, "OBJECT_NOT_FOUND");
  });
  it("create-label / rename-label / delete-label", () => {
    const rt = world();
    rejects(rt, "create-label", { labelId: "l2", ownerHandle: OWNER, name: "home", createdAt: T0 }, "LABEL_NAME_TAKEN");
    rejects(rt, "create-label", { labelId: "l2", ownerHandle: OWNER, name: "x".repeat(51), createdAt: T0 }, "PARAM_TOO_LONG:name");
    ok(rt, "create-label", { labelId: "l2", ownerHandle: OWNER, name: "Work", createdAt: T0 });
    rejects(rt, "rename-label", { objectToModifyParameter: "l2", name: "HOME", updatedAt: T1 }, "LABEL_NAME_TAKEN");
    ok(rt, "rename-label", { objectToModifyParameter: "l2", name: "Office", updatedAt: T1 });
    ok(rt, "add-note-label", { noteLabelId: "nl1", noteId: "n1", labelId: "l2", createdAt: T1 });
    rejects(rt, "delete-label", { objectToDeleteParameter: "l2" }, "LABEL_IN_USE");
    ok(rt, "delete-label", { objectToDeleteParameter: "l1" });
  });
  it("add-note-label / remove-note-label", () => {
    const rt = world();
    ok(rt, "add-note-label", { noteLabelId: "nl1", noteId: "n1", labelId: "l1", createdAt: T1 });
    rejects(rt, "add-note-label", { noteLabelId: "nl2", noteId: "n1", labelId: "l1", createdAt: T1 }, "LABEL_ALREADY_ON_NOTE");
    rejects(rt, "add-note-label", { noteLabelId: "nl3", noteId: "n1", labelId: "lx", createdAt: T1 }, "LABEL_NOT_FOUND");
    ok(rt, "remove-note-label", { objectToDeleteParameter: "nl1" });
  });
  it("create-checklist / update-checklist / delete-checklist", () => {
    const rt = world();
    rejects(rt, "create-checklist", { checklistId: "c2", noteId: "n2", hideCheckedItems: false, createdAt: T0 }, "CHECKLIST_EXISTS");
    rejects(rt, "create-checklist", { checklistId: "c2", noteId: "n1", hideCheckedItems: false, createdAt: T0 }, "NOTE_NOT_CHECKLIST");
    ok(rt, "update-checklist", { objectToModifyParameter: "c1", hideCheckedItems: true, updatedAt: T1 });
    ok(rt, "add-checklist-item", { itemId: "i1", checklistId: "c1", text: "socks", position: 0, createdAt: T1 });
    rejects(rt, "delete-checklist", { objectToDeleteParameter: "c1" }, "CHECKLIST_NOT_EMPTY");
    ok(rt, "delete-checklist-item", { objectToDeleteParameter: "i1" });
    ok(rt, "delete-checklist", { objectToDeleteParameter: "c1" });
  });
  it("checklist items: add / update / check / delete", () => {
    const rt = world();
    ok(rt, "add-checklist-item", { itemId: "i1", checklistId: "c1", text: "clothes", position: 0, createdAt: T1 });
    ok(rt, "add-checklist-item", { itemId: "i2", checklistId: "c1", text: "socks", position: 1, parentItemId: "i1", createdAt: T1 });
    rejects(rt, "add-checklist-item", { itemId: "i3", checklistId: "c1", text: "x", position: 2, parentItemId: "i2", createdAt: T1 }, "INDENT_ONE_LEVEL_ONLY");
    rejects(rt, "add-checklist-item", { itemId: "i3", checklistId: "c1", text: "x", position: -1, createdAt: T1 }, "POSITION_NEGATIVE");
    assert.equal(rt.view.get("ChecklistItem", "i1")?.isChecked, false);
    ok(rt, "update-checklist-item", { objectToModifyParameter: "i1", text: "warm clothes", updatedAt: T1 });
    rejects(rt, "update-checklist-item", { objectToModifyParameter: "i1", updatedAt: T1 }, "NOTHING_TO_UPDATE");
    ok(rt, "check-checklist-item", { objectToModifyParameter: "i2", isChecked: true, checkedAt: T1, updatedAt: T1 });
    rejects(rt, "check-checklist-item", { objectToModifyParameter: "i2", isChecked: true, updatedAt: T1 }, "CHECKED_AT_REQUIRED");
    rejects(rt, "delete-checklist-item", { objectToDeleteParameter: "i1" }, "ITEM_HAS_CHILDREN");
    ok(rt, "delete-checklist-item", { objectToDeleteParameter: "i2" });
  });
  it("reminders: set / update / dismiss / delete (with a Yotei event reference)", () => {
    const rt = world();
    ok(rt, "set-reminder", { reminderId: "r1", noteId: "n1", ownerHandle: OWNER, remindAt: LATER, recurrence: "weekly", state: "scheduled", yoteiEventId: "ev-1", createdAt: T1 });
    rejects(rt, "set-reminder", { reminderId: "r2", noteId: "n1", ownerHandle: OWNER, remindAt: LATER, recurrence: "none", state: "scheduled", createdAt: T1 }, "REMINDER_EXISTS");
    rejects(rt, "set-reminder", { reminderId: "r3", noteId: "n2", ownerHandle: OWNER, remindAt: T0, recurrence: "none", state: "scheduled", createdAt: T1 }, "REMINDER_IN_PAST");
    rejects(rt, "set-reminder", { reminderId: "r3", noteId: "n2", ownerHandle: OWNER, remindAt: LATER, recurrence: "hourly", state: "scheduled", createdAt: T1 }, "PARAM_NOT_ALLOWED:recurrence");
    ok(rt, "update-reminder", { objectToModifyParameter: "r1", remindAt: "2026-12-21T09:00:00.000Z", recurrence: "none", updatedAt: T1 });
    ok(rt, "dismiss-reminder", { objectToModifyParameter: "r1", state: "dismissed", updatedAt: T1 });
    rejects(rt, "dismiss-reminder", { objectToModifyParameter: "r1", state: "dismissed", updatedAt: T1 }, "REMINDER_NOT_SCHEDULED");
    rejects(rt, "update-reminder", { objectToModifyParameter: "r1", remindAt: LATER, recurrence: "none", updatedAt: T1 }, "REMINDER_NOT_SCHEDULED");
    ok(rt, "delete-reminder", { objectToDeleteParameter: "r1" });
  });
  it("share-note is gated by KOTOBA-164; revoke and delete", () => {
    const rt = world();
    const base = { shareId: "s1", noteId: "n1", granteePersonId: "person-b2", state: "active", actorKind: "human", ownerConfirmed: false, createdAt: T1 };
    // Owned-org share: notice record, a person must act.
    rejects(rt, "share-note", { ...base, audience: "owned-org", actorKind: "agent" }, "CONSENT_HUMAN_ONLY");
    ok(rt, "share-note", { ...base, audience: "owned-org" });
    assert.equal(rt.view.get("NoteShare", "s1")?.consentScope, "notice-record");
    // External link: explicit consent record that has not expired.
    rejects(rt, "share-note", { ...base, shareId: "s2", granteePersonId: "person-c3", audience: "external-link" }, "CONSENT_RECORD_MISSING");
    rejects(rt, "share-note", { ...base, shareId: "s2", granteePersonId: "person-c3", audience: "external-link", ...CONSENT, consentExpiresAt: T0 }, "CONSENT_EXPIRED");
    ok(rt, "share-note", { ...base, shareId: "s2", granteePersonId: "person-c3", audience: "external-link", ...CONSENT });
    assert.equal(rt.view.get("NoteShare", "s2")?.consentScope, "explicit-per-operation");
    // External send cannot be recalled: owner-only, needs the person's own confirmation.
    rejects(rt, "share-note", { ...base, shareId: "s3", granteePersonId: "person-d4", audience: "external-send", ...CONSENT }, "CONSENT_OWNER_CONFIRMATION_REQUIRED");
    ok(rt, "share-note", { ...base, shareId: "s3", granteePersonId: "person-d4", audience: "external-send", ...CONSENT, ownerConfirmed: true });
    assert.equal(rt.view.get("NoteShare", "s3")?.consentScope, "owner-only");
    rejects(rt, "share-note", { ...base, shareId: "s4" , audience: "owned-org" }, "ALREADY_SHARED");
    rejects(rt, "delete-note-share", { objectToDeleteParameter: "s1" }, "REVOKE_BEFORE_DELETE");
    ok(rt, "revoke-note-share", { objectToModifyParameter: "s1", state: "revoked", revokedAt: T1 });
    rejects(rt, "revoke-note-share", { objectToModifyParameter: "s1", state: "revoked", revokedAt: T1 }, "SHARE_NOT_ACTIVE");
    ok(rt, "delete-note-share", { objectToDeleteParameter: "s1" });
  });
  it("VALIDATE_ONLY writes nothing; Green-Cross and Credential Cards fail closed", () => {
    const rt = createDomainOsdkRuntime();
    const p = { noteId: "n1", ownerHandle: OWNER, body: "x", kind: "text", color: "default", createdAt: T0 };
    assert.equal(rt.apply("create-note", p, { mode: "VALIDATE_ONLY", now: NOW }).ok, true);
    assert.equal(rt.view.list("NoteRecord").length, 0);
    assert.equal(rt.execute("create-note", { ...p, egressPermitted: true }, NOW).ok, false);
    assert.equal(rt.execute("create-note", { ...p, token: "x" }, NOW).ok, false);
    assert.equal(rt.execute("create-note", { ...p, body: ["ghp", "syntheticTest00000000000000000"].join("_") }, NOW).ok, false);
    assert.deepEqual(rt.execute("create-note", { ...p, extra: 1 }, NOW), { ok: false, code: "PARAM_UNDECLARED:extra" });
    assert.deepEqual(rt.execute("no-such-action", p, NOW), { ok: false, code: "UNKNOWN_ACTION" });
  });
});

after(() => {
  const declared = Object.keys(readIr("ontology.json").ontology.actionTypes).sort();
  assert.deepEqual([...covered].sort(), declared, "every declared action has an accepted case");
});
