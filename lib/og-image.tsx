import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SITE_URL } from "@/lib/seo";

export const OG_SIZE = { width: 1200, height: 630 };

const BRAND = "#7440ef";
const INK = "#0b0f19";

const fontExtraBold = readFile(
  join(process.cwd(), "assets/fonts/plus-jakarta-sans-latin-800-normal.woff"),
);
const fontSemiBold = readFile(
  join(process.cwd(), "assets/fonts/plus-jakarta-sans-latin-600-normal.woff"),
);
const logoSvg = readFile(join(process.cwd(), "public/svg/BYCONTRACT.svg"));

// Image de partage (Open Graph / X) : logo, promesse et mention de l'essai, dans la langue de la page.
export async function renderShareImage(localeParam: string) {
  const locale = hasLocale(localeParam) ? localeParam : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const [extraBold, semiBold, logo] = await Promise.all([
    fontExtraBold,
    fontSemiBold,
    logoSvg,
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  const host = new URL(SITE_URL).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(116,64,239,0.22), rgba(255,255,255,0) 55%), radial-gradient(circle at 0% 100%, rgba(163,127,255,0.18), rgba(255,255,255,0) 50%)",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={188} height={112} alt="BYCONTRACT" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              marginBottom: 28,
              borderRadius: 999,
              border: "2px solid #dcd0ff",
              background: "#f6f3ff",
              color: "#5226b0",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {dict.hero.badge}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              color: INK,
            }}
          >
            <span>{dict.hero.titleStart}</span>
            <span style={{ color: BRAND }}>{dict.hero.titleEmphasis}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            fontWeight: 600,
            color: "#475569",
          }}
        >
          <span>{dict.trial.note}</span>
          <span style={{ color: BRAND }}>{host}</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Plus Jakarta Sans", data: semiBold, weight: 600, style: "normal" },
        { name: "Plus Jakarta Sans", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
