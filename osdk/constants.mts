export const REPO_FULL_NAME = "network-awai/app-memo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-memo-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appnotes" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMemo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Memo Notes Ontology" as const;
export const ONTOLOGY_SUMMARY = "User ontology for Memo (notes, pins, labels, checklists, reminders, colors, sharing, archive and trash), measured against Google Keep." as const;
export const SDK_PACKAGE_NAME = "@itonami/app-memo-osdk/1" as const;
export const REPO_META_NAMESPACE = "network.awai.appnotes.repo-meta" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

/** Object types moved out of the user ontology into osdk/repo-meta/ontology.mts. */
export const REPO_META_OBJECT_TYPES = ["ModelProvenance", "CatalogEntry", "DependencyFloor", "TestSuite"] as const;

/** Cross-app object types this ontology links to by reference (never copied). */
export const CROSS_APP_REFERENCES = [
  { objectType: "CalendarEvent", primaryKey: "eventId", repo: "network-awai/app-yotei", via: "Reminder.yoteiEventId", linkType: "memo-reminder-calendar-event" },
  { objectType: "Person", primaryKey: "personId", repo: "network-awai/app-renrakusaki", via: "NoteShare.granteePersonId", linkType: "memo-share-person" },
] as const;

export const COMPANION_HEADERS = {
  user: {
    name: "network.awai.appnotes.ontology",
    prefix: "app-memo",
    authority: "network-awai/app-memo",
    iriBase: "https://awai.network/ns/app-memo#",
    asOf: "2026-12-16",
    note: "User data only (Google Keep parity).",
  },
  meta: {
    name: "network.awai.appnotes.repo-meta",
    prefix: "app-memo-meta",
    authority: "network-awai/app-memo",
    iriBase: "https://awai.network/ns/app-memo/repo-meta#",
    asOf: "2026-12-16",
    note: "Repository records, kept out of the user ontology.",
  },
} as const;
