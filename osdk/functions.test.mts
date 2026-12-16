// Every Memo Function (query type) has a test; the last check fails when one is missing.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { QUERY_TYPES } from "./functions.mts";
import { RuleError, type Params } from "./ontology-runtime.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const OWNER = "owner-a1";
const covered = new Set<string>();

function seeded() {
  const rt = createDomainOsdkRuntime();
  const run = (a: string, p: Params) => {
    const r = rt.execute(a, p, NOW);
    assert.equal(r.ok, true, `${a}: ${r.ok ? "" : r.code}`);
  };
  const note = (id: string, body: string, at: string, kind = "text") =>
    run("create-note", { noteId: id, ownerHandle: OWNER, body, kind, color: "default", createdAt: at });
  note("n1", "Groceries", "2026-12-16T01:00:00.000Z");
  note("n2", "Trip", "2026-12-16T02:00:00.000Z", "checklist");
  note("n3", "Ideas", "2026-12-16T03:00:00.000Z");
  note("n4", "Old", "2026-12-16T04:00:00.000Z");
  run("create-note", { noteId: "o1", ownerHandle: "owner-b2", body: "Groceries", kind: "text", color: "default", createdAt: "2026-12-16T05:00:00.000Z" });
  run("create-label", { labelId: "l1", ownerHandle: OWNER, name: "Home", createdAt: "2026-12-16T01:00:00.000Z" });
  run("add-note-label", { noteLabelId: "a1", noteId: "n1", labelId: "l1", createdAt: "2026-12-16T05:00:00.000Z" });
  run("add-note-label", { noteLabelId: "a2", noteId: "n3", labelId: "l1", createdAt: "2026-12-16T05:00:00.000Z" });
  run("add-note-label", { noteLabelId: "a3", noteId: "n4", labelId: "l1", createdAt: "2026-12-16T05:00:00.000Z" });
  run("archive-note", { objectToModifyParameter: "n4", state: "archived", archivedAt: "2026-12-16T06:00:00.000Z", updatedAt: "2026-12-16T06:00:00.000Z" });
  run("pin-note", { pinId: "p1", noteId: "n1", ownerHandle: OWNER, pinnedAt: "2026-12-16T06:00:00.000Z" });
  run("pin-note", { pinId: "p3", noteId: "n3", ownerHandle: OWNER, pinnedAt: "2026-12-16T07:00:00.000Z" });
  run("create-checklist", { checklistId: "c1", noteId: "n2", hideCheckedItems: false, createdAt: "2026-12-16T02:00:00.000Z" });
  run("add-checklist-item", { itemId: "i1", checklistId: "c1", text: "Passport", position: 1, createdAt: "2026-12-16T02:00:00.000Z" });
  run("add-checklist-item", { itemId: "i2", checklistId: "c1", text: "Charger", position: 0, createdAt: "2026-12-16T02:00:00.000Z" });
  run("check-checklist-item", { objectToModifyParameter: "i2", isChecked: true, checkedAt: "2026-12-16T03:00:00.000Z", updatedAt: "2026-12-16T03:00:00.000Z" });
  run("set-reminder", { reminderId: "r1", noteId: "n1", ownerHandle: OWNER, remindAt: "2026-12-16T10:00:00.000Z", recurrence: "none", state: "scheduled", createdAt: "2026-12-16T05:00:00.000Z" });
  run("set-reminder", { reminderId: "r2", noteId: "n3", ownerHandle: OWNER, remindAt: "2026-12-16T09:30:00.000Z", recurrence: "daily", state: "scheduled", yoteiEventId: "ev-7", createdAt: "2026-12-16T05:00:00.000Z" });
  run("set-reminder", { reminderId: "r3", noteId: "n2", ownerHandle: OWNER, remindAt: "2026-12-18T09:00:00.000Z", recurrence: "none", state: "scheduled", createdAt: "2026-12-16T05:00:00.000Z" });
  return rt;
}
const ids = (rows: unknown, key = "noteId") => (rows as Array<Record<string, unknown>>).map((r) => r[key]);
const q = (rt: ReturnType<typeof seeded>, name: string, p: Params) => {
  covered.add(name);
  return rt.query(name, p);
};

