// Consent for memo sharing is executed by the canonical kotoba-client-runtime broker in
// ui/src/consent.ts. This module is retained only as a reference for the legacy KOTOBA-164
// consent-scope vocabulary used by the old CLJK model.
export type ConsentScopeTier = "none" | "notice-record" | "explicit-per-operation" | "owner-only";
export const AUDIENCE_DIMENSIONS = {
  "owned-org": { reversibility: "reversible", impactScope: "owned-org", externalTransmission: "owned-destinations", personalData: "pseudonymous" },
  "external-link": { reversibility: "reversible", impactScope: "third-party", externalTransmission: "owned-destinations", personalData: "pseudonymous" },
  "external-send": { reversibility: "irreversible", impactScope: "third-party", externalTransmission: "external", personalData: "pseudonymous" },
} as const;
export function computeConsentScope(i: { reversibility: string; impactScope: string; externalTransmission: string; personalData: string }): ConsentScopeTier | null {
  if (i.reversibility === "irreversible" && (i.impactScope === "third-party" || i.impactScope === "public")) return "owner-only";
  if (i.reversibility === "irreversible" || i.impactScope === "third-party" || i.impactScope === "public") return "explicit-per-operation";
  if (i.externalTransmission !== "none" || i.personalData !== "none") return "notice-record";
  return "none";
}
