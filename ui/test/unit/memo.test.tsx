import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { memoryStorage, renderMemo } from "./helpers.js";
import { createMemoEngine } from "../../src/runtime.js";
import { createTestHost } from "../../src/awai-osdk/host.js";

const toast = () => document.querySelector(".kit-toast")?.textContent ?? "";

async function withSample(opts: Parameters<typeof renderMemo>[0] = {}) {
  const r = renderMemo(opts);
  const user = userEvent.setup();
  await user.click(await screen.findByRole("button", { name: "例のメモを入れて試す" }));
  await waitFor(() => expect(r.engine.view.list("Note").length === 4 ? "done" : toast()).toBe("done"));
  return { ...r, user };
}
const nav = (name: RegExp | string) => screen.getByRole("link", { name });
async function openNote(user: ReturnType<typeof userEvent.setup>, title: RegExp) {
  await user.click(await screen.findByRole("button", { name: title }));
  return screen.findByRole("dialog");
}

describe("Memo on the on-device OSDK runtime", () => {
  it("shows pinned notes first, then the others, with labels, list progress and reminders (pinnedNotes, notesInPlace, checklistProgress)", async () => {
    await withSample();
    const pinned = await screen.findByRole("region", { name: "固定" });
    expect(within(pinned).getByRole("button", { name: "買い物（固定）を開く" })).toHaveTextContent("0 / 4 完了");
    const others = screen.getByRole("region", { name: "その他" });
    await waitFor(() => expect(within(others).getAllByRole("button", { name: /を開く$/ })).toHaveLength(3));
    expect(within(others).getByRole("button", { name: "ごみ出しを開く" })).toHaveTextContent("⏰");
  });

  it("writes a note, recolors it, labels it and finds it by search (searchNotes)", async () => {
    const r = renderMemo();
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "＋ メモ" }));
    const dlg = await screen.findByRole("dialog", { name: "メモを書く" });
    await user.type(within(dlg).getByLabelText("メモ"), "旅行の持ち物{enter}充電器");
    await user.click(within(dlg).getByRole("button", { name: "作る" }));
    const ed = await screen.findByRole("dialog", { name: "旅行の持ち物" });
    await user.click(within(ed).getByRole("radio", { name: "緑" }));
    await waitFor(() => expect(r.engine.view.list("Note")[0]).toMatchObject({ color: "green", derivedTitle: "旅行の持ち物" }));
    await user.type(within(ed).getByLabelText("新しいラベル"), "旅");
    await user.click(within(ed).getByRole("button", { name: "作って付ける" }));
    await waitFor(() => expect(r.engine.view.list("NoteLabel")).toHaveLength(1));
    await user.click(within(ed).getByRole("button", { name: "保存して閉じる" }));
    await user.type(screen.getByRole("searchbox"), "充電");
    const found = await screen.findByRole("region", { name: "「充電」の検索結果" });
    await waitFor(() => expect(within(found).getAllByRole("button")).toHaveLength(1));
  });

  it("works a checklist: add, indent, check, reorder, hide checked, delete (checklist actions)", async () => {
    const r = renderMemo();
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "＋ リスト" }));
    await user.type(within(await screen.findByRole("dialog", { name: "リストを作る" })).getByLabelText("リストの名前"), "週末");
    await user.click(screen.getByRole("button", { name: "作る" }));
    const ed = await screen.findByRole("dialog", { name: "週末" });
    for (const t of ["掃除", "洗濯"]) {
      await user.type(within(ed).getByLabelText("項目を足す"), t);
      await user.click(within(ed).getByRole("button", { name: "足す" }));
      await within(ed).findByRole("checkbox", { name: `${t}を完了にする` });
    }
    await user.selectOptions(within(ed).getByLabelText("字下げ"), within(ed).getByRole("option", { name: "「掃除」の下" }));
    await user.type(within(ed).getByLabelText("項目を足す"), "窓");
    await user.click(within(ed).getByRole("button", { name: "足す" }));
    await waitFor(() => expect(r.engine.view.list("ChecklistItem").find((i) => i.text === "窓")?.parentItemId).toBeTruthy());
    await user.click(within(ed).getByRole("checkbox", { name: "洗濯を完了にする" }));
    await waitFor(() => expect(within(ed).getByRole("group", { name: /リスト（1 \/ 3 完了）/ })).toBeInTheDocument());
    await user.click(within(ed).getByRole("button", { name: "洗濯を上へ" }));
    await waitFor(() => expect(r.engine.view.list("ChecklistItem").find((i) => i.text === "洗濯")?.position).toBe(0));
    await user.click(within(ed).getByLabelText("完了した項目を隠す"));
    await waitFor(() => expect(within(ed).queryByRole("checkbox", { name: "洗濯を完了にする" })).toBeNull());
    await user.click(within(ed).getByRole("button", { name: "窓を削除" }));
    await waitFor(() => expect(r.engine.view.list("ChecklistItem")).toHaveLength(2));
  });

  it("sets a reminder and hands it to Yotei as an event draft; reminders tab shows it (remindersDue)", async () => {
    const r = await withSample();
    const ed = await openNote(r.user, /企画のアイデアを開く/);
    await r.user.click(within(ed).getByRole("button", { name: "設定して予定アプリに入れる" }));
    await waitFor(() => expect(r.host.opened).toHaveLength(1));
    const rem = r.engine.view.list("Reminder").find((x) => x.noteId === "note-sample-idea")!;
    expect(r.host.opened[0]).toMatchObject({ app: "yotei", objectType: "CalendarEvent", primaryKey: `memo-${rem.reminderId}`, draft: { title: "メモ：企画のアイデア", scheduledAt: rem.remindAt, durationMinutes: 15 } });
    await r.user.click(within(ed).getByRole("button", { name: "済みにする" }));
    await waitFor(() => expect(r.engine.view.get("Reminder", rem.reminderId as string)).toMatchObject({ state: "dismissed" }));
    await r.user.click(await within(ed).findByRole("button", { name: /のリマインダーを削除$/ }));
    await waitFor(() => expect(r.engine.view.get("Reminder", rem.reminderId as string)).toBeUndefined());
    await r.user.click(within(ed).getByRole("button", { name: "保存して閉じる" }));
    await r.user.click(nav(/リマインダー/));
    const soon = await screen.findByRole("region", { name: "もうすぐ（24時間以内）" });
    expect(await within(soon).findByRole("button", { name: /ごみ出し/ })).toBeInTheDocument();
  });

  it("shares with a renrakusaki person after the consent step; external links need explicit consent", async () => {
    const r = await withSample();
    const ed = await openNote(r.user, /読みたい本を開く/);
    await r.user.click(within(ed).getByRole("button", { name: "連絡先から選んで共有" }));
    const notice = await screen.findByRole("dialog", { name: "メモの共有" });
    expect(notice).toHaveTextContent("記録に残る共有です");
    await r.user.click(within(notice).getByRole("button", { name: "同意して進める" }));
    await waitFor(() => expect(r.engine.view.list("NoteShare")).toEqual([expect.objectContaining({ granteePersonId: "person-test-hinata", consentScope: "notice-record", state: "active" })]));
    await r.user.click(await within(ed).findByRole("button", { name: "共有相手 1との共有を止める" }));
    await r.user.click(await within(ed).findByRole("button", { name: "共有相手 1の記録を削除" }));
    await waitFor(() => expect(r.engine.view.list("NoteShare")).toHaveLength(0));
    await r.user.selectOptions(within(ed).getByLabelText("共有の範囲"), "external-link");
    await r.user.click(within(ed).getByRole("button", { name: "連絡先から選んで共有" }));
    const consent = await screen.findByRole("dialog", { name: "メモの共有" });
    expect(within(consent).getByRole("button", { name: "同意して進める" })).toBeDisabled();
    await r.user.click(within(consent).getByLabelText("内容を確かめ、この1回に同意します"));
    await r.user.click(within(consent).getByRole("button", { name: "同意して進める" }));
    await waitFor(() => expect(r.engine.view.list("NoteShare")[0]).toMatchObject({ audience: "external-link", consentScope: "explicit-per-operation" }));
    expect(String(r.engine.view.list("NoteShare")[0]!.consentRecordDigest)).toMatch(/^[0-9a-f]{64}$/);
    await r.user.click(await within(ed).findByRole("button", { name: "共有相手 1を連絡先アプリで見る" }));
    expect(r.host.opened.at(-1)).toEqual({ app: "renrakusaki", objectType: "Person", primaryKey: "person-test-hinata" });
  });

  it("pins, archives (unpinning first), restores, trashes and deletes forever", async () => {
    const r = await withSample();
    let ed = await openNote(r.user, /買い物（固定）を開く/);
    await r.user.click(within(ed).getByRole("button", { name: "アーカイブ" }));
    await waitFor(() => expect(r.engine.view.get("Note", "note-sample-kaimono")).toMatchObject({ state: "archived" }));
    expect(r.engine.view.list("NotePin")).toHaveLength(0);
    await r.user.click(nav("アーカイブ"));
    ed = await openNote(r.user, /買い物を開く/);
    await r.user.click(within(ed).getByRole("button", { name: "ゴミ箱へ" }));
    await r.user.click(nav("ゴミ箱"));
    ed = await openNote(r.user, /買い物を開く/);
    await r.user.click(within(ed).getByRole("button", { name: "戻す" }));
    await waitFor(() => expect(r.engine.view.get("Note", "note-sample-kaimono")).toMatchObject({ state: "active" }));
    await r.user.click(await within(ed).findByRole("button", { name: "上に固定" }));
    await within(ed).findByRole("button", { name: "固定を外す" });
    await r.user.click(within(ed).getByRole("button", { name: "ゴミ箱へ" }));
    await waitFor(() => expect(r.engine.view.get("Note", "note-sample-kaimono")).toMatchObject({ state: "trashed" }));
    ed = await openNote(r.user, /買い物を開く/);
    await r.user.click(within(ed).getByRole("button", { name: "完全に削除" }));
    await waitFor(() => expect(r.engine.view.get("Note", "note-sample-kaimono")).toBeUndefined());
    expect(r.engine.view.list("ChecklistItem")).toHaveLength(0);
    expect(r.engine.view.list("NoteLabel").some((x) => x.noteId === "note-sample-kaimono")).toBe(false);
  });

  it("manages labels and filters notes by label (notesByLabel)", async () => {
    const r = await withSample();
    await r.user.click(nav("ラベル"));
    await r.user.type(await screen.findByLabelText("新しいラベル"), "趣味");
    await r.user.click(screen.getByRole("button", { name: "作る" }));
    await waitFor(() => expect(r.engine.view.list("Label")).toHaveLength(3));
    const name = await screen.findByLabelText("ラベル「趣味」の名前");
    await r.user.clear(name);
    await r.user.type(name, "読書");
    await r.user.tab();
    await waitFor(() => expect(r.engine.view.list("Label").some((l) => l.name === "読書")).toBe(true));
    await r.user.click(await screen.findByRole("button", { name: "ラベル「読書」を削除" }));
    await waitFor(() => expect(r.engine.view.list("Label")).toHaveLength(2));
    await r.user.click(within(screen.getByLabelText("ラベル「仕事」の名前").closest("li")!).getByRole("button", { name: /メモを見る/ }));
    const list = await screen.findByRole("region", { name: "「仕事」のメモ" });
    await waitFor(() => expect(within(list).getAllByRole("button")).toHaveLength(1));
  });

  it("opens a note another app asked for, keeps everything on the device, rejects egress", async () => {
    const storage = memoryStorage();
    const seeded = await withSample({ storage });
    seeded.unmount();
    renderMemo({ storage, host: createTestHost({ incoming: { objectType: "Note", primaryKey: "note-sample-gomi" } }) });
    expect(await screen.findByRole("dialog", { name: "ごみ出し" })).toBeInTheDocument();
    const again = createMemoEngine({ storage });
    expect(again.view.list("Note")).toHaveLength(4);
    expect(again.refusedOnReplay).toEqual([]);
    await expect(again.fetch("https://example.com/")).rejects.toThrow(/EGRESS_REJECTED/);
  });
});
