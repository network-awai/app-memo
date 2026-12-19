import { MemoScreen, type ScreenState } from "./MemoScreen.js";

const meta = {
  title: "Memo/MemoScreen",
  component: MemoScreen,
  args: { forcedState: "empty" as ScreenState },
  parameters: { layout: "fullscreen" },
};

export default meta;

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const AllStates = {
  render: () => (
    <div className="memo-storybook-grid">
      {states.map((state) => (
        <div key={state} data-awai-theme="light" data-state={state}>
          <MemoScreen forcedState={state} />
        </div>
      ))}
    </div>
  ),
};

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <MemoScreen forcedState={state} />
          </div>
        )),
      )}
    </div>
  ),
};
