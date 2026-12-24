import { render } from "@testing-library/react";
import { App } from "../../src/App.js";
import type { JournalStorage } from "../../src/awai-osdk/journal.js";
import { createTestHost } from "../../src/awai-osdk/host.js";
import { createMemoEngine } from "../../src/runtime.js";
import { ME } from "../../src/runtime.js";

export function memoryStorage() {
  const map = new Map<string, string>();
  return { getItem: (key: string) => map.get(key) ?? null, setItem: (key: string, value: string) => void map.set(key, value), map };
}

export function renderMemo(opts: { journal?: JournalStorage } = {}) {
  const storage = memoryStorage();
  const engine = createMemoEngine(opts.journal ?? { storage });
  const host = createTestHost();
  const utils = render(<App client={engine.createClient()} engine={engine} host={host} me={ME} />);
  return { ...utils, engine, host, storage };
}
