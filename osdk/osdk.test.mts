import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { COMPANION_HEADERS, CROSS_APP_REFERENCES, ONTOLOGY_RID, REPO_META_OBJECT_TYPES } from "./constants.mts";
import { companionTargets } from "./oac-companion.mts";
import { getSchemaSummary, readIr } from "./runtime.mts";
import * as sdk from "./sdk/dist/index.js";
// The Awai VM CI (awai-pr-ci.mts) runs osdk.test.mts only, so it pulls in the action and Function suites.
import "./actions.test.mts";
import "./functions.test.mts";

const osdkDir = import.meta.dirname;
const USER_TYPES = ["Checklist", "ChecklistItem", "Label", "Note", "NoteLabel", "NotePin", "NoteShare", "Reminder"];

describe("network-awai/app-memo ontology", () => {
  it("generated SDK manifest matches the compiled user ontology", () => {
    const manifest = JSON.parse(readFileSync(join(osdkDir, "sdk-manifest.json"), "utf8"));
    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.ok(sdk.$Objects.Note && sdk.$Objects.ChecklistItem && sdk.$Actions.shareNote);
  });

  it("user ontology holds only user data; repository types live in repo-meta", () => {
    const summary = getSchemaSummary();
    assert.deepEqual([...summary.objectTypes].sort(), USER_TYPES);
    assert.deepEqual([...summary.repoMeta.objectTypes].sort(), [...REPO_META_OBJECT_TYPES].sort());
    for (const t of REPO_META_OBJECT_TYPES) assert.ok(!summary.objectTypes.includes(t), t);
    // Every action has create / modify / delete coverage for each object type.
    const ir = readIr("ontology.json");
    const kinds = new Map<string, Set<string>>();
    for (const { actionType } of Object.values<any>(ir.ontology.actionTypes)) {
      const rule = actionType.actionTypeLogic.logic.rules[0];
      const t = rule.addObjectRule?.objectTypeId ?? Object.values<any>(actionType.metadata.parameters).find((p) => p.type.type === "objectReference")?.type.objectReference.objectTypeId;
      if (!kinds.has(t)) kinds.set(t, new Set());
      kinds.get(t)!.add(rule.type);
    }
    for (const t of USER_TYPES) {
      assert.ok(kinds.get(t)?.has("addObjectRule"), `${t} create`);
      assert.ok(kinds.get(t)?.has("deleteObjectRule"), `${t} delete`);
    }
  });

  it("cross-app links point at the other apps' types by reference", () => {
    const ir = readIr("ontology.json");
    assert.deepEqual(Object.keys(ir.importedOntology.objectTypes).sort(), ["CalendarEvent", "Person"]);
    for (const ref of CROSS_APP_REFERENCES) {
      assert.ok(ir.ontology.linkTypes[ref.linkType], ref.linkType);
      assert.ok(!(ref.objectType in ir.ontology.objectTypes), `${ref.objectType} is not copied`);
      const imported = ir.importedOntology.objectTypes[ref.objectType].objectType;
      assert.deepEqual(imported.primaryKeys, [ref.primaryKey]);
      assert.deepEqual(Object.keys(imported.propertyTypes), [ref.primaryKey], "reference stub only");
    }
  });

  it("Kotoba OaC companions list the same classes", () => {
    const user = readFileSync(join(osdkDir, "ontology.oac.kotoba"), "utf8");
    const meta = readFileSync(join(osdkDir, "repo-meta", "ontology.oac.kotoba"), "utf8");
    assert.match(user, /\(:schema-version "kotoba\/oac\/v1"\)/);
    const classes = (s: string) => [...s.matchAll(/\(class :[\w-]+\/(\w+)/g)].map((m) => m[1]).sort();
    assert.deepEqual(classes(user), USER_TYPES);
    assert.deepEqual(classes(meta), [...REPO_META_OBJECT_TYPES].sort());
  });

  it("Kotoba OaC companions are byte-identical to the rendering of the compiled IR", () => {
    for (const [path, text] of companionTargets(COMPANION_HEADERS)) assert.equal(readFileSync(path, "utf8"), text, path);
  });
});
