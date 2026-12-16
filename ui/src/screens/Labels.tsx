import { useState } from "react";
import { createLabel, deleteLabel, renameLabel } from "@memo/osdk";
import { newId, nowIso, useAction, useAwai } from "../awai-osdk/osdk.js";
import { Field } from "../awai-osdk/ui.js";
import type { MemoData } from "../App.js";

export function LabelsScreen(props: { data: MemoData; onShow: (labelId: string) => void }) {
  const { me } = useAwai();
  const [name, setName] = useState("");
  const create = useAction(createLabel);
  const rename = useAction(renameLabel);
  const del = useAction(deleteLabel);
  return (
    <section aria-labelledby="memo-labels">
      <h2 className="kit-section-title" id="memo-labels">
        ラベル
      </h2>
      <div className="kit-row">
        <Field label="新しいラベル">{(id) => <input id={id} value={name} maxLength={50} onChange={(e) => setName(e.target.value)} />}</Field>
        <button type="button" className="awai-button awai-button--tonal" disabled={!name.trim()} onClick={async () => (await create.run({ labelId: newId("label"), ownerHandle: me, name, createdAt: nowIso() }, `ラベル「${name}」を作りました。`)) && setName("")}>
          作る
        </button>
      </div>
      {props.data.labels.length === 0 ? <p className="awai-muted">ラベルはまだありません。</p> : null}
      <ul className="kit-list">
        {props.data.labels.map((l) => {
          const count = props.data.noteLabels.filter((x) => x.labelId === l.labelId).length;
          return (
            <li key={l.labelId} className="awai-card kit-row">
              <input
                className="kit-grow"
                defaultValue={l.name as string}
                aria-label={`ラベル「${l.name}」の名前`}
                onBlur={(e) => (e.target.value !== l.name ? void rename.run({ objectToModifyParameter: l.labelId, name: e.target.value, updatedAt: nowIso() }, "ラベルの名前を変えました。") : undefined)}
              />
              <button type="button" className="awai-button awai-button--text" onClick={() => props.onShow(l.labelId as string)}>
                メモを見る（{count}）
              </button>
              <button type="button" className="awai-button awai-button--text" aria-label={`ラベル「${l.name}」を削除`} onClick={() => void del.run({ objectToDeleteParameter: l.labelId }, "ラベルを削除しました。")}>
                削除
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
