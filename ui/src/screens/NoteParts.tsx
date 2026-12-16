import { useCallback, useState } from "react";
import type { Osdk } from "@osdk/client";
import {
  addChecklistItem,
  addNoteLabel,
  checkChecklistItem,
  createLabel,
  deleteChecklist,
  deleteChecklistItem,
  deleteNoteShare,
  deleteReminder,
  dismissReminder,
  removeNoteLabel,
  revokeNoteShare,
  setReminder,
  shareNote,
  unpinNote,
  updateChecklist,
  updateChecklistItem,
  updateReminder,
  type Note,
} from "@memo/osdk";
import { newId, nowIso, useAction, useAwai, useFunction, useOpenApp } from "../awai-osdk/osdk.js";
import { openFailureText } from "../awai-osdk/host.js";
import { ConsentDialog, Field, formatDate, fromLocalInput, toLocalInput, type ConsentGrant } from "../awai-osdk/ui.js";
import { tierOf } from "../consent-tier.js";
import { AUDIENCE_JA, RECURRENCE_JA, tomorrowAt, yoteiEventIdFor, type ShareAudience } from "../lib.js";
import type { MemoData } from "../App.js";
import { noteTitle } from "./NoteGrid.js";

type NoteObj = Osdk.Instance<Note>;

export function ChecklistBlock(props: { note: NoteObj; data: MemoData; readOnly: boolean }) {
  const checklist = props.data.checklists.find((c) => c.noteId === props.note.noteId);
  const progress = useFunction<{ checked: number; total: number; items: Array<{ $primaryKey: string }> }>("checklistProgress", { checklistId: (checklist?.checklistId as string) ?? "" }, !!checklist);
  const [text, setText] = useState("");
  const [under, setUnder] = useState<string>("");
  const add = useAction(addChecklistItem);
  const check = useAction(checkChecklistItem);
  const edit = useAction(updateChecklistItem);
  const del = useAction(deleteChecklistItem);
  const setHide = useAction(updateChecklist);
  const delList = useAction(deleteChecklist);
  if (!checklist) return null;
  const cid = checklist.checklistId as string;
  const byId = new Map(props.data.items.map((i) => [i.itemId as string, i]));
  const items = (progress.data?.items ?? []).map((r) => byId.get(r.$primaryKey)).filter((i) => i !== undefined);
  const hide = checklist.hideCheckedItems === true;
  const shown = items.filter((i) => !(hide && i.isChecked));
  const top = items.filter((i) => !i.parentItemId);
  const nextPos = items.reduce((m, i) => Math.max(m, Number(i.position)), -1) + 1;

  async function move(i: (typeof items)[number], dir: -1 | 1) {
    const idx = items.indexOf(i);
    const other = items[idx + dir];
    if (!other) return;
    const t = nowIso();
    await edit.run({ objectToModifyParameter: i.itemId, position: other.position, updatedAt: t });
    await edit.run({ objectToModifyParameter: other.itemId, position: i.position, updatedAt: t }, "並び順を変えました。");
  }

  return (
    <fieldset className="awai-field memo-fieldset">
      <legend>
        リスト（{progress.data?.checked ?? 0} / {progress.data?.total ?? 0} 完了）
      </legend>
      <ul className="kit-list" aria-label="リストの項目">
        {shown.map((i) => (
          <li key={i.itemId} className={`kit-row${i.parentItemId ? " memo-indent" : ""}`}>
            <input
              type="checkbox"
              checked={i.isChecked === true}
              disabled={props.readOnly}
              aria-label={`${i.text}を完了にする`}
              onChange={(e) => void check.run({ objectToModifyParameter: i.itemId, isChecked: e.target.checked, ...(e.target.checked ? { checkedAt: nowIso() } : {}), updatedAt: nowIso() })}
            />
            <input
              className={`kit-grow${i.isChecked ? " memo-checked" : ""}`}
              defaultValue={i.text as string}
              disabled={props.readOnly}
              aria-label="項目の文"
              onBlur={(e) => (e.target.value !== i.text && e.target.value.trim() ? void edit.run({ objectToModifyParameter: i.itemId, text: e.target.value, updatedAt: nowIso() }, "項目を直しました。") : undefined)}
            />
            {!props.readOnly ? (
              <>
                <button type="button" className="awai-button awai-button--text kit-icon-button" aria-label={`${i.text}を上へ`} onClick={() => void move(i, -1)}>
                  ↑
                </button>
                <button type="button" className="awai-button awai-button--text kit-icon-button" aria-label={`${i.text}を削除`} onClick={() => void del.run({ objectToDeleteParameter: i.itemId })}>
                  ×
                </button>
              </>
            ) : null}
          </li>
        ))}
      </ul>
      {!props.readOnly ? (
        <>
          <div className="kit-row">
            <Field label="項目を足す">{(id) => <input id={id} value={text} onChange={(e) => setText(e.target.value)} />}</Field>
            <Field label="字下げ">
              {(id) => (
                <select id={id} value={under} onChange={(e) => setUnder(e.target.value)}>
                  <option value="">しない</option>
                  {top.map((i) => (
                    <option key={i.itemId} value={i.itemId as string}>
                      「{i.text}」の下
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <button
              type="button"
              className="awai-button awai-button--tonal"
              disabled={!text.trim()}
              onClick={async () => {
                if (await add.run({ itemId: newId("item"), checklistId: cid, text, position: nextPos, ...(under ? { parentItemId: under } : {}), createdAt: nowIso() })) setText("");
              }}
            >
              足す
            </button>
          </div>
          <div className="kit-row">
            <label>
              <input type="checkbox" aria-label="完了した項目を隠す" checked={hide} onChange={(e) => void setHide.run({ objectToModifyParameter: cid, hideCheckedItems: e.target.checked, updatedAt: nowIso() })} />
              完了した項目を隠す
            </label>
            {items.length === 0 ? (
              <button type="button" className="awai-button awai-button--text" onClick={() => void delList.run({ objectToDeleteParameter: cid }, "空のリストを削除しました。")}>
                リストを削除
              </button>
            ) : null}
          </div>
        </>
      ) : null}
    </fieldset>
  );
}

export function LabelsBlock(props: { note: NoteObj; data: MemoData }) {
  const { me } = useAwai();
  const id = props.note.noteId as string;
  const [name, setName] = useState("");
  const add = useAction(addNoteLabel);
  const remove = useAction(removeNoteLabel);
  const create = useAction(createLabel);
  const on = new Map(props.data.noteLabels.filter((x) => x.noteId === id).map((x) => [x.labelId as string, x.noteLabelId as string]));
  return (
    <fieldset className="awai-field memo-fieldset">
      <legend>ラベル</legend>
      <div className="kit-row">
        {props.data.labels.map((l) => (
          <label key={l.labelId} className="kit-chip">
            <input
              type="checkbox"
              aria-label={`ラベル「${l.name}」を付ける`}
              checked={on.has(l.labelId as string)}
              onChange={(e) => void (e.target.checked ? add.run({ noteLabelId: newId("nl"), noteId: id, labelId: l.labelId, createdAt: nowIso() }) : remove.run({ objectToDeleteParameter: on.get(l.labelId as string)! }))}
            />
            {l.name}
          </label>
        ))}
      </div>
      <div className="kit-row">
        <Field label="新しいラベル">{(fid) => <input id={fid} value={name} maxLength={50} onChange={(e) => setName(e.target.value)} />}</Field>
        <button
          type="button"
          className="awai-button awai-button--tonal"
          disabled={!name.trim()}
          onClick={async () => {
            const labelId = newId("label");
            if ((await create.run({ labelId, ownerHandle: me, name, createdAt: nowIso() })) && (await add.run({ noteLabelId: newId("nl"), noteId: id, labelId, createdAt: nowIso() }, `ラベル「${name}」を付けました。`))) setName("");
          }}
        >
          作って付ける
        </button>
      </div>
    </fieldset>
  );
}

/** A reminder is kept here and shown in 予定 as an event (Yotei owns the event; Memo keeps its id). */
export function ReminderBlock(props: { note: NoteObj; data: MemoData }) {
  const { me } = useAwai();
  const openApp = useOpenApp();
  const id = props.note.noteId as string;
  const current = props.data.reminders.find((r) => r.noteId === id && r.state === "scheduled");
  const [at, setAt] = useState(() => toLocalInput(((current?.remindAt as string | undefined) ?? tomorrowAt(9).toISOString())));
  const [recurrence, setRecurrence] = useState<keyof typeof RECURRENCE_JA>(((current?.recurrence as keyof typeof RECURRENCE_JA | undefined) ?? "none"));
  const set = useAction(setReminder);
  const change = useAction(updateReminder);
  const dismiss = useAction(dismissReminder);
  const del = useAction(deleteReminder);
  const past = props.data.reminders.filter((r) => r.noteId === id && r.state !== "scheduled");
  const toYotei = (eventId: string, remindAt: string) =>
    openApp({ app: "yotei", objectType: "CalendarEvent", primaryKey: eventId, draft: { title: `メモ：${noteTitle(props.note)}`.slice(0, 160), scheduledAt: remindAt, durationMinutes: 15 } });

  return (
    <fieldset className="awai-field memo-fieldset">
      <legend>リマインダー</legend>
      {current ? <p>⏰ {formatDate(current.remindAt as string)}・{RECURRENCE_JA[current.recurrence as keyof typeof RECURRENCE_JA]}</p> : null}
      <div className="kit-row">
        <Field label="日時">{(fid) => <input id={fid} type="datetime-local" value={at} onChange={(e) => setAt(e.target.value)} />}</Field>
        <Field label="繰り返し">
          {(fid) => (
            <select id={fid} value={recurrence} onChange={(e) => setRecurrence(e.target.value as keyof typeof RECURRENCE_JA)}>
              {Object.entries(RECURRENCE_JA).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>
      <div className="kit-row">
        {current ? (
          <>
            <button type="button" className="awai-button awai-button--tonal" onClick={() => { const iso = fromLocalInput(at); if (iso) void change.run({ objectToModifyParameter: current.reminderId, remindAt: iso, recurrence, updatedAt: nowIso() }, "リマインダーを変えました。"); }}>
              変える
            </button>
            <button type="button" className="awai-button awai-button--text" onClick={() => void toYotei(current.yoteiEventId as string, current.remindAt as string)}>
              予定アプリで見る
            </button>
            <button type="button" className="awai-button awai-button--text" onClick={() => void dismiss.run({ objectToModifyParameter: current.reminderId, state: "dismissed", updatedAt: nowIso() }, "リマインダーを済みにしました。")}>
              済みにする
            </button>
          </>
        ) : (
          <button
            type="button"
            className="awai-button awai-button--tonal"
            onClick={async () => {
              const iso = fromLocalInput(at);
              if (!iso) return;
              const reminderId = newId("remind");
              const yoteiEventId = yoteiEventIdFor(reminderId);
              if (await set.run({ reminderId, noteId: id, ownerHandle: me, remindAt: iso, recurrence, state: "scheduled", yoteiEventId, createdAt: nowIso() }, "リマインダーを設定しました。予定アプリで確かめて保存してください。")) await toYotei(yoteiEventId, iso);
            }}
          >
            設定して予定アプリに入れる
          </button>
        )}
      </div>
      {past.map((r) => (
        <div key={r.reminderId} className="kit-row">
          <span className="kit-grow awai-muted">済み：{formatDate(r.remindAt as string)}</span>
          <button type="button" className="awai-button awai-button--text" aria-label={`${formatDate(r.remindAt as string)}のリマインダーを削除`} onClick={() => void del.run({ objectToDeleteParameter: r.reminderId })}>
            削除
          </button>
        </div>
      ))}
    </fieldset>
  );
}

export function ShareBlock(props: { note: NoteObj; data: MemoData }) {
  const { host, notify } = useAwai();
  const openApp = useOpenApp();
  const id = props.note.noteId as string;
  const [audience, setAudience] = useState<ShareAudience>("owned-org");
  const [person, setPerson] = useState<{ personId: string; label: string } | null>(null);
  const share = useAction(shareNote);
  const revoke = useAction(revokeNoteShare);
  const del = useAction(deleteNoteShare);
  const list = props.data.shares.filter((s) => s.noteId === id);
  const tier = tierOf(audience);

  async function pick() {
    const r = await host.pickPerson();
    if ("error" in r) {
      if (r.error !== "cancelled") notify(openFailureText("renrakusaki", r.error));
      return;
    }
    setPerson(r);
  }
  async function consented(grant: ConsentGrant) {
    const p = person!;
    setPerson(null);
    await share.run(
      {
        shareId: newId("share"),
        noteId: id,
        granteePersonId: p.personId,
        audience,
        state: "active",
        actorKind: "human",
        ownerConfirmed: grant.ownerConfirmed,
        ...(tier === "explicit-per-operation" || tier === "owner-only" ? { consentRecordDigest: grant.consentRecordDigest, consentExpiresAt: grant.consentExpiresAt } : {}),
        createdAt: nowIso(),
      },
      `${p.label || "選んだ人"}と共有する記録を作りました。届けるのは Awai の共有機能です。`,
    );
  }

  return (
    <fieldset className="awai-field memo-fieldset">
      <legend>共有</legend>
      <ul className="kit-list">
        {list.map((s, i) => (
          <li key={s.shareId} className="kit-row">
            <span className="kit-grow">
              共有相手 {i + 1}・{AUDIENCE_JA[s.audience as ShareAudience]}
              {s.state === "revoked" ? "（止めました）" : ""}
            </span>
            <button type="button" className="awai-button awai-button--text" aria-label={`共有相手 ${i + 1}を連絡先アプリで見る`} onClick={() => void openApp({ app: "renrakusaki", objectType: "Person", primaryKey: s.granteePersonId as string })}>
              連絡先で見る
            </button>
            {s.state === "active" ? (
              <button type="button" className="awai-button awai-button--text" aria-label={`共有相手 ${i + 1}との共有を止める`} onClick={() => void revoke.run({ objectToModifyParameter: s.shareId, state: "revoked", revokedAt: nowIso() }, "共有を止めました。")}>
                止める
              </button>
            ) : (
              <button type="button" className="awai-button awai-button--text" aria-label={`共有相手 ${i + 1}の記録を削除`} onClick={() => void del.run({ objectToDeleteParameter: s.shareId }, "共有の記録を削除しました。")}>
                削除
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className="kit-row">
        <Field label="共有の範囲">
          {(fid) => (
            <select id={fid} value={audience} onChange={(e) => setAudience(e.target.value as ShareAudience)}>
              {(Object.keys(AUDIENCE_JA) as ShareAudience[]).map((a) => (
                <option key={a} value={a}>
                  {AUDIENCE_JA[a]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <button type="button" className="awai-button awai-button--tonal" onClick={() => void pick()}>
          連絡先から選んで共有
        </button>
      </div>
      {person ? (
        <ConsentDialog
          title="メモの共有"
          tier={tier}
          recipient={person.label || "選んだ人"}
          what={`メモ「${noteTitle(props.note)}」の内容（リストとラベルを含みます）`}
          subject={{ action: "share-note", audience, target: id }}
          onCancel={() => setPerson(null)}
          onConsent={consented}
        />
      ) : null}
    </fieldset>
  );
}

/** Before a note is deleted forever: remove its pin, labels, list, reminders and share records. */
export function useCleanup(data: MemoData) {
  const unpin = useAction(unpinNote);
  const removeLabel = useAction(removeNoteLabel);
  const delItem = useAction(deleteChecklistItem);
  const delList = useAction(deleteChecklist);
  const delReminder = useAction(deleteReminder);
  const revoke = useAction(revokeNoteShare);
  const delShare = useAction(deleteNoteShare);
  return useCallback(
    async (noteId: string) => {
      for (const p of data.pins.filter((x) => x.noteId === noteId)) if (!(await unpin.run({ objectToDeleteParameter: p.pinId }))) return false;
      for (const l of data.noteLabels.filter((x) => x.noteId === noteId)) if (!(await removeLabel.run({ objectToDeleteParameter: l.noteLabelId }))) return false;
      for (const c of data.checklists.filter((x) => x.noteId === noteId)) {
        const items = data.items.filter((i) => i.checklistId === c.checklistId).sort((a, b) => Number(!a.parentItemId) - Number(!b.parentItemId));
        for (const i of items) if (!(await delItem.run({ objectToDeleteParameter: i.itemId }))) return false;
        if (!(await delList.run({ objectToDeleteParameter: c.checklistId }))) return false;
      }
      for (const r of data.reminders.filter((x) => x.noteId === noteId)) if (!(await delReminder.run({ objectToDeleteParameter: r.reminderId }))) return false;
      for (const s of data.shares.filter((x) => x.noteId === noteId)) {
        if (s.state === "active" && !(await revoke.run({ objectToModifyParameter: s.shareId, state: "revoked", revokedAt: nowIso() }))) return false;
        if (!(await delShare.run({ objectToDeleteParameter: s.shareId }))) return false;
      }
      return true;
    },
    [data, unpin, removeLabel, delItem, delList, delReminder, revoke, delShare],
  );
}
