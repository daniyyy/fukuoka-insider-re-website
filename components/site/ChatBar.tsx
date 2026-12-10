"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AnalyticsLink } from "@/components/analytics/AnalyticsLink";
import type { Locale } from "@/config/site";
import { chatChannels } from "@/lib/contact/chat-channels";

const ariaLabel: Record<Locale, string> = { "zh-TW": "LINE・WhatsApp 聯絡", ja: "LINE・WhatsAppで相談", en: "Chat with us" };

/** Where the page already shows LINE / WhatsApp: the bar steps aside so the two never compete. */
const OWN_ACTIONS = ".fi-consult, .fi-footer, .fi-contact-routes, .fi-menu";

/**
 * Small bar fixed to the bottom of phones and tablets (Danny, 2026-12-10): LINE and WhatsApp one tap away.
 * Hidden on computers (they get QR codes instead), at the top of the page, and wherever the page already
 * shows these buttons. Deliberately a slim bar, not a large floating bubble (03_DECISIONS, Floating UI).
 */
export function ChatBar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);
  const visible = past && !covered;

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setPast(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const showing = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) showing.add(entry.target); else showing.delete(entry.target); });
      setCovered(showing.size > 0);
    });
    document.querySelectorAll(OWN_ACTIONS).forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("fi-chatbar-on", visible);
  }, [visible]);

  const chats = chatChannels(locale);
  return (
    <aside className={visible ? "fi-chatbar is-visible" : "fi-chatbar"} aria-label={ariaLabel[locale]} aria-hidden={!visible} inert={!visible}>
      {chats.map((chat) => (
        <AnalyticsLink
          className={chat.main && chat.channel === chats[0].channel ? "fi-button fi-chatbar__button" : "fi-button fi-button--outline fi-chatbar__button"}
          href={chat.href}
          target="_blank"
          rel="noreferrer"
          key={chat.channel}
          event={{ name: "contact_channel_click", locale, source: "chat-bar", channel: chat.channel }}
        >
          {chat.main ? chat.label : chat.name}
        </AnalyticsLink>
      ))}
    </aside>
  );
}
