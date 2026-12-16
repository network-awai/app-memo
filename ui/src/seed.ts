// Synthetic sample data (no real people, places or contact data), applied through the same OSDK
// actions as the screens.
import { addChecklistItem, addNoteLabel, createChecklist, createLabel, createNote, pinNote, setReminder } from "@memo/osdk";
import { yoteiEventIdFor } from "./lib.js";

export type SeedStep = readonly [definition: unknown, params: Record<string, unknown>];
export const SAMPLE_NOTE_ID = "note-sample-kaimono";

export function sampleSteps(me: string, now = new Date()): SeedStep[] {
  const t = now.toISOString();
  const soon = new Date(now.getTime() + 3 * 3_600_000).toISOString();
  const s: SeedStep[] = [];
  const note = (noteId: string, body: string, kind: "text" | "checklist", color: string) => s.push([createNote, { noteId, ownerHandle: me, body, kind, color, createdAt: t }]);
  s.push([createLabel, { labelId: "label-sample-ie", ownerHandle: me, name: "家", createdAt: t }]);
  s.push([createLabel, { labelId: "label-sample-shigoto", ownerHandle: me, name: "仕事", createdAt: t }]);
  note(SAMPLE_NOTE_ID, "買い物", "checklist", "yellow");
  s.push([createChecklist, { checklistId: "list-sample-kaimono", noteId: SAMPLE_NOTE_ID, hideCheckedItems: false, createdAt: t }]);
  ["牛乳", "たまご", "パン"].forEach((text, position) => s.push([addChecklistItem, { itemId: `item-sample-${position}`, checklistId: "list-sample-kaimono", text, position, createdAt: t }]));
  s.push([addChecklistItem, { itemId: "item-sample-3", checklistId: "list-sample-kaimono", text: "全粒粉", position: 3, parentItemId: "item-sample-2", createdAt: t }]);
  s.push([addNoteLabel, { noteLabelId: "nl-sample-1", noteId: SAMPLE_NOTE_ID, labelId: "label-sample-ie", createdAt: t }]);
  s.push([pinNote, { pinId: "pin-sample-1", noteId: SAMPLE_NOTE_ID, ownerHandle: me, pinnedAt: t }]);
  note("note-sample-idea", "企画のアイデア\n・朝の散歩を記録するアプリ\n・図書館の返却日のお知らせ", "text", "teal");
  s.push([addNoteLabel, { noteLabelId: "nl-sample-2", noteId: "note-sample-idea", labelId: "label-sample-shigoto", createdAt: t }]);
  note("note-sample-gomi", "ごみ出し\n燃えるごみは火曜と金曜", "text", "default");
  s.push([setReminder, { reminderId: "remind-sample-1", noteId: "note-sample-gomi", ownerHandle: me, remindAt: soon, recurrence: "weekly", state: "scheduled", yoteiEventId: yoteiEventIdFor("remind-sample-1"), createdAt: t }]);
  note("note-sample-book", "読みたい本\n星の地図、海辺の時間", "text", "purple");
  return s;
}
