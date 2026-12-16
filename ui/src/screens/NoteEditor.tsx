import { useState } from "react";
import type { Osdk } from "@osdk/client";
import {
  archiveNote,
  createChecklist,
  createNote,
  deleteNoteForever,
  pinNote,
  restoreNote,
  setNoteColor,
  trashNote,
  unarchiveNote,
  unpinNote,
  updateNote,
  type Note,
} from "@memo/osdk";
import { newId, nowIso, useAction, useAwai } from "../awai-osdk/osdk.js";
import { Dialog, Field } from "../awai-osdk/ui.js";
import { COLORS, type NoteColor } from "../lib.js";
import type { MemoData } from "../App.js";
import { noteTitle } from "./NoteGrid.js";
import { ChecklistBlock, LabelsBlock, ReminderBlock, ShareBlock, useCleanup } from "./NoteParts.js";

type NoteObj = Osdk.Instance<Note>;

export function NewNote(props: { kind: "text" | "checklist"; onClose: () => void; onCreated: (noteId: string) => void }) {
  const { me } = useAwai();
  const [body, setBody] = useState("");
  const create = useAction(createNote);
  const list = useAction(createChecklist);
  async function save() {
    const noteId = newId("note");
    const createdAt = nowIso();
    if (!(await create.run({ noteId, ownerHandle: me, body, kind: props.kind, color: "default", createdAt }))) return;
    if (props.kind === "checklist" && !(await list.run({ checklistId: newId("list"), noteId, hideCheckedItems: false, createdAt }))) return;
    props.onCreated(noteId);
  }
  return (
    <Dialog
      title={props.kind === "text" ? "メモを書く" : "リストを作る"}
      onClose={props.onClose}
      footer={
        <>
          <button type="button" className="awai-button awai-button--text" onClick={props.onClose}>
            やめる
          </button>
          <button type="button" className="awai-button awai-button--primary" disabled={create.isPending} onClick={() => void save()}>
            作る
          </button>
        </>
      }
    >
      {props.kind === "text" ? (
        <Field label="メモ" hint="1行目がタイトルになります。">
          {(id) => <textarea id={id} rows={6} value={body} onChange={(e) => setBody(e.target.value)} />}
        </Field>
      ) : (
        <Field label="リストの名前" hint="項目は作ったあとで足せます。">
          {(id) => <input id={id} value={body} onChange={(e) => setBody(e.target.value)} placeholder="例：買い物" />}
        </Field>
      )}
    </Dialog>
  );
}

