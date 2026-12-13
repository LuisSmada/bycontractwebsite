import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildAdminEmail, buildProspectEmail } from "@/lib/demo-email";
import { getEmailLogo } from "@/lib/email-logo";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";
import { z } from "zod";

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

    const apiKey = process.env.RESEND_API_KEY;
    const rawFrom = process.env.RESEND_FROM; // ex. "BYCONTRACT <contact@votre-domaine.com>", domaine vérifié chez Resend
    // Un nom d'expéditeur affiché est mieux perçu par les filtres anti-spam qu'une adresse nue.
    const from = rawFrom
      ? rawFrom.includes("<")
        ? rawFrom
        : `BYCONTRACT <${rawFrom}>`
      : undefined;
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
    const logo = await getEmailLogo();

    // E-mail interne : prévient l'équipe d'une nouvelle demande
    const adminEmail = buildAdminEmail(locale, name, email, phone, logo.src);
    const adminMail = {
      from,
      to: [notifyTo],
      replyTo: email, // Permet de faire "Répondre" directement au prospect
      subject: adminEmail.subject,
      html: adminEmail.html,
      text: adminEmail.text,
      attachments: logo.attachments,
    };

    // E-mail de confirmation au prospect, dans sa langue
    const prospectEmail = buildProspectEmail(locale, name, logo.src);
    const prospectMail = {
      from,
      to: [email],
      replyTo: process.env.CONTACT_ALIAS || undefined,
      subject: prospectEmail.subject,
      html: prospectEmail.html,
      text: prospectEmail.text,
      attachments: logo.attachments,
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
