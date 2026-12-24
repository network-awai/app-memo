import "@osdk/react-components/styles.css";
import "@awai/ui/style.css";
import "../vendor/awai-ui/kotoba-client-consent.css";
import "./awai-osdk/kit.css";
import "./styles/memo.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
import { createHost } from "./awai-osdk/host.js";
import { openJournal } from "./awai-osdk/journal.js";
import { createStorage } from "./storage.js";
import { createMemoEngine, ME, STORAGE_KEY } from "./runtime.js";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Missing #root mount point");
document.documentElement.classList.add("awai-ui");
const mcp = Boolean((globalThis as { __MEMO_MCP__?: boolean }).__MEMO_MCP__);
const mcpStorage = mcp ? {
  getItem: () => JSON.stringify({ schema: "awai.ontology-journal.v1", entries: [] }),
  setItem: () => {},
} : globalThis.localStorage;
const storage = mcp ? null : createStorage();
const engine = createMemoEngine(mcp ? { storage: mcpStorage } : await openJournal(STORAGE_KEY, mcpStorage, storage?.invoke), storage);
if (mcp) {
  const pending = new Map<string, (message: { jsonrpc?: string; id?: string; method?: string; result?: unknown; error?: { message?: string } }) => void>();
  let nextId = 1;
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent) return;
    const message = event.data as { jsonrpc?: string; id?: string; method?: string };
    if (message?.jsonrpc === "2.0" && message.id && pending.has(message.id) && !message.method) {
      pending.get(message.id)?.(message);
      pending.delete(message.id);
    }
  });
  const rpc = (method: string, params: Record<string, unknown>) => new Promise<{ jsonrpc?: string; id?: string; method?: string; result?: unknown; error?: { message?: string } }>((resolve) => {
    const id = `view-${nextId++}`;
    pending.set(id, resolve);
    window.parent.postMessage({ jsonrpc: "2.0", id, method, params }, "*");
  });
  const tool = async (name: string, args: Record<string, unknown>) => {
    const response = await rpc("tools/call", { name, arguments: args });
    const result = response.result as { isError?: boolean; structuredContent?: unknown } | undefined;
    if (response.error || !result || result.isError) throw new Error(response.error?.message ?? "mcp-tool-failed");
    return result.structuredContent as { revision: number; data: Record<string, unknown[]> };
  };
  void (async () => {
    await rpc("ui/initialize", { appInfo: { name: "network.awai.memo", version: "1" }, appCapabilities: {} });
    const first = await tool("memo_get_state", {});
    const rows = (first.data ?? {}) as Record<string, Array<Record<string, unknown>>>;
    let revision = 0;
    const replay = (action: string, rowsForAction: Array<Record<string, unknown>>) => {
      const ordered = [...rowsForAction].sort((a, b) => String(a.createdAt ?? "").localeCompare(String(b.createdAt ?? "")));
      for (const row of ordered) {
        const result = engine.execute(action, row, new Date(String(row.createdAt ?? Date.now())));
        if (result.ok) revision += 1;
      }
    };
    replay("create-note", rows.Note ?? []);
    for (const row of rows.Note ?? []) {
      if ((row as Record<string, unknown>).isPinned === true) {
        const result = engine.execute("pin-note", row, new Date(String(row.updatedAt ?? row.createdAt ?? Date.now())));
        if (result.ok) revision += 1;
      }
    }
    for (const row of rows.Reminder ?? []) {
      const result = engine.execute("set-reminder", row, new Date(String(row.triggerAt ?? Date.now())));
      if (result.ok) revision += 1;
    }
    for (const row of rows.NoteShare ?? []) {
      const result = engine.execute("share-note", row, new Date(String(row.createdAt ?? Date.now())));
      if (result.ok) revision += 1;
    }
    const save = async () => {
      const data = Object.fromEntries(["Note", "Reminder", "NoteShare", "Checklist", "ChecklistItem", "Label"].map((objectName) => [objectName, engine.view.list(objectName)]));
      const saved = await tool("memo_put_state", { expectedRevision: revision, data });
      revision = saved.revision;
    };
    const originalExecute = engine.execute.bind(engine);
    engine.execute = ((action: string, params: Record<string, unknown>, now?: Date) => {
      const result = originalExecute(action, params, now);
      if (result.ok) void save().catch(() => {});
      return result;
    }) as typeof engine.execute;
  })().catch(() => {});
}
createRoot(rootEl).render(
  <StrictMode>
    <App client={engine.createClient()} engine={engine} host={createHost()} me={ME} storage={storage} />
  </StrictMode>,
);