describe("Memo Functions", () => {
  it("notesByLabel: active notes with the label, archived on request, never trashed", () => {
    const rt = seeded();
    assert.deepEqual(ids(q(rt, "notesByLabel", { labelId: "l1" })), ["n3", "n1"]);
    assert.deepEqual(ids(q(rt, "notesByLabel", { labelId: "l1", includeArchived: true })), ["n4", "n3", "n1"]);
    assert.throws(() => q(rt, "notesByLabel", {}), (e) => e instanceof RuleError && e.code === "QUERY_PARAM_REQUIRED:labelId");
  });
  it("pinnedNotes: most recently pinned first, only the owner's", () => {
    const rt = seeded();
    assert.deepEqual(ids(q(rt, "pinnedNotes", { ownerHandle: OWNER })), ["n3", "n1"]);
    assert.deepEqual(ids(q(rt, "pinnedNotes", { ownerHandle: "owner-b2" })), []);
  });
  it("remindersDue: scheduled, due by asOf (+ look-ahead), not trashed, soonest first", () => {
    const rt = seeded();
    assert.deepEqual(ids(q(rt, "remindersDue", { ownerHandle: OWNER, asOf: "2026-12-16T09:45:00.000Z" }), "reminderId"), ["r2"]);
    assert.deepEqual(ids(q(rt, "remindersDue", { ownerHandle: OWNER, asOf: "2026-12-16T09:45:00.000Z", lookAheadMinutes: 30 }), "reminderId"), ["r2", "r1"]);
    rt.execute("unpin-note", { objectToDeleteParameter: "p3" }, NOW);
    rt.execute("trash-note", { objectToModifyParameter: "n3", state: "trashed", trashedAt: "2026-12-16T08:00:00.000Z", updatedAt: "2026-12-16T08:00:00.000Z" }, NOW);
    assert.deepEqual(ids(q(rt, "remindersDue", { ownerHandle: OWNER, asOf: "2026-12-16T09:45:00.000Z", lookAheadMinutes: 30 }), "reminderId"), ["r1"]);
  });
  it("searchNotes: title, body, checklist items and label names", () => {
    const rt = seeded();
    assert.deepEqual(ids(q(rt, "searchNotes", { ownerHandle: OWNER, text: "passport" })), ["n2"]);
    assert.deepEqual(ids(q(rt, "searchNotes", { ownerHandle: OWNER, text: "home" })).sort(), ["n1", "n3", "n4"]);
    assert.deepEqual(ids(q(rt, "searchNotes", { ownerHandle: OWNER, text: "groceries" })), ["n1"]);
    assert.deepEqual(ids(q(rt, "searchNotes", { ownerHandle: OWNER, text: "  " })), []);
  });
  it("notesInPlace: active / archived / trashed", () => {
    const rt = seeded();
    assert.deepEqual(ids(q(rt, "notesInPlace", { ownerHandle: OWNER, state: "archived" })), ["n4"]);
    assert.equal((q(rt, "notesInPlace", { ownerHandle: OWNER, state: "active" }) as unknown[]).length, 3);
    assert.deepEqual(ids(q(rt, "notesInPlace", { ownerHandle: OWNER, state: "trashed" })), []);
  });
  it("checklistProgress: position order and counts", () => {
    const rt = seeded();
    const r = q(rt, "checklistProgress", { checklistId: "c1" }) as { checked: number; total: number; items: unknown[] };
    assert.equal(r.checked, 1);
    assert.equal(r.total, 2);
    assert.deepEqual(ids(r.items, "itemId"), ["i2", "i1"]);
  });
});

after(() => {
  assert.deepEqual([...covered].sort(), Object.keys(QUERY_TYPES).sort(), "every Function has a test");
});
