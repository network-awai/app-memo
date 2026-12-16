export const COLORS = {
  default: "標準",
  red: "赤",
  orange: "オレンジ",
  yellow: "黄",
  green: "緑",
  teal: "青緑",
  blue: "青",
  purple: "紫",
  pink: "ピンク",
  brown: "茶",
  gray: "灰",
} as const;
export type NoteColor = keyof typeof COLORS;
export const RECURRENCE_JA = { none: "繰り返さない", daily: "毎日", weekly: "毎週", monthly: "毎月", yearly: "毎年" } as const;
export const AUDIENCE_JA = { "owned-org": "Awai の仲間（あとで止められます）", "external-link": "外部の人にリンクで（あとで止められます）", "external-send": "外部に送る（取り消せません）" } as const;
export type ShareAudience = keyof typeof AUDIENCE_JA;
/** The Yotei event a Memo reminder appears as (Memo keeps only this id; Yotei owns the event). */
export const yoteiEventIdFor = (reminderId: string) => `memo-${reminderId}`;
export const tomorrowAt = (h: number, from = new Date()) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1, h);
