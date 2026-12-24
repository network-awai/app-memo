import { useMemo, useState } from "react";
import type { Osdk } from "@osdk/client";
import { useOsdkObjects } from "@osdk/react";
import { ActionButton, Dialog, SkeletonBar } from "@osdk/react-components/primitives";
import {
  Button,
  Card,
  Container,
  Field,
  Heading,
  Navigation,
  SearchField,
  Stack,
  Status,
} from "@awai/ui/react";
import {
  archiveNote,
  createNote,
  pinNote,
  setReminder,
  shareNote,
  updateNote,
  Note,
} from "@memo/osdk";
import { newId, nowIso, useAction, useAwai } from "./awai-osdk/osdk.js";
import { StoragePanel } from "./StoragePanel.js";
import { shareThroughCanonicalConsent } from "./consent.js";

export type ScreenState = "loading" | "empty" | "denied" | "error" | "stale" | "unknown";

export interface MemoScreenProps {
  forcedState?: ScreenState;
}

type NoteObj = Osdk.Instance<Note>;

const STATE_COPY: Record<ScreenState, { title: string; detail: string }> = {
  loading: { title: "メモを読み込んでいます。", detail: "読み込みが終わるまで、値は表示しません。" },
  empty: { title: "メモはまだありません。", detail: "最初のメモを書くと、ここに表示されます。" },
  denied: { title: "メモを表示できません。", detail: "この端末では、メモを見る許可がありません。" },
  error: { title: "メモを読み込めませんでした。", detail: "通信をやり直してください。" },
  stale: { title: "メモが古い可能性があります。", detail: "読み込み済みの内容は残していますが、最新とは確認できません。" },
  unknown: { title: "メモの状態を確認できません。", detail: "値が未確認のため、件数や内容を表示しません。" },
};

function stateFromError(error: unknown): ScreenState {
  const status = (error as { status?: number; code?: string } | null)?.status;
  const code = (error as { code?: string } | null)?.code;
  if (status === 401 || status === 403 || code === "PERMISSION_DENIED" || code === "DENIED") return "denied";
  if (status === 503 || status === 504 || code === "STALE") return "stale";
  if (status === 502 || code === "UNKNOWN") return "unknown";
  return "error";
}

