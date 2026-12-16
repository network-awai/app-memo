// The KOTOBA-164 tier of an audience, from Memo's own consent rule (osdk/consent.mts).
import { AUDIENCE_DIMENSIONS, computeConsentScope, type ConsentDimensions } from "../../osdk/consent.mts";
import type { ConsentTier } from "./awai-osdk/ui.js";

export function tierOf(audience: string): ConsentTier {
  const dims = (AUDIENCE_DIMENSIONS as Record<string, ConsentDimensions>)[audience];
  return (dims ? computeConsentScope(dims) : null) ?? "owner-only";
}
