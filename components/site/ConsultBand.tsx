import { AnalyticsLink } from "@/components/analytics/AnalyticsLink";
import { ArrowIcon } from "@/components/site/Icons";
import { QrCode } from "@/components/site/QrCode";
import { siteConfig, type Locale } from "@/config/site";
import { chatChannels, scanHint } from "@/lib/contact/chat-channels";

const labels: Record<Locale, { form: string; call: string }> = {
  "zh-TW": { form: "填寫諮詢表", call: "致電" },
  ja: { form: "相談フォーム", call: "電話で相談" },
  en: { form: "Enquiry form", call: "Call us" },
};

type Source = "homepage-final" | "service-page" | "about-page" | "help-page" | "calculator";

/**
 * The closing conversion band shared by every page (Danny, 2026-12-10): LINE and WhatsApp first.
 * Phones and tablets get buttons that open the chat app; computers get QR codes to scan with a phone
 * (the code is also a link, for visitors who use LINE or WhatsApp on the computer). The form and phone follow.
 */
export async function ConsultBand({ locale, title, body, source, id = "consultation" }: { locale: Locale; title: string; body: string; source: Source; id?: string }) {
  const t = labels[locale];
  const telephone = locale === "ja" ? siteConfig.contact.telephone : siteConfig.contact.telephoneInternational;
  const headingId = `${id}-title`;
  const chats = chatChannels(locale);
  const main = chats.filter((chat) => chat.main);
  const minor = chats.filter((chat) => !chat.main);
  return (
    <section className="fi-consult fi-on-dark" id={id} aria-labelledby={headingId}>
      <div className="fi-shell fi-consult__grid">
        <div className="fi-consult__copy">
          <h2 className="fi-h2" id={headingId}>{title}</h2>
          <p className="fi-lead">{body}</p>
        </div>
        <div className="fi-consult__actions">
          <div className="fi-consult__chats">
            {main.map((chat) => (
              <AnalyticsLink className="fi-button fi-button--light fi-consult__chat" href={chat.href} target="_blank" rel="noreferrer" key={chat.channel} event={{ name: "contact_channel_click", locale, source, channel: chat.channel }}>
                {chat.label}
                <ArrowIcon />
              </AnalyticsLink>
            ))}
          </div>
          <div className="fi-consult__qrs">
            {await Promise.all(main.map(async (chat) => (
              <AnalyticsLink className="fi-chat-qr fi-chat-qr--dark" href={chat.href} target="_blank" rel="noreferrer" key={chat.channel} event={{ name: "contact_channel_click", locale, source, channel: chat.channel }}>
                <QrCode value={chat.href} label={`${chat.name} QR`} />
                <span className="fi-chat-qr__name">{chat.name}</span>
                <span className="fi-chat-qr__hint">{scanHint[locale]}</span>
              </AnalyticsLink>
            )))}
          </div>
          <div className="fi-consult__more">
            {minor.map((chat) => (
              <AnalyticsLink className="fi-button fi-button--ghost-light" href={chat.href} target="_blank" rel="noreferrer" key={chat.channel} event={{ name: "contact_channel_click", locale, source, channel: chat.channel }}>
                {chat.name}
              </AnalyticsLink>
            ))}
            <AnalyticsLink className="fi-button fi-button--ghost-light" href={siteConfig.contact.consultation} target="_blank" rel="noreferrer" event={{ name: "google_form_outbound", locale, source }}>
              {t.form}
            </AnalyticsLink>
            <a className="fi-button fi-button--ghost-light fi-consult__tel" href={siteConfig.contact.telephoneHref} aria-label={`${t.call} ${telephone}`}>
              {telephone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
