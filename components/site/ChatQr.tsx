"use client";

import { useEffect, useRef } from "react";

import { AnalyticsLink } from "@/components/analytics/AnalyticsLink";
import type { Locale } from "@/config/site";
import { trackEvent } from "@/lib/analytics/events";
import type { ChatChannel } from "@/lib/contact/chat-channels";

const copy: Record<Locale, { scan: string; enlarge: string; open: (name: string) => string; close: string }> = {
  "zh-TW": { scan: "用手機掃描，加我們為好友", enlarge: "點擊放大", open: (name) => `在這部電腦開啟 ${name}`, close: "關閉" },
  ja: { scan: "スマホで読み取って、友だち追加してください", enlarge: "クリックで拡大", open: (name) => `このパソコンで${name}を開く`, close: "閉じる" },
  en: { scan: "Scan with your phone to add us", enlarge: "Click to enlarge", open: (name) => `Open ${name} on this computer`, close: "Close" },
};

type Props = {
  svg: string;
  channel: ChatChannel;
  name: string;
  href: string;
  locale: Locale;
  source: "contact-page" | "homepage-final" | "service-page" | "about-page" | "help-page" | "calculator";
  tone?: "dark" | "light";
};

/**
 * A QR code for computers (Danny, 2026-12-10): clicking it opens a larger copy that is easy to scan,
 * with a link for visitors who use LINE or WhatsApp on the computer itself.
 */
export function ChatQr({ svg, channel, name, href, locale, source, tone = "dark" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = copy[locale];
  // Clicking the dimmed area outside the card closes it (Esc and the close button work too).
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const onClick = (event: MouseEvent) => { if (event.target === element) element.close(); };
    element.addEventListener("click", onClick);
    return () => element.removeEventListener("click", onClick);
  }, []);
  const open = () => {
    dialog.current?.showModal();
    trackEvent({ name: "contact_channel_click", locale, source, channel });
  };
  return (
    <>
      <button type="button" className={`fi-chat-qr fi-chat-qr--${tone}`} onClick={open} aria-haspopup="dialog">
        <span className="fi-qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
        <span className="fi-chat-qr__name">{name}</span>
        <span className="fi-chat-qr__hint">{t.enlarge}</span>
      </button>
      <dialog ref={dialog} className="fi-qr-dialog" aria-label={`${name} QR`}>
        <div className="fi-qr-dialog__inner">
          <button type="button" className="fi-qr-dialog__close" onClick={() => dialog.current?.close()} aria-label={t.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <p className="fi-qr-dialog__name">{name}</p>
          <span className="fi-qr fi-qr-dialog__code" role="img" aria-label={`${name} QR`} dangerouslySetInnerHTML={{ __html: svg }} />
          <p className="fi-qr-dialog__scan">{t.scan}</p>
          <AnalyticsLink className="fi-text-link fi-qr-dialog__open" href={href} target="_blank" rel="noreferrer" event={{ name: "contact_channel_click", locale, source, channel }}>
            {t.open(name)}
          </AnalyticsLink>
        </div>
      </dialog>
    </>
  );
}
