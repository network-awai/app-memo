import assert from "node:assert/strict";
import { test } from "node:test";
import { call, operations, screens } from "./memo.mts";

test("Memo operations load and expose the app body screen", () => {
  assert.equal(operations.length, 14);
  assert.equal(operations.filter((operation) => operation.readOnly).length, 7);
  assert.equal(screens.length, 1);
  assert.equal(screens[0].id, "app");
  assert.equal(screens[0].title, "Memo");
});

test("Memo object reads and screen state are served", () => {
  assert.deepEqual(call("list_note", {}).structured, { Note: [], count: 0 });
  assert.equal(call("list_checklist", {}).structured.count, 0);
  assert.equal(call("get_state", {}).structured.schema, "awai.shell.host.v1");
});

test("Memo writes execute through the app runtime only with the MCP consent boundary", () => {
  const args = {
    noteId: "op-note-1", body: "operations smoke", color: "default", kind: "text",
    egressPermitted: false, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: "governed",
    governanceStatus: "recorded", createdAt: "2026-12-20T00:00:00.000Z",
  };
  const created = call("create_note", args);
  assert.equal(created.structured.result.ok, true);
  assert.equal(call("list_note", {}).structured.count, 1);
  const state = call("get_state", {}).structured;
  assert.equal(state.data.Note[0].noteId, "op-note-1");
  assert.throws(() => call("put_state", { expectedRevision: 0, data: state.data }), { code: "state-conflict" });
});
