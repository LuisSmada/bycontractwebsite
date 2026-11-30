import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildProspectEmail } from "@/lib/demo-email";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";

export async function POST(request: Request) {
  try {
    // 1. Récupération des données du formulaire
    const body = await request.json();
    const { name, email, phone } = body;
    const locale: Locale = hasLocale(body.locale) ? body.locale : DEFAULT_LOCALE;

    // 2. Configuration du transporteur Nodemailer avec tes identifiants SMTP
    const transporter = nodemailer.createTransport({
      //   host: process.env.SMTP_HOST,
      //   port: Number(process.env.SMTP_PORT) || 465,
      //   secure: true, // true pour le port 465, false pour les autres ports
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 3. Configuration de l'email à envoyer
    const adminMailOptions = {
      from: process.env.SMTP_USER, // L'email qui envoie (doit correspondre au SMTP_USER)
      to: "ayoadams@outlook.fr", // L'email qui reçoit la demande
      replyTo: email, // Permet de faire "Répondre" directement au prospect
      subject: `Nouvelle demande de démo : ${name}`,
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2 style="color: #7c3aed;">Nouvelle demande de démo pour BYCONTRACT</h2>
          <p>Un prospect souhaite échanger avec un agent :</p>
          <ul style="background: #f8fafc; padding: 20px; border-radius: 8px; list-style: none;">
            <li style="margin-bottom: 10px;"><strong>Nom :</strong> ${name}</li>
            <li style="margin-bottom: 10px;"><strong>Email :</strong> <a href="mailto:${email}">${email}</a></li>
            <li style="margin-bottom: 10px;"><strong>Téléphone :</strong> ${phone}</li>
            <li><strong>Langue :</strong> ${locale}</li>
          </ul>
          <p>Connectez-vous pour le recontacter au plus vite !</p>
        </div>
      `,
    };

    const prospectEmail = buildProspectEmail(locale, name, phone);
    const prospectMailOptions = {
      from: `"BYCONTRACT" <${process.env.SMTP_USER}>`,
      to: email, // L'adresse saisie dans le formulaire
      subject: prospectEmail.subject,
      html: prospectEmail.html,
    };

    // 4. Envoi de l'email
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(prospectMailOptions),
    ]);

    return NextResponse.json({
      success: true,
      message: "Emails envoyés avec succès",
    });
  } catch (error) {
    console.error("Erreur Nodemailer :", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email" },
      { status: 500 },
    );
  }
}
