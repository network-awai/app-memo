import { useMemo, useState } from "react";
import { useOsdkObjects } from "@osdk/react";
import { Checklist, ChecklistItem, Label, Note, NoteLabel, NotePin, NoteShare, Reminder } from "@memo/osdk";
import { useAwai, useFunction, useIncoming } from "./awai-osdk/osdk.js";
import { AppBar, BottomNav, Empty, type NavItem } from "./awai-osdk/ui.js";
import { NoteGrid } from "./screens/NoteGrid.js";
import { NoteEditor, NewNote } from "./screens/NoteEditor.js";
import { LabelsScreen } from "./screens/Labels.js";
import { RemindersScreen } from "./screens/Reminders.js";
import { SampleDataButton } from "./screens/SampleData.js";

type Tab = "notes" | "reminders" | "labels" | "archive" | "trash";
interface Ref {
  $primaryKey: string;
}

/** Lists every screen reads; the observable client shares one cached copy of each. */
export function useMemoObjects() {
  const notes = useOsdkObjects(Note, { pageSize: 5000 });
  const pins = useOsdkObjects(NotePin, { pageSize: 5000 });
  const labels = useOsdkObjects(Label, { pageSize: 1000 });
  const noteLabels = useOsdkObjects(NoteLabel, { pageSize: 10000 });
  const checklists = useOsdkObjects(Checklist, { pageSize: 5000 });
  const items = useOsdkObjects(ChecklistItem, { pageSize: 20000 });
  const reminders = useOsdkObjects(Reminder, { pageSize: 5000 });
  const shares = useOsdkObjects(NoteShare, { pageSize: 5000 });
  return useMemo(() => {
    const noteById = new Map((notes.data ?? []).map((n) => [n.noteId as string, n]));
    return {
      notes: notes.data ?? [],
      noteById,
      pins: pins.data ?? [],
      labels: [...(labels.data ?? [])].sort((a, b) => String(a.name).localeCompare(String(b.name), "ja")),
      noteLabels: noteLabels.data ?? [],
      checklists: checklists.data ?? [],
      items: items.data ?? [],
      reminders: reminders.data ?? [],
      shares: shares.data ?? [],
      loading: notes.isLoading && !notes.data,
    };
  }, [notes.data, notes.isLoading, pins.data, labels.data, noteLabels.data, checklists.data, items.data, reminders.data, shares.data]);
}
export type MemoData = ReturnType<typeof useMemoObjects>;

