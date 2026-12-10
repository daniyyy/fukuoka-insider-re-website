import { siteConfig, type Locale } from "@/config/site";

/**
 * LINE and WhatsApp are the first way in (Danny, 2026-12-10): visitors are guided to message us before the form.
 * Order follows the readers: Taiwan uses LINE, Hong Kong WhatsApp, English readers mostly WhatsApp,
 * Japanese readers LINE (WhatsApp stays available there, but only as a secondary link).
 */
export type ChatChannel = "line" | "whatsapp";

const order: Record<Locale, ChatChannel[]> = {
  "zh-TW": ["line", "whatsapp"],
  ja: ["line", "whatsapp"],
  en: ["whatsapp", "line"],
};

const labels: Record<Locale, Record<ChatChannel, string>> = {
  "zh-TW": { line: "LINE 聯絡", whatsapp: "WhatsApp 聯絡" },
  ja: { line: "LINEで相談", whatsapp: "WhatsAppで相談" },
  en: { line: "Chat on LINE", whatsapp: "Chat on WhatsApp" },
};

export const chatNames: Record<ChatChannel, string> = { line: "LINE", whatsapp: "WhatsApp" };

export const scanHint: Record<Locale, string> = {
  "zh-TW": "用手機掃描",
  ja: "スマホで読み取り",
  en: "Scan with your phone",
};

/** Channels in reading order for this language; `main` is false for a channel shown only as a secondary link. */
export function chatChannels(locale: Locale) {
  return order[locale].map((channel) => ({
    channel,
    href: channel === "line" ? siteConfig.contact.line : siteConfig.contact.whatsapp,
    label: labels[locale][channel],
    name: chatNames[channel],
    main: !(locale === "ja" && channel === "whatsapp"),
  }));
}
