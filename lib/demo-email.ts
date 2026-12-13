import type { Locale } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";

const BRAND = "#7440ef";
const INK = "#0b0f19";
const MUTED = "#475569";
const FONT =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif";

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

interface LayoutOptions {
  lang: string;
  logoSrc: string;
  preheader: string;
  heading: string;
  showConfirmationIcon?: boolean;
  intro?: string;
  content: string;
  cta?: { label: string; url: string };
  footer: string;
}

// Gabarit commun : tableaux et styles en ligne, pour un rendu fiable dans Gmail, Outlook et Apple Mail.
// Le logo est un PNG hébergé sur le site (les clients e-mail n'affichent pas les SVG).
const renderLayout = ({
  lang,
  logoSrc,
  preheader,
  heading,
  showConfirmationIcon = true,
  intro,
  content,
  cta,
  footer,
}: LayoutOptions) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>BYCONTRACT</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f2fb;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4f2fb" style="background-color:#f4f2fb;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
        <tr>
          <td style="background-color:#ffffff;border:1px solid #e6e0f8;border-radius:20px;overflow:hidden;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr><td height="6" bgcolor="${BRAND}" style="height:6px;line-height:6px;font-size:0;background-color:${BRAND};">&nbsp;</td></tr>
              <tr>
                <td align="center" style="padding:36px 40px 8px;">
                  <a href="${SITE_URL}" target="_blank" style="text-decoration:none;">
                    <img src="${logoSrc}" width="150" height="66" alt="BYCONTRACT" style="display:block;border:0;outline:none;width:150px;height:auto;">
                  </a>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding:20px 40px 0;font-family:${FONT};">
                  ${showConfirmationIcon ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                    <tr>
                      <td width="48" height="48" align="center" valign="middle" bgcolor="#f1ebff" style="width:48px;height:48px;border-radius:24px;background-color:#f1ebff;color:${BRAND};font-size:24px;font-weight:700;line-height:48px;font-family:${FONT};">&#10003;</td>
                    </tr>
                  </table>` : ""}
                  <h1 style="margin:${showConfirmationIcon ? "18px" : "0"} 0 0;font-size:26px;line-height:1.25;font-weight:800;letter-spacing:-0.5px;color:${INK};font-family:${FONT};">${heading}</h1>
                  ${intro ? `<p style="margin:10px 0 0;font-size:15px;line-height:1.5;font-weight:600;color:${BRAND};font-family:${FONT};">${intro}</p>` : ""}
                </td>
              </tr>
              <tr>
                <td style="padding:28px 40px 8px;font-family:${FONT};font-size:16px;line-height:1.65;color:${MUTED};">
                  ${content}
                </td>
              </tr>
              ${
                cta
                  ? `<tr>
                <td align="center" style="padding:16px 40px 8px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                    <tr>
                      <td align="center" bgcolor="${BRAND}" style="border-radius:999px;background-color:${BRAND};">
                        <a href="${cta.url}" target="_blank" style="display:inline-block;padding:14px 32px;font-family:${FONT};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${cta.label}</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>`
                  : ""
              }
              <tr><td height="32" style="height:32px;line-height:32px;font-size:0;">&nbsp;</td></tr>
              <tr>
                <td align="center" bgcolor="#faf8ff" style="background-color:#faf8ff;border-top:1px solid #eee9fb;padding:24px 40px;font-family:${FONT};font-size:13px;line-height:1.6;color:#64748b;">
                  ${footer}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

const COPY: Record<
  Locale,
  {
    subject: string;
    heading: string;
    tagline: string;
    hello: (name: string) => string;
    received: string;
    contact: string;
    agendaTitle: string;
    agenda: string[];
    bye: string;
    team: string;
    cta: string;
    footer: string;
    lang: string;
  }
> = {
  fr: {
    subject: "Confirmation de votre demande de démo - BYCONTRACT",
    heading: "Votre demande est bien reçue",
    tagline: "Vos contrats, enfin sous contrôle.",
    hello: (name) => `Bonjour ${name},`,
    received:
      "Nous avons bien reçu votre demande de démonstration et nous vous en remercions.",
    contact:
      "Un de nos experts va vous contacter très prochainement pour planifier un échange de 15 à 30 minutes. Ce sera l'occasion de comprendre vos enjeux et de vous montrer comment garder le contrôle sur vos contrats.",
    agendaTitle: "Ce que nous aborderons ensemble",
    agenda: [
      "La centralisation de vos relations contractuelles",
      "La création et l'envoi pour signature",
      "Le suivi de vos échéances",
    ],
    bye: "À très vite,",
    team: "L'équipe BYCONTRACT",
    cta: "Découvrir BYCONTRACT",
    footer:
      "Une solution éditée par Groupe BEYOND.<br>Vous recevez cet e-mail suite à votre demande sur le site de BYCONTRACT.",
    lang: "fr",
  },
  en: {
    subject: "Your demo request is confirmed - BYCONTRACT",
    heading: "We’ve received your request",
    tagline: "Your contracts, finally under control.",
    hello: (name) => `Hello ${name},`,
    received: "We have received your demo request, and we thank you for it.",
    contact:
      "One of our experts will contact you shortly to schedule a 15 to 30-minute call. It's a chance to understand your needs and show you how to stay in control of your contracts.",
    agendaTitle: "What we will cover together",
    agenda: [
      "Centralizing your contractual relationships",
      "Creating contracts and sending them for signature",
      "Tracking your deadlines",
    ],
    bye: "Talk soon,",
    team: "The BYCONTRACT team",
    cta: "Discover BYCONTRACT",
    footer:
      "A product published by Groupe BEYOND.<br>You are receiving this email following your request on the BYCONTRACT website.",
    lang: "en",
  },
  es: {
    subject: "Confirmación de tu solicitud de demo - BYCONTRACT",
    heading: "Hemos recibido tu solicitud",
    tagline: "Tus contratos, por fin bajo control.",
    hello: (name) => `Hola ${name},`,
    received: "Hemos recibido tu solicitud de demostración y te lo agradecemos.",
    contact:
      "Uno de nuestros expertos se pondrá en contacto contigo en breve para planificar una llamada de 15 a 30 minutos. Será la ocasión de entender tus necesidades y mostrarte cómo mantener el control de tus contratos.",
    agendaTitle: "Lo que veremos juntos",
    agenda: [
      "La centralización de tus relaciones contractuales",
      "La creación y el envío para firma",
      "El seguimiento de tus vencimientos",
    ],
    bye: "Hasta muy pronto,",
    team: "El equipo de BYCONTRACT",
    cta: "Descubrir BYCONTRACT",
    footer:
      "Una solución editada por Groupe BEYOND.<br>Recibes este correo a raíz de tu solicitud en el sitio web de BYCONTRACT.",
    lang: "es",
  },
};

