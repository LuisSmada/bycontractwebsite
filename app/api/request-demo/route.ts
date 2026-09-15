import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    // 1. Récupération des données du formulaire
    const { name, email, phone } = await request.json();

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
            <li><strong>Téléphone :</strong> ${phone}</li>
          </ul>
          <p>Connectez-vous pour le recontacter au plus vite !</p>
        </div>
      `,
    };

    const prospectMailOptions = {
      from: `"L'équipe BYCONTRACT" <${process.env.SMTP_USER}>`, // Apparaîtra comme "L'équipe BYCONTRACT"
      to: email, // L'adresse saisie dans le formulaire
      subject: "Confirmation de votre demande de démo - BYCONTRACT",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);">
          
          <!-- Header Violet -->
          <div style="background: linear-gradient(135deg, #9333ea, #7c3aed); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">BYCONTRACT</h1>
            <p style="color: #e9d5ff; margin-top: 8px; font-size: 15px; font-weight: 500;">Vos contrats méritent mieux qu'un dossier partagé.</p>
          </div>
          
          <!-- Corps du message -->
          <div style="background-color: #ffffff; padding: 40px 30px;">
            <h2 style="font-size: 20px; color: #0f172a; margin-top: 0;">Bonjour ${name},</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #475569;">
              Nous avons bien reçu votre demande de démonstration et nous vous en remercions.
            </p>
            
            <p style="font-size: 16px; line-height: 1.6; color: #475569;">
              Un de nos experts va vous contacter très prochainement au <strong>${phone}</strong> pour planifier un échange de 15 à 30 minutes. Ce sera l'occasion de comprendre vos enjeux et de vous montrer comment simplifier votre gestion contractuelle.
            </p>
            
            <!-- Encadré de réassurance -->
            <div style="background-color: #f8fafc; border-left: 4px solid #7c3aed; padding: 20px; margin: 30px 0; border-radius: 0 8px 8px 0;">
              <p style="margin: 0; font-size: 15px; color: #334155; font-weight: 600; margin-bottom: 12px;">
                Ce que nous aborderons ensemble :
              </p>
              <ul style="margin: 0; padding-left: 20px; color: #475569; font-size: 15px; line-height: 1.7;">
                <li>La centralisation de vos relations contractuelles</li>
                <li>La création et l'envoi pour signature</li>
                <li>Le suivi automatisé de vos échéances</li>
              </ul>
            </div>
            
            <p style="font-size: 16px; line-height: 1.6; color: #475569;">
              À très vite,<br>
              <strong style="color: #0f172a;">L'équipe BYCONTRACT</strong>
            </p>
          </div>
          
          <!-- Footer discret -->
          <div style="background-color: #f1f5f9; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0; font-size: 13px; color: #64748b;">
              Une solution éditée par Groupe BEYOND.<br>
              Vous recevez cet email suite à votre demande sur le site de BYCONTRACT
            </p>
          </div>
        </div>
      `,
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
