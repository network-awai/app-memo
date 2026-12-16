import type { Osdk } from "@osdk/client";
import type { Note } from "@memo/osdk";
import { useFunction } from "../awai-osdk/osdk.js";
import { formatDate } from "../awai-osdk/ui.js";
import type { MemoData } from "../App.js";

type NoteObj = Osdk.Instance<Note>;

export function NoteGrid(props: { title: string; notes: NoteObj[]; data: MemoData; onOpen: (noteId: string) => void; empty?: string }) {
  return (
    <section aria-label={props.title}>
      <h2 className="kit-section-title">{props.title}</h2>
      {props.notes.length === 0 && props.empty ? <p className="awai-muted">{props.empty}</p> : null}
      <ul className="memo-grid">
        {props.notes.map((n) => (
          <li key={n.noteId}>
            <NoteCard note={n} data={props.data} onOpen={props.onOpen} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ChecklistSummary(props: { checklistId: string }) {
  const p = useFunction<{ checked: number; total: number; items: Array<{ $primaryKey: string }> }>("checklistProgress", { checklistId: props.checklistId });
  if (!p.data || p.data.total === 0) return null;
  return (
    <span className="awai-caption">
      {p.data.checked} / {p.data.total} 完了
    </span>
  );
}

export function noteTitle(n: NoteObj): string {
  return (n.derivedTitle as string | undefined) || (n.kind === "checklist" ? "リスト" : "メモ");
}

function NoteCard(props: { note: NoteObj; data: MemoData; onOpen: (id: string) => void }) {
  const n = props.note;
  const id = n.noteId as string;
  const labels = props.data.noteLabels.filter((x) => x.noteId === id).map((x) => props.data.labels.find((l) => l.labelId === x.labelId)?.name).filter(Boolean);
  const checklist = props.data.checklists.find((c) => c.noteId === id);
  const items = checklist ? props.data.items.filter((i) => i.checklistId === checklist.checklistId).sort((a, b) => Number(a.position) - Number(b.position)).slice(0, 4) : [];
  const reminder = props.data.reminders.find((r) => r.noteId === id && r.state === "scheduled");
  const pinned = props.data.pins.some((p) => p.noteId === id);
  const shared = props.data.shares.some((s) => s.noteId === id && s.state === "active");
  const rest = n.kind === "text" ? String(n.body ?? "").split(/\r?\n/).slice(1).join("\n").trim() : "";
  const title = noteTitle(n);
  return (
    <button type="button" className={`memo-card memo-color-${n.color ?? "default"}`} onClick={() => props.onOpen(id)} aria-label={`${title}${pinned ? "（固定）" : ""}を開く`}>
      <strong className="memo-card-title">{title}</strong>
      {rest ? <span className="memo-card-body">{rest}</span> : null}
      {items.length ? (
        <ul className="memo-card-items" aria-hidden="true">
          {items.map((i) => (
            <li key={i.itemId} className={i.isChecked ? "memo-checked" : undefined}>
              {i.isChecked ? "☑" : "☐"} {i.text}
            </li>
          ))}
        </ul>
      ) : null}
      {checklist ? <ChecklistSummary checklistId={checklist.checklistId as string} /> : null}
      <span className="kit-row">
        {pinned ? <span className="kit-chip">固定</span> : null}
        {reminder ? <span className="kit-chip">⏰ {formatDate(reminder.remindAt as string)}</span> : null}
        {shared ? <span className="kit-chip">共有中</span> : null}
        {labels.map((l) => (
          <span key={l} className="kit-chip">
            {l}
          </span>
        ))}
      </span>
    </button>
  );
}
