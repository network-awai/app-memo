import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const descriptor = JSON.parse(readFileSync(resolve(root, "operations/descriptor.json"), "utf8"));
const ontology = JSON.parse(readFileSync(resolve(root, "osdk/ontology.json"), "utf8"));

test("Memo descriptor is generated from the app ontology catalog", () => {
  assert.equal(descriptor.appId, "network.awai.memo");
  assert.equal(descriptor.screen.id, "app");
  assert.equal(descriptor.operationsModule, "operations/memo.mts");
  assert.equal(descriptor.bridgeRegistration.entry.appId, descriptor.appId);
  assert.equal(descriptor.bridgeRegistration.entry.prefix, "memo");
  assert.deepEqual(descriptor.catalog.objects, ["Note", "Checklist", "ChecklistItem", "Label", "NoteShare", "Reminder"]);
  assert.deepEqual(descriptor.catalog.actions, ["create-note", "update-note", "archive-note", "share-note", "set-reminder", "pin-note"]);
  assert.equal(descriptor.catalog.toolCount, 12);
  assert.equal(descriptor.mcpTools.length, 12);
  assert.ok(descriptor.mcpTools.every((tool: any) => tool.mappingStatus === "implemented"));
  assert.ok(descriptor.mcpTools.every((tool: any) => tool.resourceUri === "ui://network.awai.memo/app"));

  assert.equal(descriptor.operations.length, 12);
  assert.equal(descriptor.operations.filter((operation: any) => operation.readOnly).length, 6);
  assert.equal(descriptor.operations.filter((operation: any) => !operation.readOnly).length, 6);
  assert.equal(descriptor.screenTools.length, 2);
  assert.equal(descriptor.screenTools.filter((operation: any) => operation.visibility?.[0] === "app").length, 2);
});

test("every descriptor operation maps to an MCP tool, AG-UI event and A2UI component", () => {
  for (const operation of descriptor.operations) {
    const tool = descriptor.mcpTools.find((entry: any) => entry.operationId === operation.name);
    assert.ok(tool, `missing MCP tool for ${operation.name}`);
    assert.equal(tool.consentRequired, !operation.readOnly);
    assert.equal(tool.resourceUri, "ui://network.awai.memo/app");
    const agUi = descriptor.agUiMappings.find((entry: any) => entry.operationId === operation.name);
    assert.ok(agUi, `missing AG-UI mapping for ${operation.name}`);
    assert.equal(agUi.eventName, operation.readOnly ? "STATE_SNAPSHOT" : "ACTION_REQUEST");
    assert.equal(agUi.mappingStatus, "implemented");
    const a2ui = descriptor.a2UiMappings.find((entry: any) => entry.operationId === operation.name);
    assert.ok(a2ui, `missing A2UI mapping for ${operation.name}`);
    assert.equal(a2ui.componentType, operation.readOnly ? "List" : "Button");
    assert.equal(a2ui.mappingStatus, "implemented");
  }
  assert.ok(descriptor.a2UiMappings.every((entry: any) => entry.componentType !== "Text" || entry.sourceKind === "function"));
});

test("the operations module is the generated Itonami module shape and exposes the screen descriptor", () => {
  const source = readFileSync(resolve(root, "operations/memo.mts"), "utf8");
  assert.match(source, /export const app = descriptor\.app/);
  assert.match(source, /export const screens = \[\{ \.\.\.descriptor\.screen, html: \(\) => buildScreen\(\) \}\]/);
  assert.match(source, /export const operations = \[/);
  assert.match(source, /\.\.\.descriptor\.operations\.map/);
  assert.match(source, /export function call\(/);
  assert.match(source, /consent: \(_args: Record<string, unknown>\) => consent\[operation\.name\]/);
});

test("screen tools carry app-only visibility and consent-gated writes", () => {
  assert.deepEqual(descriptor.screenTools.map((operation: any) => operation.name), ["get_state", "put_state"]);
  assert.deepEqual(descriptor.screenTools.map((operation: any) => operation.visibility), [["app"], ["app"]]);
  assert.equal(descriptor.screenTools.find((operation: any) => operation.name === "put_state").destructive, true);
  assert.equal(descriptor.screenTools.find((operation: any) => operation.name === "put_state").readOnly, false);
});

test("the screen module embeds the real app body bundle and marks MCP mode", () => {
  const screen = readFileSync(resolve(root, "operations/screen.mts"), "utf8");
  const main = readFileSync(resolve(root, "ui/src/main.tsx"), "utf8");
  assert.match(screen, /readFileSync\(resolve\(dist, "app\.js"\)/);
  assert.match(screen, /globalThis\.__MEMO_MCP__=true/);
  assert.match(screen, /readFileSync\(resolve\(dist, "style\.css"\)/);
  assert.match(main, /memo_get_state/);
  assert.match(main, /memo_put_state/);
  assert.match(main, /engine\.execute =/);
});

test("the ontology source contains no orphan object or action outside the descriptor", () => {
  assert.deepEqual(Object.keys(ontology.ontology.objectTypes).filter((name) => descriptor.catalog.objects.includes(name)).sort(), [...descriptor.catalog.objects].sort());
  assert.deepEqual(Object.keys(ontology.ontology.actionTypes).sort(), [...descriptor.catalog.actions].sort());
});
