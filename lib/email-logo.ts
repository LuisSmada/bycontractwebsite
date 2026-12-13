import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_URL } from "@/lib/seo";

const LOGO_CID = "bycontract-logo";
const HOSTED_LOGO_URL = `${SITE_URL}/images/email-logo.png`;

// Lu une seule fois au démarrage ; null si le fichier est introuvable (on retombe alors sur l'URL du site).
const logoFile = readFile(
  join(process.cwd(), "public/images/email-logo.png"),
).catch(() => null);

// Le logo est joint à l'e-mail (image « inline ») : il s'affiche même si le site n'est pas accessible
// depuis le client e-mail (développement local, domaine pas encore en ligne).
export async function getEmailLogo() {
  const content = await logoFile;
  if (!content) return { src: HOSTED_LOGO_URL, attachments: undefined };

  return {
    src: `cid:${LOGO_CID}`,
    attachments: [{ filename: "bycontract-logo.png", content, contentId: LOGO_CID }],
  };
}
