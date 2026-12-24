// Where Memo keeps the notes, for the person (AWAI-4117). The native part decides and refuses; here a
// refusal becomes the sentence that came with it, and the screen offers what can be done about it.
type Invoke = (command: string, args?: Record<string, unknown>) => Promise<unknown>;

export interface StorageProblem {
  readonly code: string;
  readonly text: string;
}
export interface StorageStatus {
  readonly installed: boolean;
  readonly inStorage: boolean;
  readonly compared: boolean;
  readonly used: number | null;
  readonly quota: number | null;
}
export interface MemoStorage {
  /** For openJournal(). It passes every call on and remembers why the last one was refused. */
  readonly invoke: Invoke;
  /** The last refusal of a read or a save. */
  problem(): StorageProblem | null;
  status(): Promise<StorageStatus>;
  recoveryKey(): Promise<string | null>;
  unlock(key: string): Promise<void>;
  /** Goes on with what the storage holds, although this device has seen something else. */
  acceptStored(): Promise<void>;
  startWithoutKey(): Promise<void>;
  backup(): Promise<void>;
  chooseBackup(): Promise<void>;
  restore(key: string, acceptOlder: boolean): Promise<void>;
}

const TEXTS: Record<string, string> = {
  "journal-unreadable": "保存内容を読めません。元のデータは保持し、上書きを停止しました。",
  "journal-too-large": "メモが多すぎるため、保存できませんでした。",
  "backup-not-written": "バックアップを書き込めませんでした。別の場所を選んで、もう一度お試しください。",
  "backup-not-read": "バックアップを読めませんでした。ファイルを確かめて、もう一度お試しください。",
};
const UNKNOWN = "操作を完了できませんでした。もう一度お試しください。";

/** The native part answers "code" or "code\nsentence". */
export function problemOf(error: unknown): StorageProblem {
  const [code = "", text] = (typeof error === "string" ? error : "").split("\n");
  return { code, text: text || (TEXTS[code] ?? UNKNOWN) };
}

export const nativeInvoke = () => (globalThis as { __TAURI__?: { core?: { invoke?: Invoke } } }).__TAURI__?.core?.invoke;

export function createStorage(invoke: Invoke | undefined = nativeInvoke()): MemoStorage | null {
  if (!invoke) return null;
  let problem: StorageProblem | null = null;
  const run = async <T>(command: string, args?: Record<string, unknown>): Promise<T> => {
    try {
      return (await invoke(command, args)) as T;
    } catch (error) {
      throw problemOf(error);
    }
  };
  return {
    invoke: async (command, args) => {
      try {
        const result = await invoke(command, args);
        problem = null;
        return result;
      } catch (error) {
        problem = problemOf(error);
        throw error;
      }
    },
    problem: () => problem,
    status: () => run("memo_storage_status"),
    recoveryKey: () => run("memo_recovery_key"),
    unlock: (key) => run("memo_unlock", { key }),
    acceptStored: () => run("memo_accept_stored"),
    startWithoutKey: () => run("memo_start_without_key"),
    backup: () => run("memo_backup"),
    chooseBackup: () => run("memo_choose_backup"),
    restore: (key, acceptOlder) => run("memo_restore", { key, acceptOlder }),
  };
}
