// In-process OSDK runtime: the generated SDK client plus the IR executor (ontology-runtime.mts)
// with this app's domain rules, Functions and the Green-Cross / Credential Cards guards.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  CREDENTIAL_CARDS_ADR,
  CROSS_APP_REFERENCES,
  GREEN_CROSS_ADR,
  ONTOLOGY_API_NAME,
  ONTOLOGY_NAMESPACE,
  ONTOLOGY_RID,
  REPO_FULL_NAME,
  REPO_META_NAMESPACE,
  RESERVED_YATAVERSE_PORT,
} from "./constants.mts";
import { RULES } from "./domain-rules.mts";
import { QUERY_TYPES } from "./functions.mts";
import { createOntologyStore, runQuery, type ActionResult, type Params } from "./ontology-runtime.mts";
import { $Actions, $Objects, $ontologyRid } from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
export const readIr = (rel: string) => JSON.parse(readFileSync(join(osdkDir, rel), "utf8"));

const SECRET_PATTERNS = [
  /\bsk-[A-Za-z0-9_-]{16,}\b/,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\blin_api_[A-Za-z0-9_]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----/,
];
const FORBIDDEN_KEYS = new Set(["privatekey", "private_key", "passphrase", "secret", "apikey", "api_key", "password", "token", "accesstoken", "access_token", "authorization", "cookie"]);

export { $Actions, $Objects, $ontologyRid };

/** ADR-0093: no credential keys or secret-shaped values in any action payload (fail-closed). */
export function assertCredentialFree(params: Params): string | null {
  for (const [k, v] of Object.entries(params)) {
    if (FORBIDDEN_KEYS.has(k.toLowerCase())) return `${CREDENTIAL_CARDS_ADR}:FORBIDDEN_KEY:${k}`;
    if (typeof v === "string" && SECRET_PATTERNS.some((re) => re.test(v))) return `${CREDENTIAL_CARDS_ADR}:SECRET_VALUE:${k}`;
  }
  return null;
}

export function createDomainOsdkRuntime() {
  const store = createOntologyStore(readIr("ontology.json"), RULES);
  const client: Client = createClient("http://127.0.0.1:0", $ontologyRid, async () => "local-inprocess");

  function guarded(params: Params): ActionResult | null {
    if (params.egressPermitted === true) return { ok: false, code: `${GREEN_CROSS_ADR}:EGRESS_REJECTED` };
    const leak = assertCredentialFree(params);
    return leak ? { ok: false, code: leak } : null;
  }

  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    sdkOntologyRid: $ontologyRid,
    namespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
    client,
    store,
    view: store.view,
    apply: (apiName: string, params: Params, opts: Parameters<typeof store.apply>[2]) => guarded(params) ?? store.apply(apiName, params, opts),
    execute: (apiName: string, params: Params, now: Date) => guarded(params) ?? store.execute(apiName, params, now),
    query: (apiName: string, params: Params) => {
      const q = QUERY_TYPES[apiName];
      if (!q) throw new Error(`Unknown query type: ${apiName}`);
      return runQuery(q, store.view, params);
    },
  };
}

export function getSchemaSummary() {
  const ir = readIr("ontology.json");
  const meta = existsSync(join(osdkDir, "repo-meta", "ontology.json")) ? readIr("repo-meta/ontology.json") : { ontology: { objectTypes: {} } };
  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    ontologyNamespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    objectTypes: Object.keys(ir.ontology.objectTypes),
    actionTypes: Object.keys(ir.ontology.actionTypes),
    linkTypes: Object.keys(ir.ontology.linkTypes),
    queryTypes: Object.keys(QUERY_TYPES),
    importedObjectTypes: Object.keys(ir.importedOntology?.objectTypes ?? {}),
    crossAppReferences: CROSS_APP_REFERENCES,
    repoMeta: { namespace: REPO_META_NAMESPACE, objectTypes: Object.keys(meta.ontology.objectTypes) },
    adrs: { greenCross: GREEN_CROSS_ADR, credentialCards: CREDENTIAL_CARDS_ADR },
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
  };
}
