import { ActionButton, Dialog } from "@osdk/react-components/primitives";
import { Field, Stack } from "@awai/ui/react";
import type { ScreenState } from "./MemoScreen.js";

const meta = {
  title: "Memo/MemoEditor",
  component: Field,
  parameters: { layout: "padded" },
};
export default meta;

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Dialog isOpen onOpenChange={() => undefined} title={`メモを編集（${state}）`} footer={<ActionButton variant="primary">保存する</ActionButton>}>
              <Stack>
                <Field id={`memo-editor-${theme}-${state}`} label="メモの内容">
                  {(attributes) => <textarea {...attributes} rows={6} defaultValue="旅行の持ち物" />}
                </Field>
              </Stack>
            </Dialog>
          </div>
        )),
      )}
    </div>
  ),
};
