import { createContext, useContext, useEffect, useState } from "react";
import { Button, Card, Container, Field, Heading, Stack } from "@awai/ui/react";
import { problemOf, type MemoStorage, type StorageProblem, type StorageStatus } from "./storage.js";

const StorageContext = createContext<MemoStorage | null>(null);
export const StorageProvider = StorageContext.Provider;

const isProblem = (error: unknown): error is StorageProblem => typeof (error as StorageProblem | null)?.text === "string";
const reload = () => window.location.reload();

/** Runs one step at a time and keeps its result as one sentence. */
function useSteps() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<StorageProblem | null>(null);
  const run = async (step: () => Promise<string | void>) => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      const text = await step();
      if (text) setMessage({ code: "ok", text });
    } catch (error) {
      const problem = isProblem(error) ? error : problemOf(error);
      if (problem.code !== "cancelled") setMessage(problem);
    } finally {
      setBusy(false);
    }
  };
  return { busy, message, run };
}

function KeyField({ id, value, onChange }: { id: string; value: string; onChange: (key: string) => void }) {
  return (
    <Field id={id} label="復旧キー" hint="4文字ずつ14組です。大文字と小文字は区別しません。">
      {(attributes) => <textarea {...attributes} rows={3} autoComplete="off" autoCapitalize="characters" spellCheck={false} value={value} onChange={(event) => onChange(event.target.value)} />}
    </Field>
  );
}
const Message = ({ message }: { message: StorageProblem | null }) => (message ? <p role={message.code === "ok" ? "status" : "alert"}>{message.text}</p> : null);

/** Choose a file, enter the key, restore. An older backup needs a second, explicit answer. */
function Restore({ storage }: { storage: MemoStorage }) {
  const { busy, message, run } = useSteps();
  const [key, setKey] = useState("");
  const [chosen, setChosen] = useState(false);
  const restore = (acceptOlder: boolean) => run(async () => {
    await storage.restore(key, acceptOlder);
    reload();
  });
  return (
    <>
      <p>バックアップのファイルと、控えてある復旧キーが必要です。</p>
      <div className="memo-actions">
        <Button variant="tonal" disabled={busy} onClick={() => void run(async () => { await storage.chooseBackup(); setChosen(true); })}>バックアップを選ぶ</Button>
        {chosen ? <span>ファイルを選びました。</span> : null}
      </div>
      <KeyField id="memo-restore-key" value={key} onChange={setKey} />
      <div className="memo-actions">
        <Button variant="primary" disabled={busy || !chosen || !key.trim()} onClick={() => void restore(false)}>このバックアップを戻す</Button>
        {message?.code === "backup-older" ? <Button variant="text" disabled={busy} onClick={() => void restore(true)}>古い内容でも戻す</Button> : null}
      </div>
      <Message message={message} />
    </>
  );
}

function Unlock({ storage, canSkip }: { storage: MemoStorage; canSkip: boolean }) {
  const { busy, message, run } = useSteps();
  const [key, setKey] = useState("");
  return (
    <>
      <KeyField id="memo-unlock-key" value={key} onChange={setKey} />
      <div className="memo-actions">
        <Button variant="primary" disabled={busy || !key.trim()} onClick={() => void run(async () => { await storage.unlock(key); reload(); })}>復旧キーで開く</Button>
        {canSkip ? <Button variant="text" disabled={busy} onClick={() => void run(async () => { await storage.startWithoutKey(); reload(); })}>復旧キーなしで新しく始める</Button> : null}
      </div>
      <Message message={message} />
    </>
  );
}

