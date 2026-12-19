# メモ (app-memo) — React screens

The memo list, detail, and edit flow is a React screen on the app's generated OSDK client. The app uses the Phase 0 template shape: one Vite entry point, `OsdkProvider`, `OsdkThemeProvider`, `@osdk/react` hooks, `@osdk/react-components` primitives, and the `@awai/ui/react` adapter.

## Screens and states

- The memo workspace reads `Note` objects with `useOsdkObjects`; it never constructs a second client inside a component and never hand-writes `fetch`.
- The detail/edit surface uses `@osdk/react-components` `Dialog`/`ActionButton` and `@awai/ui/react` `Field`/`Button`/`Card`/`Navigation`.
- Loading, empty, denied, error, stale, and unknown are distinct states. Unconfirmed states do not render zero as a substitute for a value.
- Stories live beside the components in `src/*.stories.tsx` for the single awai-os Storybook glob. Every story covers Light and Dark across the six states.
- Actions go through `useAction`, which runs `VALIDATE_ONLY` first and only applies the same parameters after a `VALID` receipt. The share action runs only inside a browser-action handler admitted by the canonical `kotoba-client-runtime` broker.
- The Android host compiles `packages/awai-system-bars/android` and calls `SystemBars.applyForUiMode` on creation and configuration changes. `App.tsx` applies `bind_native` once at the application root.

## Legacy CLJK contract

`src/app_memo/page.cljk`, `model.cljk`, and `source.cljk` remain in the repository as the data-contract reference. They are intentionally not deleted in this migration PR. Removing or replacing those CLJK files is a separate follow-up after the React screen and generated OSDK contract are aligned.

## Develop and test

```console
pnpm install
pnpm test
pnpm run typecheck
pnpm run build
```

The Android build uses the existing Tauri v3 host:

```console
pnpm run build:android:vm
```
