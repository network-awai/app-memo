import { formatDate } from "../awai-osdk/ui.js";
import { RECURRENCE_JA } from "../lib.js";
import type { MemoData } from "../App.js";
import { noteTitle } from "./NoteGrid.js";

/** Reminders due within the next day (remindersDue), then every other scheduled reminder. */
export function RemindersScreen(props: { data: MemoData; dueIds: string[]; onOpen: (noteId: string) => void }) {
  const due = new Set(props.dueIds);
  const scheduled = props.data.reminders.filter((r) => r.state === "scheduled" && props.data.noteById.get(r.noteId as string)?.state !== "trashed");
  const later = scheduled.filter((r) => !due.has(r.reminderId as string)).sort((a, b) => String(a.remindAt).localeCompare(String(b.remindAt)));
  const soon = props.dueIds.map((id) => props.data.reminders.find((r) => r.reminderId === id)).filter((r) => r !== undefined);
  const row = (r: (typeof scheduled)[number]) => {
    const n = props.data.noteById.get(r.noteId as string);
    return (
      <li key={r.reminderId}>
        <button type="button" className="awai-card kit-item" onClick={() => props.onOpen(r.noteId as string)}>
          <span className="kit-item-main">
            <strong>{n ? noteTitle(n) : "メモ"}</strong>
            <span className="awai-caption awai-muted">
              ⏰ {formatDate(r.remindAt as string)}・{RECURRENCE_JA[r.recurrence as keyof typeof RECURRENCE_JA]}
            </span>
          </span>
        </button>
      </li>
    );
  };
  return (
    <>
      <section aria-labelledby="memo-due">
        <h2 className="kit-section-title" id="memo-due">
          もうすぐ（24時間以内）
        </h2>
        {soon.length ? <ul className="kit-list">{soon.map(row)}</ul> : <p className="awai-muted">もうすぐのリマインダーはありません。</p>}
      </section>
      <section aria-labelledby="memo-later">
        <h2 className="kit-section-title" id="memo-later">
          この先
        </h2>
        {later.length ? <ul className="kit-list">{later.map(row)}</ul> : <p className="awai-muted">ありません。</p>}
      </section>
    </>
  );
}
