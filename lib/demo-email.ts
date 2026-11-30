import type { Locale } from "@/lib/i18n/config";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const COPY: Record<
  Locale,
  {
    subject: string;
    tagline: string;
    hello: (name: string) => string;
    received: string;
    contact: (phone: string) => string;
    agendaTitle: string;
    agenda: string[];
    bye: string;
    team: string;
    footer: string;
    fontLang: string;
  }
> = {
  fr: {
    subject: "Confirmation de votre demande de démo - BYCONTRACT",
    tagline: "Vos contrats, enfin sous contrôle.",
    hello: (name) => `Bonjour ${name},`,
    received:
      "Nous avons bien reçu votre demande de démonstration et nous vous en remercions.",
    contact: (phone) =>
      `Un de nos experts va vous contacter très prochainement au <strong>${phone}</strong> pour planifier un échange de 15 à 30 minutes. Ce sera l'occasion de comprendre vos enjeux et de vous montrer comment garder le contrôle sur vos contrats.`,
    agendaTitle: "Ce que nous aborderons ensemble :",
    agenda: [
      "La centralisation de vos relations contractuelles",
      "La création et l'envoi pour signature",
      "Le suivi de vos échéances",
    ],
    bye: "À très vite,",
    team: "L'équipe BYCONTRACT",
    footer:
      "Une solution éditée par Groupe BEYOND.<br>Vous recevez cet email suite à votre demande sur le site de BYCONTRACT",
    fontLang: "fr",
  },
  en: {
    subject: "Your demo request is confirmed - BYCONTRACT",
    tagline: "Your contracts, finally under control.",
    hello: (name) => `Hello ${name},`,
    received:
      "We have received your demo request, and we thank you for it.",
    contact: (phone) =>
      `One of our experts will contact you shortly at <strong>${phone}</strong> to schedule a 15 to 30-minute call. It's a chance to understand your needs and show you how to stay in control of your contracts.`,
    agendaTitle: "What we will cover together:",
    agenda: [
      "Centralizing your contractual relationships",
      "Creating contracts and sending them for signature",
      "Tracking your deadlines",
    ],
    bye: "Talk soon,",
    team: "The BYCONTRACT team",
    footer:
      "A product published by Groupe BEYOND.<br>You are receiving this email following your request on the BYCONTRACT website",
    fontLang: "en",
  },
  es: {
    subject: "Confirmación de tu solicitud de demo - BYCONTRACT",
    tagline: "Tus contratos, por fin bajo control.",
    hello: (name) => `Hola ${name},`,
    received:
      "Hemos recibido tu solicitud de demostración y te lo agradecemos.",
    contact: (phone) =>
      `Uno de nuestros expertos se pondrá en contacto contigo en breve en el <strong>${phone}</strong> para planificar una llamada de 15 a 30 minutos. Será la ocasión de entender tus necesidades y mostrarte cómo mantener el control de tus contratos.`,
    agendaTitle: "Lo que veremos juntos:",
    agenda: [
      "La centralización de tus relaciones contractuales",
      "La creación y el envío para firma",
      "El seguimiento de tus vencimientos",
    ],
    bye: "Hasta muy pronto,",
    team: "El equipo de BYCONTRACT",
    footer:
      "Una solución editada por Groupe BEYOND.<br>Recibes este correo a raíz de tu solicitud en el sitio web de BYCONTRACT",
    fontLang: "es",
  },
};

export const buildProspectEmail = (
  locale: Locale,
  name: string,
  phone: string,
) => {
  const c = COPY[locale];
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);

  return {
    subject: c.subject,
    html: `
      <div lang="${c.fontLang}" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
        <div style="background: #7440ef; padding: 40px 30px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">BYCONTRACT</h1>
          <p style="color: #e9d5ff; margin-top: 8px; font-size: 15px; font-weight: 500;">${c.tagline}</p>
        </div>
        <div style="background-color: #ffffff; padding: 40px 30px;">
          <h2 style="font-size: 20px; color: #0f172a; margin-top: 0;">${c.hello(safeName)}</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #475569;">${c.received}</p>
          <p style="font-size: 16px; line-height: 1.6; color: #475569;">${c.contact(safePhone)}</p>
          <div style="background-color: #f8fafc; border-left: 4px solid #7440ef; padding: 20px; margin: 30px 0; border-radius: 0 8px 8px 0;">
            <p style="margin: 0 0 12px; font-size: 15px; color: #334155; font-weight: 600;">${c.agendaTitle}</p>
            <ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 15px; line-height: 1.7;">
              ${c.agenda.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <p style="font-size: 16px; line-height: 1.6; color: #475569;">
            ${c.bye}<br>
            <strong style="color: #0f172a;">${c.team}</strong>
          </p>
        </div>
        <div style="background-color: #f1f5f9; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="margin: 0; font-size: 13px; color: #64748b;">${c.footer}</p>
        </div>
      </div>
    `,
  };
};
