import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { MemoScreen, type ScreenState } from "../../src/MemoScreen.js";
import { createShareBroker, SHARE_SELECTOR } from "../../src/consent.js";
import { renderMemo } from "./helpers.js";

const labels: Record<ScreenState, string> = {
  loading: "メモを読み込んでいます。",
  empty: "メモはまだありません。",
  denied: "メモを表示できません。",
  error: "メモを読み込めませんでした。",
  stale: "メモが古い可能性があります。",
  unknown: "メモの状態を確認できません。",
};

afterEach(cleanup);

describe("MemoScreen", () => {
  it.each(Object.entries(labels) as Array<[ScreenState, string]>)("renders %s distinctly", (state, label) => {
    render(<MemoScreen forcedState={state} />);
    expect(screen.getByRole("heading", { name: label })).toBeInTheDocument();
    expect(screen.getByText(state)).toBeInTheDocument();
  });

  it("does not show zero for an unconfirmed state", () => {
    render(<MemoScreen forcedState="unknown" />);
    expect(screen.queryByText(/0 件|0件/)).not.toBeInTheDocument();
  });

  it("renders the memo workspace through OsdkProvider and creates then edits a note", async () => {
    const r = renderMemo();
    const user = userEvent.setup();
    expect(await screen.findByRole("heading", { name: "一覧" })).toBeTruthy();
    await user.click(await screen.findByRole("button", { name: "新しいメモ" }));
    await waitFor(() => expect(r.engine.view.list("Note")).toHaveLength(1));
    await user.click(await screen.findByRole("button", { name: "編集" }));
    const editor = await screen.findByRole("textbox", { name: "メモの内容" });
    await user.clear(editor);
    await user.type(editor, "旅行の持ち物");
    await user.click(screen.getByRole("button", { name: "保存する" }));
    await waitFor(() => expect(r.engine.view.list("Note")[0]).toMatchObject({ body: "旅行の持ち物" }));
  });

  it("declares the share operation through the canonical runtime broker", () => {
    const operation = createShareBroker(async () => ({ shared: true })).operations[0] as { consent: string; endpoint: { "browser-action": string } };
    expect(SHARE_SELECTOR).toMatchObject({ capability: "awai.memo.share", service: "user-selected-recipient", operation: "share-note" });
    expect(operation.consent).toBe("each-operation");
    expect(operation.endpoint["browser-action"]).toBe("share");
  });
});