export function App() {
  const { me, notify } = useAwai();
  const data = useMemoObjects();
  const [tab, setTab] = useState<Tab>("notes");
  const [labelId, setLabelId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [creating, setCreating] = useState<"text" | "checklist" | null>(null);
  const [now] = useState(() => new Date().toISOString());

  useIncoming((ref) => {
    if (ref.objectType === "Note") setEditing(ref.primaryKey);
    else notify("この内容はメモアプリでは開けません。");
  });

  const q = search.trim();
  const found = useFunction<Ref[]>("searchNotes", { ownerHandle: me, text: q }, q.length > 0);
  const pinned = useFunction<Ref[]>("pinnedNotes", { ownerHandle: me });
  const active = useFunction<Ref[]>("notesInPlace", { ownerHandle: me, state: "active" });
  const archived = useFunction<Ref[]>("notesInPlace", { ownerHandle: me, state: "archived" }, tab === "archive");
  const trashed = useFunction<Ref[]>("notesInPlace", { ownerHandle: me, state: "trashed" }, tab === "trash");
  const byLabel = useFunction<Ref[]>("notesByLabel", { labelId: labelId ?? "", includeArchived: true }, labelId !== null);
  const due = useFunction<Ref[]>("remindersDue", { ownerHandle: me, asOf: now, lookAheadMinutes: 60 * 24 });

  const pick = (refs: Ref[] | undefined) => (refs ?? []).map((r) => data.noteById.get(r.$primaryKey)).filter((n) => n !== undefined);
  const pinnedIds = new Set((pinned.data ?? []).map((r) => r.$primaryKey));
  const label = labelId ? data.labels.find((l) => l.labelId === labelId) : undefined;

  const nav: NavItem<Tab>[] = [
    { id: "notes", label: "メモ" },
    { id: "reminders", label: "リマインダー", badge: due.data?.length || undefined },
    { id: "labels", label: "ラベル" },
    { id: "archive", label: "アーカイブ" },
    { id: "trash", label: "ゴミ箱" },
  ];

  let body;
  if (tab === "notes" && q) {
    body = <NoteGrid title={`「${q}」の検索結果`} notes={pick(found.data)} data={data} onOpen={setEditing} empty="見つかりませんでした。" />;
  } else if (tab === "notes" && label) {
    body = (
      <>
        <div className="kit-row">
          <span className="kit-chip">ラベル：{label.name}</span>
          <button type="button" className="awai-button awai-button--text" onClick={() => setLabelId(null)}>
            すべてのメモに戻る
          </button>
        </div>
        <NoteGrid title={`「${label.name}」のメモ`} notes={pick(byLabel.data)} data={data} onOpen={setEditing} empty="このラベルのメモはありません。" />
      </>
    );
  } else if (tab === "notes") {
    const others = pick(active.data).filter((n) => !pinnedIds.has(n.noteId as string));
    body =
      !data.loading && data.notes.filter((n) => n.state === "active").length === 0 ? (
        <Empty title="メモはまだありません">
          <p className="awai-muted">右下の「メモ」か「リスト」から書き始められます。</p>
          <SampleDataButton />
        </Empty>
      ) : (
        <>
          {pinnedIds.size ? <NoteGrid title="固定" notes={pick(pinned.data)} data={data} onOpen={setEditing} /> : null}
          <NoteGrid title={pinnedIds.size ? "その他" : "メモ"} notes={others} data={data} onOpen={setEditing} />
        </>
      );
  } else if (tab === "archive") {
    body = <NoteGrid title="アーカイブ" notes={pick(archived.data)} data={data} onOpen={setEditing} empty="アーカイブしたメモはありません。" />;
  } else if (tab === "trash") {
    body = (
      <>
        <p className="awai-muted">ゴミ箱のメモは 7 日たつと消えます。</p>
        <NoteGrid title="ゴミ箱" notes={pick(trashed.data)} data={data} onOpen={setEditing} empty="ゴミ箱は空です。" />
      </>
    );
  } else if (tab === "labels") {
    body = (
      <LabelsScreen
        data={data}
        onShow={(id) => {
          setLabelId(id);
          setTab("notes");
        }}
      />
    );
  } else {
    body = <RemindersScreen data={data} dueIds={(due.data ?? []).map((r) => r.$primaryKey)} onOpen={setEditing} />;
  }

  return (
    <div className="kit-root">
      <AppBar
        title="メモ"
        actions={
          tab === "notes" ? (
            <label className="memo-search">
              <span className="awai-sr-only">メモを検索</span>
              <input type="search" className="awai-search" placeholder="検索" value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
          ) : null
        }
      />
      <main className="kit-main">{body}</main>
      {tab === "notes" ? (
        <div className="memo-fabs">
          <button type="button" className="awai-button awai-button--tonal" onClick={() => setCreating("checklist")}>
            ＋ リスト
          </button>
          <button type="button" className="awai-button awai-button--primary" onClick={() => setCreating("text")}>
            ＋ メモ
          </button>
        </div>
      ) : null}
      <BottomNav items={nav} current={tab} onSelect={setTab} label="画面の切り替え" />
      {creating ? (
        <NewNote
          kind={creating}
          onClose={() => setCreating(null)}
          onCreated={(id) => {
            setCreating(null);
            setEditing(id);
          }}
        />
      ) : null}
      {editing && data.noteById.get(editing) ? <NoteEditor note={data.noteById.get(editing)!} data={data} onClose={() => setEditing(null)} /> : null}
    </div>
  );
}
