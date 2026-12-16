// Main flows of this app for the Awai OS VM walkthrough (test/vm/walkthrough.mts).
export type Step = { name: string; shot?: string; timeoutMs?: number; pick?: "first" | "last"; front?: string } & (
  | { tap: string | RegExp }
  | { see: string | RegExp }
  | { text: string }
  | { key: number }
  | { swipe: "up" | "down" }
  | { intent: { objectType: string; primaryKey: string; draft?: Record<string, string | number | boolean> } }
  | { wait: number }
);

export const APP = { wamei: "memo", packageId: "network.awai.memo", ready: "メモはまだありません" } as const;

export const STEPS: Step[] = [
  { name: "notes, empty", see: "メモはまだありません", shot: "empty" },
  { name: "synthetic sample data", tap: "例のメモを入れて試す" },
  { name: "note grid with a pinned list (pinnedNotes, notesInPlace)", see: "買い物（固定）を開く", timeoutMs: 30000, shot: "grid" },
  { name: "open the pinned checklist (checklistProgress)", tap: "買い物（固定）を開く", shot: "checklist" },
  { name: "check an item", tap: "牛乳を完了にする", wait: 1200, shot: "checked" },
  { name: "colors, labels, reminder and sharing", swipe: "up", shot: "editor-more" },
  { name: "more of the editor", swipe: "up", shot: "editor-share" },
  { name: "close the note", tap: "保存して閉じる" },
  { name: "search (searchNotes)", tap: "メモを検索" },
  { name: "type a search", text: "x" },
  { name: "search results", wait: 1200, shot: "search" },
  { name: "reminders (remindersDue)", tap: /^リマインダー/, pick: "last", shot: "reminders" },
  { name: "labels", tap: "ラベル", pick: "last", shot: "labels" },
  { name: "archive", tap: "アーカイブ", pick: "last", shot: "archive" },
  { name: "trash", tap: "ゴミ箱", pick: "last", shot: "trash" },
  { name: "back to notes", tap: "メモ", pick: "last" },
  { name: "new note", tap: "＋ メモ", shot: "new-note" },
  { name: "type a note", text: "VM walk note" },
  { name: "create it", tap: "作る", wait: 1500, shot: "new-note-editor" },
  { name: "set a reminder and hand it to 予定", tap: "設定して予定アプリに入れる", timeoutMs: 20000 },
  { name: "予定 shows the reminder as an event draft", see: /予定を追加$/, timeoutMs: 30000, shot: "yotei-draft", front: "network.awai.yotei" },
];
