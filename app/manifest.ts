import type { MetadataRoute } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const dict = await getDictionary("fr");
  return {
    name: "BYCONTRACT",
    short_name: "BYCONTRACT",
    description: dict.meta.manifestDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#7440ef",
    lang: "fr",
    icons: [{ src: "/icon.png", type: "image/png" }],
  };
}