// Confirmation envoyée au prospect, dans sa langue.
export const buildProspectEmail = (
  locale: Locale,
  name: string,
  logoSrc: string,
) => {
  const c = COPY[locale];

  const content = `
    <p style="margin:0 0 14px;color:${INK};font-weight:700;">${c.hello(escapeHtml(name))}</p>
    <p style="margin:0 0 14px;">${c.received}</p>
    <p style="margin:0 0 22px;">${c.contact}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td bgcolor="#f6f3ff" style="background-color:#f6f3ff;border-left:4px solid ${BRAND};border-radius:0 12px 12px 0;padding:20px 22px;">
          <p style="margin:0 0 10px;font-size:15px;font-weight:700;color:${INK};">${c.agendaTitle}</p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            ${c.agenda
              .map(
                (item) => `<tr>
              <td style="padding:3px 0;font-size:15px;line-height:1.55;color:${MUTED};">${item}</td>
            </tr>`,
              )
              .join("")}
          </table>
        </td>
      </tr>
    </table>
    <p style="margin:24px 0 0;">${c.bye}<br><strong style="color:${INK};">${c.team}</strong></p>`;

  const stripTags = (value: string) => value.replace(/<[^>]+>/g, "");
  const text = [
    c.hello(name),
    "",
    c.received,
    "",
    c.contact,
    "",
    `${c.agendaTitle} :`,
    ...c.agenda.map((item) => `- ${item}`),
    "",
    c.bye,
    c.team,
    "",
    `${c.cta} : ${SITE_URL}/${locale}`,
    "",
    stripTags(c.footer.replace(/<br>/g, "\n")),
  ].join("\n");

  return {
    subject: c.subject,
    text,
    html: renderLayout({
      lang: c.lang,
      logoSrc,
      preheader: c.received,
      heading: c.heading,
      showConfirmationIcon: false,
      intro: c.tagline,
      content,
      cta: { label: c.cta, url: `${SITE_URL}/${locale}` },
      footer: c.footer,
    }),
  };
};

const LOCALE_LABELS: Record<Locale, string> = {
  fr: "Français",
  en: "Anglais",
  es: "Espagnol",
};

// Notification interne (en français), avec la langue du prospect pour lui répondre dans la bonne langue.
export const buildAdminEmail = (
  locale: Locale,
  name: string,
  email: string,
  phone: string,
  logoSrc: string,
) => {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const telHref = escapeHtml(phone.replace(/[^\d+]/g, ""));

  const row = (label: string, value: string) => `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #eee9fb;width:130px;font-size:13px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.04em;">${label}</td>
    <td style="padding:10px 0;border-bottom:1px solid #eee9fb;font-size:16px;color:${INK};font-weight:600;">${value}</td>
  </tr>`;

  const content = `
    <p style="margin:0 0 18px;">Un prospect souhaite échanger avec un agent.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${row("Nom", safeName)}
      ${row("E-mail", `<a href="mailto:${safeEmail}" style="color:${BRAND};text-decoration:none;">${safeEmail}</a>`)}
      ${row("Téléphone", `<a href="tel:${telHref}" style="color:${BRAND};text-decoration:none;">${safePhone}</a>`)}
      ${row("Langue", `${LOCALE_LABELS[locale]} (${locale})`)}
    </table>
    <p style="margin:20px 0 0;">Recontactez-le au plus vite, dans sa langue.</p>`;

  return {
    subject: `Nouvelle demande de démo [${locale.toUpperCase()}] : ${name.replace(/[\r\n]+/g, " ")}`,
    text: [
      "Un prospect souhaite échanger avec un agent.",
      "",
      `Nom : ${name}`,
      `E-mail : ${email}`,
      `Téléphone : ${phone}`,
      `Langue : ${LOCALE_LABELS[locale]} (${locale})`,
      "",
      "Recontactez-le au plus vite, dans sa langue.",
    ].join("\n"),
    html: renderLayout({
      lang: "fr",
      logoSrc,
      preheader: `${name} souhaite une démonstration de BYCONTRACT.`,
      heading: "Nouvelle demande de démo",
      content,
      cta: { label: "Répondre au prospect", url: `mailto:${safeEmail}` },
      footer: "Notification automatique envoyée depuis le site BYCONTRACT.",
    }),
  };
};
