# メモ (app-memo) — screens

The screens of the main flows, on the app's own Ontology SDK (codex:awai-apps-ui-osdk). Every Action and Function of `../osdk` is reachable from a screen (`test/unit/reachability.test.ts`).

- **メモ**: pinned notes, then the rest (`pinnedNotes`, `notesInPlace`); search (`searchNotes`); filter by label (`notesByLabel`); new note or new list.
- **メモの編集**: text or checklist (`checklistProgress`: add, indent, check, reorder, hide checked); colour; labels; pin; archive; trash and restore; delete forever.
- **リマインダー** (`remindersDue`): set, change, done, delete. Setting one also opens 予定 with an event draft.
- **ラベル**, **アーカイブ**, **ゴミ箱**.
- Sharing a note with a person picked in 連絡先 goes through the consent step.

## How it is built

- The screens read and write only through the generated OSDK client in `../osdk/sdk` (alias `@memo/osdk`), with the `@osdk/react` hooks (`useOsdkObjects`, `useOsdkAction`, `useOsdkFunction`). There is no hand-written fetch and no second data model.
- The data lives in an on-device ontology runtime (`src/runtime.ts` → `src/awai-osdk/engine.ts`): the app's own `ontology.json`, domain rules and Functions behind a Foundry v2 REST shim at a fixed `*.invalid` origin, with the action journal kept in local storage. Any other origin is refused, and the Android app has no INTERNET permission.
- Sharing or sending goes through the app's KOTOBA-164 consent rule (`../osdk/consent.mts`): the screen shows the consent step, and only the consent digest and expiry are stored. The app itself sends nothing.
- Another Awai app is opened with an explicit intent (`network.awai.intent.action.OPEN_OBJECT`, object type and opaque key, optional flat draft ≤ 4 KiB). Screens of other apps are never embedded. A person is picked through `PICK_PERSON` in 連絡先; when it is not installed, the screen says so.
- Awai UI tokens (`vendor/awai-ui`), everyday Japanese, labelled controls and a live status line.

## Develop and test

```sh
pnpm install
pnpm test                 # component tests on the runtime, reachability of every Action/Function, negative controls
pnpm run typecheck
pnpm run test:osdk        # the repository's OSDK check (../osdk)
pnpm run build:android:vm # Tauri v3 debug APK network.awai.memo (x86_64, debug signer) for the Awai OS VM
```

`test/vm/walkthrough.mts <apk> <outDir> [other APKs]` walks the main flows on the Awai OS Android 17 Cuttlefish VM on gad. It uses a throwaway user with synthetic data, takes screenshots, then switches back and removes that user. It waits while another worker's user is in front.
