import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const foundation = resolve("/Users/junkawasaki/orca/workspaces/awai-os/connected1380-foundation/packages/itonami-mcp-app");

function startBridge(elicit: boolean) {
  const workspace = mkdtempSync(join(tmpdir(), "memo-mcp-"));
  const appsRoot = join(workspace, "packages/itonami-mcp-app");
  mkdirSync(appsRoot, { recursive: true });
  writeFileSync(join(appsRoot, "apps.json"), JSON.stringify({
    schema: "itonami.mcp-app.apps.v1",
    apps: [{ appId: "network.awai.memo", prefix: "memo", operations: resolve(root, "operations/memo.mts") }],
  }));
  for (const name of ["server.mts", "protocol-bridge.mts", "ag-ui-adapter.mts", "a2ui-adapter.mts"]) {
    writeFileSync(join(appsRoot, name), readFileSync(join(foundation, name), "utf8"));
  }
  const processHandle = spawn(process.execPath, [join(appsRoot, "server.mts")], { stdio: ["pipe", "pipe", "inherit"], env: { ...process.env, ITONAMI_ASK_TIMEOUT_MS: "300" } });
  const waiters = new Map<number, (message: any) => void>();
  const asked: any[] = [];
  createInterface({ input: processHandle.stdout! }).on("line", (line) => {
    const message = JSON.parse(line);
    if (message.method === "elicitation/create") {
      asked.push(message.params);
      processHandle.stdin!.write(JSON.stringify({ jsonrpc: "2.0", id: message.id, result: { action: elicit ? "accept" : "decline", content: { approve: elicit } } }) + "\n");
      return;
    }
    waiters.get(message.id)?.(message);
    waiters.delete(message.id);
  });
  let nextId = 0;
  const rpc = (method: string, params: any = {}) => new Promise<any>((resolveRpc) => { const id = ++nextId; waiters.set(id, resolveRpc); processHandle.stdin!.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n"); });
  return { processHandle, rpc, asked };
}

test("the Memo module loads and serves tools, the app screen, and consent-gated writes through the foundation bridge", async () => {
  assert.ok(existsSync(join(foundation, "server.mts")), "foundation bridge is available");
  const args = { noteId: "mcp-note-1", body: "through MCP", color: "default", kind: "text", egressPermitted: false, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: "governed", governanceStatus: "recorded", createdAt: "2026-12-20T00:00:00.000Z" };
  const denied = startBridge(false);
  await denied.rpc("initialize", { protocolVersion: "2025-11-25", capabilities: {} });
  const deniedTools = (await denied.rpc("tools/list")).result.tools.filter((tool: any) => tool.name.startsWith("memo_"));
  assert.equal(deniedTools.length, 14);
  assert.equal(deniedTools.find((tool: any) => tool.name === "memo_get_state")._meta.ui.visibility[0], "app");
  assert.equal(deniedTools.find((tool: any) => tool.name === "memo_create_note")._meta.ui.resourceUri, "ui://network.awai.memo/app");
  const resources = (await denied.rpc("resources/list")).result.resources;
  assert.deepEqual(resources.map((resource: any) => resource.uri), ["ui://network.awai.memo/app"]);
  const screen = await denied.rpc("resources/read", { uri: "ui://network.awai.memo/app" });
  assert.equal(screen.result.contents[0].mimeType, "text/html;profile=mcp-app");
  assert.match(screen.result.contents[0].text, /Memo/);
  const refused = await denied.rpc("tools/call", { name: "memo_create_note", arguments: args });
  assert.equal(refused.result.isError, true);
  assert.equal(refused.result.structuredContent.code, "consent-declined");
  assert.equal((await denied.rpc("tools/call", { name: "memo_list_note", arguments: {} })).result.structuredContent.count, 0);
  denied.processHandle.kill();

  const accepted = startBridge(true);
  await accepted.rpc("initialize", { protocolVersion: "2025-11-25", capabilities: { elicitation: {} } });
  const created = await accepted.rpc("tools/call", { name: "memo_create_note", arguments: args });
  assert.equal(created.result.isError, undefined);
  assert.equal(accepted.asked.length, 1);
  assert.match(accepted.asked[0].message, /network\.awai\.memo/);
  assert.equal((await accepted.rpc("tools/call", { name: "memo_list_note", arguments: {} })).result.structuredContent.count, 1);
  accepted.processHandle.kill();
});