function titleOf(note: NoteObj): string {
  const first = String(note.body ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find(Boolean);
  return first ?? "メモ";
}

function bodyParams(note: NoteObj) {
  return {
    noteId: note.noteId,
    body: String(note.body ?? ""),
    color: String(note.color ?? "default"),
    kind: String(note.kind ?? "text"),
    egressPermitted: false,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: String(note.validationDigest ?? ""),
    governanceStatus: String(note.governanceStatus ?? "recorded"),
    createdAt: String(note.createdAt ?? nowIso()),
    updatedAt: nowIso(),
  };
}

function actionParams(params: Record<string, unknown>) {
  return { ...params, egressPermitted: false, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: "governed", governanceStatus: "recorded" };
}

export function MemoScreen({ forcedState }: MemoScreenProps) {
  if (forcedState) return <MemoStateView state={forcedState} />;
  return <MemoWorkspace />;
}

function MemoStateView({ state }: { state: ScreenState }) {
  const copy = STATE_COPY[state];
  return (
    <Container className="memo-shell" data-state={state}>
      <Stack>
        <Heading level={1}>メモ</Heading>
        <Status>{state}</Status>
        <Card>
          <Heading level={2}>{copy.title}</Heading>
          <p>{copy.detail}</p>
          {state === "loading" ? <SkeletonBar width="72%" height={16} /> : null}
          {state === "error" ? <Button onClick={() => window.location.reload()}>再読み込み</Button> : null}
          {state === "empty" ? <Button onClick={() => window.location.reload()}>最初のメモを書く</Button> : null}
        </Card>
      </Stack>
    </Container>
  );
}

function MemoWorkspace() {
  const { me } = useAwai();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const { data, isLoading, error, refetch } = useOsdkObjects(Note, { pageSize: 200, orderBy: { updatedAt: "desc" } });
  const state: ScreenState | "ready" = isLoading ? "loading" : error ? stateFromError(error) : data && data.length === 0 ? "empty" : "ready";
  const notes = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (data ?? []).filter((note) => !needle || String(note.body ?? "").toLowerCase().includes(needle));
  }, [data, query]);
  const selected = notes.find((note) => note.noteId === selectedId) ?? notes[0];
  const create = useAction(createNote);
  const update = useAction(updateNote);
  const pin = useAction(pinNote);
  const archive = useAction(archiveNote);
  const reminder = useAction(setReminder);
  const share = useAction(shareNote);

  async function createMemo() {
    const noteId = newId("note");
    const createdAt = nowIso();
    const ok = await create.run(
      actionParams({
        noteId,
        body: "新しいメモ",
        color: "default",
        kind: "text",
        createdAt,
        ownerActorId: me,
      }),
      "新しいメモを作りました。",
    );
    if (ok) setSelectedId(noteId);
  }

  async function saveMemo(note: NoteObj, body: string) {
    const ok = await update.run(actionParams({ ...bodyParams(note), body }), "メモを保存しました。");
    if (ok) setEditing(false);
  }

  async function archiveMemo(note: NoteObj) {
    await archive.run(actionParams({ ...bodyParams(note), state: "archived" }), "アーカイブしました。");
  }

  async function pinMemo(note: NoteObj) {
    await pin.run(actionParams({ ...bodyParams(note), isPinned: true }), "上に固定しました。");
  }

  async function addReminder(note: NoteObj) {
    const reminderId = newId("remind");
    await reminder.run(
      actionParams({
        reminderId,
        noteId: note.noteId,
        yoteiEventId: `memo-${reminderId}`,
        triggerAt: new Date(Date.now() + 86_400_000).toISOString(),
        createdAt: nowIso(),
      }),
      "リマインダーを設定しました。",
    );
  }

  async function shareMemo(note: NoteObj) {
    await shareThroughCanonicalConsent(note.noteId, String(note.body ?? ""), async () => {
      await share.run(
        actionParams({
          shareId: newId("share"),
          noteId: note.noteId,
          granteePersonId: me,
          audience: "owned-org",
          state: "active",
          createdAt: nowIso(),
        }),
        "共有の記録を作りました。",
      );
    });
  }

  if (state === "empty") {
    return (
      <Container className="memo-shell awai-native-host" data-state="empty">
        <Stack>
          <Heading level={1}>メモ</Heading>
          <Status>empty</Status>
          <Card>
            <Heading level={2}>メモはまだありません。</Heading>
            <p>最初のメモを書くと、ここに表示されます。</p>
            <ActionButton variant="primary" onClick={() => void createMemo()} disabled={create.isPending}>
              新しいメモ
            </ActionButton>
          </Card>
          <StoragePanel key="storage" />
        </Stack>
      </Container>
    );
  }
  if (state === "denied" || state === "error") {
    return (
      <MemoStateView state={state} />
    );
  }

  return (
    <Container className="memo-shell awai-native-host" data-state={state}>
      <Stack>
        <Heading level={1}>メモ</Heading>
        <Status>{state}</Status>
        {state === "unknown" || state === "stale" ? (
          <Card>
            <p>{state === "stale" ? "読み込み済みの内容は古い可能性があります。" : "値が未確認のため、件数や内容を表示しません。"}</p>
            <Button onClick={() => void refetch()}>再読み込み</Button>
          </Card>
        ) : null}
        <SearchField id="memo-search" label="メモを検索" value={query} onInput={(event) => setQuery((event.target as HTMLInputElement).value)} />
        <div className="memo-toolbar">
          <ActionButton variant="primary" onClick={() => void createMemo()} disabled={create.isPending}>
            新しいメモ
          </ActionButton>
          <Button variant="text" onClick={() => void refetch()}>再読み込み</Button>
        </div>
        <div className="memo-layout">
          <Card className="memo-list">
            <Heading level={2}>一覧</Heading>
            {state === "loading" ? <SkeletonBar width="100%" height={20} /> : null}
            {notes.length === 0 && state !== "loading" ? <p>見つかりませんでした。</p> : null}
            <ul className="memo-note-list">
              {notes.map((note) => (
                <li key={note.noteId}>
                  <button type="button" className="memo-note-row" aria-current={note.noteId === selected?.noteId ? "page" : undefined} onClick={() => setSelectedId(note.noteId)}>
                    <strong>{titleOf(note)}</strong>
                    <span>{String(note.state ?? "active")}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="memo-detail">
            <Heading level={2}>詳細と編集</Heading>
            {selected ? (
              <>
                <p>{titleOf(selected)}</p>
                <p>{String(selected.body ?? "")}</p>
                <div className="memo-actions">
                  <Button variant="tonal" onClick={() => setEditing(true)}>編集</Button>
                  <Button variant="text" onClick={() => void pinMemo(selected)}>上に固定</Button>
                  <Button variant="text" onClick={() => void archiveMemo(selected)}>アーカイブ</Button>
                  <Button variant="text" onClick={() => void addReminder(selected)}>リマインダー</Button>
                  <Button variant="text" onClick={() => void shareMemo(selected)}>共有</Button>
                </div>
              </>
            ) : (
              <p>一覧からメモを選んでください。</p>
            )}
          </Card>
        </div>
        <StoragePanel key="storage" />
      </Stack>
      <Dialog isOpen={editing && selected !== undefined} onOpenChange={setEditing} title={selected ? titleOf(selected) : "メモ"} footer={<Button onClick={() => setEditing(false)}>閉じる</Button>}>
        {selected ? <EditMemo note={selected} onSave={(body) => void saveMemo(selected, body)} /> : null}
      </Dialog>
      <Navigation label="メモの画面" current="notes" items={[{ id: "notes", label: "メモ", href: "#notes" }]} />
    </Container>
  );
}

function EditMemo({ note, onSave }: { note: NoteObj; onSave: (body: string) => void }) {
  const [body, setBody] = useState(String(note.body ?? ""));
  return (
    <Stack>
      <Field id="memo-body" label="メモの内容">
        {(attributes) => <textarea {...attributes} rows={8} value={body} onChange={(event) => setBody(event.target.value)} />}
      </Field>
      <ActionButton variant="primary" onClick={() => onSave(body)}>保存する</ActionButton>
    </Stack>
  );
}
