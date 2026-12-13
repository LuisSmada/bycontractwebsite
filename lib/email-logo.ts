import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_URL } from "@/lib/seo";

const LOGO_CID = "bycontract-logo";
const HOSTED_LOGO_URL = `${SITE_URL}/images/email-logo.png`;

// Un domaine public en HTTPS, en production : le logo peut être chargé depuis le site.
const canUseHostedLogo =
  process.env.NODE_ENV === "production" &&
  SITE_URL.startsWith("https://") &&
  !/localhost|127\.0\.0\.1/.test(SITE_URL);

// Lu une seule fois au démarrage ; null si le fichier est introuvable.
const logoFile = readFile(
  join(process.cwd(), "public/images/email-logo.png"),
).catch(() => null);

// En production, le logo est une image ordinaire chargée depuis le site : fond transparent,
// aucun aperçu de pièce jointe au survol. En développement (site inaccessible depuis le client
// e-mail), il est joint à l'e-mail pour rester visible.
export async function getEmailLogo() {
  if (canUseHostedLogo) return { src: HOSTED_LOGO_URL, attachments: undefined };

  const content = await logoFile;
  if (!content) return { src: HOSTED_LOGO_URL, attachments: undefined };

  return {
    src: `cid:${LOGO_CID}`,
    attachments: [
      { filename: "bycontract-logo.png", content, contentId: LOGO_CID },
    ],
  };
}
