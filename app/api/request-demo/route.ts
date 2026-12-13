import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildProspectEmail } from "@/lib/demo-email";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";
import { z } from "zod";

const LOCALE_LABELS: Record<Locale, string> = {
  fr: "Français",
  en: "Anglais",
  es: "Espagnol",
};

const demoRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(150),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s().-]{7,25}$/, "Numéro de téléphone invalide"),
  locale: z.string().optional(),
  website: z.string().optional(), // Champ Honeypot (doit rester vide)
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 3. Rate Limiter simple en mémoire (adapté à un serveur Node/Railway)
// Note : Sur Vercel (serverless), utilisez plutôt Upstash Redis (@upstash/ratelimit)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    // Vérification du Rate Limit par IP
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error: "Trop de demandes. Veuillez réessayer dans quelques minutes.",
        },
        { status: 429 },
      );
    }

    // Parsing et validation Zod
    const rawBody = await request.json();
    const parsed = demoRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données du formulaire invalides." },
        { status: 400 },
      );
    }

    const { name, email, phone, website } = parsed.data;

    if (website && website.trim() !== "") {
      return NextResponse.json({
        success: true,
        message: "Emails envoyés avec succès",
      });
    }

    const rawLocale = parsed.data.locale;
    const locale: Locale =
      rawLocale && hasLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

    // Échappement des données avant injection dans le HTML et les en-têtes
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    // Empêche l'injection d'en-têtes (retours à la ligne dans le sujet)
    const safeSubjectName = name.replace(/[\r\n]+/g, " ");

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM; // ex. "BYCONTRACT <contact@votre-domaine.com>", domaine vérifié chez Resend
    const notifyTo = process.env.DEMO_NOTIFY_EMAIL || process.env.CONTACT_ALIAS;

    if (!apiKey || !from || !notifyTo) {
      console.error(
        "Configuration e-mail incomplète : RESEND_API_KEY, RESEND_FROM et DEMO_NOTIFY_EMAIL (ou CONTACT_ALIAS) sont requis.",
      );
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email" },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    // E-mail interne : prévient l'équipe d'une nouvelle demande
    const adminMail = {
      from,
      to: [notifyTo],
      replyTo: email, // Permet de faire "Répondre" directement au prospect
      subject: `Nouvelle demande de démo [${locale.toUpperCase()}] : ${safeSubjectName}`,
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2 style="color: #7c3aed;">Nouvelle demande de démo pour BYCONTRACT</h2>
          <p>Un prospect souhaite échanger avec un agent :</p>
          <ul style="background: #f8fafc; padding: 20px; border-radius: 8px; list-style: none;">
            <li style="margin-bottom: 10px;"><strong>Nom :</strong> ${safeName}</li>
            <li style="margin-bottom: 10px;"><strong>Email :</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></li>
            <li style="margin-bottom: 10px;"><strong>Téléphone :</strong> ${safePhone}</li>
            <li><strong>Langue du prospect :</strong> ${LOCALE_LABELS[locale]} (${locale})</li>
          </ul>
          <p>Connectez-vous pour le recontacter au plus vite, dans sa langue !</p>
        </div>
      `,
    };

    // E-mail de confirmation au prospect, dans sa langue
    const prospectEmail = buildProspectEmail(locale, name, phone);
    const prospectMail = {
      from,
      to: [email],
      replyTo: process.env.CONTACT_ALIAS || undefined,
      subject: prospectEmail.subject,
      html: prospectEmail.html,
    };

    // Resend ne lève pas d'exception : chaque envoi renvoie { data, error }
    const [adminResult, prospectResult] = await Promise.all([
      resend.emails.send(adminMail),
      resend.emails.send(prospectMail),
    ]);

    if (adminResult.error || prospectResult.error) {
      console.error("Erreur Resend :", {
        admin: adminResult.error,
        prospect: prospectResult.error,
      });
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Emails envoyés avec succès",
    });
  } catch (error) {
    console.error("Erreur d'envoi d'e-mail :", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email" },
      { status: 500 },
    );
  }
}