export function NoteEditor(props: { note: NoteObj; data: MemoData; onClose: () => void }) {
  const { me } = useAwai();
  const n = props.note;
  const id = n.noteId as string;
  const [body, setBody] = useState(String(n.body ?? ""));
  const update = useAction(updateNote);
  const color = useAction(setNoteColor);
  const pin = useAction(pinNote);
  const unpin = useAction(unpinNote);
  const archive = useAction(archiveNote);
  const unarchive = useAction(unarchiveNote);
  const trash = useAction(trashNote);
  const restore = useAction(restoreNote);
  const forever = useAction(deleteNoteForever);
  const cleanup = useCleanup(props.data);
  const pinRow = props.data.pins.find((p) => p.noteId === id);
  const trashed = n.state === "trashed";

  async function unpinFirst() {
    return !pinRow || (await unpin.run({ objectToDeleteParameter: pinRow.pinId }));
  }
  async function close() {
    if (!trashed && body !== String(n.body ?? "")) await update.run({ objectToModifyParameter: id, body, updatedAt: nowIso() }, "メモを保存しました。");
    props.onClose();
  }

  return (
    <Dialog
      title={noteTitle(n)}
      onClose={() => void close()}
      footer={
        <>
          {n.state === "active" ? (
            <>
              <button type="button" className="awai-button awai-button--text" onClick={async () => (await unpinFirst()) && (await archive.run({ objectToModifyParameter: id, state: "archived", updatedAt: nowIso(), archivedAt: nowIso() }, "アーカイブしました。")) && props.onClose()}>
                アーカイブ
              </button>
              <button type="button" className="awai-button awai-button--text" onClick={async () => (await unpinFirst()) && (await trash.run({ objectToModifyParameter: id, state: "trashed", updatedAt: nowIso(), trashedAt: nowIso() }, "ゴミ箱に入れました。")) && props.onClose()}>
                ゴミ箱へ
              </button>
            </>
          ) : null}
          {n.state === "archived" ? (
            <>
              <button type="button" className="awai-button awai-button--text" onClick={() => void unarchive.run({ objectToModifyParameter: id, state: "active", updatedAt: nowIso() }, "アーカイブから戻しました。")}>
                アーカイブから戻す
              </button>
              <button type="button" className="awai-button awai-button--text" onClick={async () => (await trash.run({ objectToModifyParameter: id, state: "trashed", updatedAt: nowIso(), trashedAt: nowIso() }, "ゴミ箱に入れました。")) && props.onClose()}>
                ゴミ箱へ
              </button>
            </>
          ) : null}
          {trashed ? (
            <>
              <button type="button" className="awai-button awai-button--text" onClick={() => void restore.run({ objectToModifyParameter: id, state: "active", updatedAt: nowIso() }, "ゴミ箱から戻しました。")}>
                戻す
              </button>
              <button
                type="button"
                className="awai-button awai-button--text"
                onClick={async () => {
                  // Delete forever: first remove what hangs off the note (one action each), then the note.
                  if (!(await cleanup(id))) return;
                  if (await forever.run({ objectToDeleteParameter: id }, "メモを完全に削除しました。")) props.onClose();
                }}
              >
                完全に削除
              </button>
            </>
          ) : null}
          <button type="button" className="awai-button awai-button--primary" onClick={() => void close()}>
            保存して閉じる
          </button>
        </>
      }
    >
      {trashed ? <p className="awai-status">ゴミ箱のメモです。変えるには先に戻してください。</p> : null}
      <Field label={n.kind === "checklist" ? "リストの名前" : "メモ"}>
        {(fid) => (n.kind === "checklist" ? <input id={fid} value={body} disabled={trashed} onChange={(e) => setBody(e.target.value)} /> : <textarea id={fid} rows={6} value={body} disabled={trashed} onChange={(e) => setBody(e.target.value)} />)}
      </Field>
      {n.kind === "checklist" ? <ChecklistBlock note={n} data={props.data} readOnly={trashed} /> : null}
      {!trashed ? (
        <>
          <div className="kit-row">
            {n.state === "active" ? (
              <button
                type="button"
                className="awai-button awai-button--tonal"
                aria-pressed={!!pinRow}
                onClick={() => void (pinRow ? unpin.run({ objectToDeleteParameter: pinRow.pinId }, "固定を外しました。") : pin.run({ pinId: newId("pin"), noteId: id, ownerHandle: me, pinnedAt: nowIso() }, "上に固定しました。"))}
              >
                {pinRow ? "固定を外す" : "上に固定"}
              </button>
            ) : null}
          </div>
          <fieldset className="awai-field memo-fieldset">
            <legend>色</legend>
            <div className="kit-row" role="radiogroup" aria-label="メモの色">
              {(Object.keys(COLORS) as NoteColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={(n.color ?? "default") === c}
                  aria-label={COLORS[c]}
                  className={`memo-color-choice memo-color-${c}`}
                  onClick={() => (c === n.color ? undefined : void color.run({ objectToModifyParameter: id, color: c, updatedAt: nowIso() }, `色を「${COLORS[c]}」にしました。`))}
                />
              ))}
            </div>
          </fieldset>
          <LabelsBlock note={n} data={props.data} />
          <ReminderBlock note={n} data={props.data} />
          <ShareBlock note={n} data={props.data} />
        </>
      ) : null}
    </Dialog>
  );
}
