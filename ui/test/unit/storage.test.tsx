// AWAI-4117: what the person sees when Awai Drive keeps the notes, refuses them or needs the key.
import { cleanup, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { openJournal } from "../../src/awai-osdk/journal.js";
import { STORAGE_KEY } from "../../src/runtime.js";
import { createStorage } from "../../src/storage.js";
import { memoryStorage, renderMemo } from "./helpers.js";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
type Answers = Record<string, (args: Record<string, unknown>) => unknown>;

/** The app on a device whose native part gives these answers. A string that is thrown is a refusal. */
async function start(answers: Answers) {
  const calls: Array<[string, Record<string, unknown> | undefined]> = [];
  const native = createStorage(async (command, args) => {
    calls.push([command, args]);
    const answer = answers[command];
    if (!answer) throw new Error(`unknown command ${command}`);
    return answer(args ?? {});
  })!;
  const reload = vi.spyOn(window.location, "reload").mockImplementation(() => undefined);
  const r = renderMemo({ native, journal: await openJournal(STORAGE_KEY, memoryStorage(), native.invoke) });
  // The first load draws the buttons again.
  await waitFor(() => expect(screen.queryByText("読み込んでいます。")).toBeNull());
  return { ...r, reload, called: (command: string) => calls.filter((c) => c[0] === command).map((c) => c[1]) };
}
const refuse = (code: string, text: string) => () => { throw `${code}\n${text}`; };
const button = (name: string) => screen.findByRole("button", { name });
const inDrive = { memo_storage_status: () => ({ installed: true, inStorage: true, compared: true, used: 2048, quota: 64 * 1024 * 1024 }) };
const KEY = "ABCD-EFGH";

describe("notes in Awai Drive (AWAI-4117)", () => {
  it("shows why a save was refused and keeps nothing that was not saved", async () => {
    const text = "この変更より新しい内容が保存されています。";
    const app = await start({ awai_journal_read: () => null, awai_journal_write: refuse("base-epoch-stale", text) });
    await userEvent.click(await button("新しいメモ"));
    expect(await screen.findByText(new RegExp(text))).toBeInTheDocument();
    expect(app.engine.view.list("Note")).toHaveLength(0);
  });

  it("shows the reason instead of an empty list when the storage is older than before", async () => {
    await start({ awai_journal_read: refuse("rolled-back", "保存先の内容が、前に見た内容より古くなっています。") });
    expect(await screen.findByRole("alert")).toHaveTextContent("古くなっています");
    expect(screen.queryByText("メモはまだありません。")).toBeNull();
    expect(screen.queryByRole("button", { name: "新しいメモ" })).toBeNull();
  });

  it("opens the notes of an earlier installation with the recovery key", async () => {
    const app = await start({
      awai_journal_read: refuse("needs-key", "復旧キーを入力すると開けます。"),
      memo_unlock: ({ key }) => { if (key !== KEY) throw "wrong-key\n復旧キーが違います。"; },
    });
    await userEvent.type(await screen.findByRole("textbox", { name: /復旧キー/ }), "ZZZZ");
    await userEvent.click(await button("復旧キーで開く"));
    expect(await screen.findByText("復旧キーが違います。")).toBeInTheDocument();
    expect(app.reload).not.toHaveBeenCalled();
    await userEvent.clear(screen.getByRole("textbox", { name: /復旧キー/ }));
    await userEvent.type(screen.getByRole("textbox", { name: /復旧キー/ }), KEY);
    await userEvent.click(await button("復旧キーで開く"));
    await waitFor(() => expect(app.reload).toHaveBeenCalledOnce());
  });

  it("goes on with another device's version only after a warning and a second answer", async () => {
    const app = await start({ awai_journal_read: refuse("history-split", "保存先の内容が、この端末で見た内容とつながりません。"), memo_accept_stored: () => null });
    await userEvent.click(await button("保存先の内容で開く"));
    expect(screen.getByText(/保存先にないものは戻せなくなります/)).toBeInTheDocument();
    expect(app.called("memo_accept_stored")).toHaveLength(0);
    await userEvent.click(await button("この内容で続ける"));
    await waitFor(() => expect(app.reload).toHaveBeenCalledOnce());
    expect(app.called("memo_accept_stored")).toHaveLength(1);
  });

  it("restores an older backup only after a second answer", async () => {
    const app = await start({
      awai_journal_read: refuse("rolled-back", "古くなっています。"),
      memo_choose_backup: () => null,
      memo_restore: ({ acceptOlder }) => { if (!acceptOlder) throw "backup-older\nこのバックアップは古いものです。"; },
    });
    expect(await button("このバックアップを戻す")).toBeDisabled();
    await userEvent.click(await button("バックアップを選ぶ"));
    await userEvent.type(await screen.findByRole("textbox", { name: /復旧キー/ }), KEY);
    expect(screen.queryByRole("button", { name: "古い内容でも戻す" })).toBeNull();
    await userEvent.click(await button("このバックアップを戻す"));
    expect(await screen.findByText("このバックアップは古いものです。")).toBeInTheDocument();
    expect(app.reload).not.toHaveBeenCalled();
    await userEvent.click(await button("古い内容でも戻す"));
    await waitFor(() => expect(app.reload).toHaveBeenCalledOnce());
    expect(app.called("memo_restore")).toEqual([{ key: KEY, acceptOlder: false }, { key: KEY, acceptOlder: true }]);
  });

  it("shows the recovery key only when asked and says when a backup is saved", async () => {
    const app = await start({ awai_journal_read: () => null, ...inDrive, memo_recovery_key: () => KEY, memo_backup: () => null });
    await userEvent.click(await button("保存と復旧"));
    expect(await screen.findByText("使用量は 64.0 MB のうち 2 KB です。")).toBeInTheDocument();
    expect(screen.queryByText(KEY)).toBeNull();
    expect(app.called("memo_recovery_key")).toHaveLength(0);
    await userEvent.click(await button("復旧キーを表示する"));
    // A label here would replace the text: a screen reader would never say the key.
    expect(await screen.findByText(KEY)).not.toHaveAttribute("aria-label");
    await userEvent.click(await button("復旧キーを隠す"));
    await waitFor(() => expect(screen.queryByText(KEY)).toBeNull());
    await userEvent.click(await button("バックアップを作る"));
    expect(await screen.findByText(/バックアップを保存しました/)).toBeInTheDocument();
  });

  it("says nothing when the person leaves the file picker", async () => {
    await start({ awai_journal_read: () => null, ...inDrive, memo_backup: () => { throw "cancelled"; } });
    await userEvent.click(await button("保存と復旧"));
    await userEvent.click(await button("バックアップを作る"));
    await waitFor(async () => expect(await button("バックアップを作る")).toBeEnabled());
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText(/バックアップを保存しました/)).toBeNull();
  });

  it("offers no backup without Awai Drive", async () => {
    await start({ awai_journal_read: () => null, memo_storage_status: () => ({ installed: false, inStorage: false, compared: false, used: null, quota: null }) });
    await userEvent.click(await button("保存と復旧"));
    expect(await screen.findByText(/このアプリの中にだけあります/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "バックアップを作る" })).toBeNull();
  });
});
