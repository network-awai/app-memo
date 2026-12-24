import type { Client } from "@osdk/client";
import { OsdkProvider } from "@osdk/react";
import { OsdkThemeProvider } from "@osdk/react-components/experimental/theme";
import { bind_native } from "@awai/ui/react";
import { useEffect } from "react";
import { MemoScreen } from "./MemoScreen.js";
import type { AwaiHost } from "./awai-osdk/host.js";
import { StorageProblemCard, StorageProvider } from "./StoragePanel.js";
import type { MemoStorage } from "./storage.js";
import { AwaiProvider } from "./awai-osdk/osdk.js";
import type { LocalOntologyEngine } from "./awai-osdk/engine.js";

export interface AppProps {
  client: Client;
  engine: LocalOntologyEngine;
  host: AwaiHost;
  me: string;
  storage?: MemoStorage | null;
}

export function App({ client, engine, host, me, storage = null }: AppProps) {
  useEffect(() => bind_native(document.documentElement, { tonal: ".awai-button--tonal", text: ".awai-button--text", skip: ".kotoba-client-consent,.memo-note-row" }), []);
  return (
    <OsdkThemeProvider defaultTheme="system">
      <OsdkProvider client={client}>
        <AwaiProvider client={client} engine={engine} host={host} me={me}>
          <StorageProvider value={storage}>
            {engine.journalUnreadable ? <StorageProblemCard /> : <MemoScreen />}
          </StorageProvider>
        </AwaiProvider>
      </OsdkProvider>
    </OsdkThemeProvider>
  );
}