/** Another device's version was loaded in Awai Drive, or the storage went back. Only a person can tell which. */
function AcceptStored({ storage }: { storage: MemoStorage }) {
  const { busy, message, run } = useSteps();
  const [asked, setAsked] = useState(false);
  return (
    <>
      <p>Awai Drive で別の端末の内容を取り込んだときは、保存先の内容で続けられます。取り込んだ覚えがないときは、続けずにバックアップから戻してください。</p>
      {asked ? <p role="alert">この端末で前に見たメモのうち、保存先にないものは戻せなくなります。</p> : null}
      <div className="memo-actions">
        {asked ? (
          <Button variant="primary" disabled={busy} onClick={() => void run(async () => { await storage.acceptStored(); reload(); })}>この内容で続ける</Button>
        ) : (
          <Button variant="tonal" onClick={() => setAsked(true)}>保存先の内容で開く</Button>
        )}
      </div>
      <Message message={message} />
    </>
  );
}

/** Shown instead of the notes when they cannot be read. Nothing is overwritten in this state. */
export function StorageProblemCard() {
  const storage = useContext(StorageContext);
  const problem = storage?.problem() ?? null;
  return (
    <Container className="memo-shell awai-native-host">
      <Stack>
        <Heading level={1}>メモ</Heading>
        <Card className="memo-storage">
          <div role="alert">
            <Heading level={2}>メモを開けません。</Heading>
            <p>{problem?.text ?? "保存内容を読めません。元のデータは保持し、上書きを停止しました。"}</p>
          </div>
          {storage && (problem?.code === "needs-key" || problem?.code === "key-unreadable") ? <Unlock storage={storage} canSkip={problem.code === "needs-key"} /> : null}
          {storage && (problem?.code === "rolled-back" || problem?.code === "history-split") ? <AcceptStored storage={storage} /> : null}
          {storage && problem?.code === "rolled-back" ? <Restore storage={storage} /> : null}
          <Button variant="text" onClick={reload}>再読み込みする</Button>
        </Card>
      </Stack>
    </Container>
  );
}

const size = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export function StoragePanel() {
  const storage = useContext(StorageContext);
  const { busy, message, run } = useSteps();
  const [open, setOpen] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [status, setStatus] = useState<StorageStatus | null>(null);
  const [key, setKey] = useState<string | null>(null);
  useEffect(() => {
    if (!storage || !open) return;
    let current = true;
    storage.status().then((s) => current && setStatus(s), () => current && setStatus(null));
    return () => { current = false; };
  }, [storage, open]);
  if (!storage) return null;
  if (!open) return <Button variant="text" onClick={() => setOpen(true)}>保存と復旧</Button>;
  return (
    <Card className="memo-storage">
      <Heading level={2}>保存と復旧</Heading>
      {status === null ? <p>確認しています。</p> : status.inStorage ? (
        <>
          <p>メモは暗号化して Awai Drive に保存しています。</p>
          {status.used !== null && status.quota !== null ? <p>{`使用量は ${size(status.quota)} のうち ${size(status.used)} です。`}</p> : null}
          <p>復旧キーは、この端末をなくしたときにメモを戻すただ一つの方法です。紙などに控えてください。</p>
          <div className="memo-actions">
            <Button variant="tonal" disabled={busy} onClick={() => void run(async () => setKey(key === null ? await storage.recoveryKey() : null))}>{key === null ? "復旧キーを表示する" : "復旧キーを隠す"}</Button>
            <Button variant="tonal" disabled={busy} onClick={() => void run(async () => { await storage.backup(); return "バックアップを保存しました。戻すときは復旧キーも必要です。"; })}>バックアップを作る</Button>
          </div>
          {key !== null ? <p className="memo-key">{key}</p> : null}
        </>
      ) : status.installed ? (
        <>
          <p>メモはこのアプリの中にあります。次に保存すると、暗号化して Awai Drive に移します。</p>
          {restoring ? <Restore storage={storage} /> : <Button variant="tonal" onClick={() => setRestoring(true)}>バックアップから戻す</Button>}
        </>
      ) : (
        <p>メモはこのアプリの中にだけあります。Awai Drive を入れると、暗号化した保存とバックアップを使えます。</p>
      )}
      <Message message={message} />
    </Card>
  );
}
