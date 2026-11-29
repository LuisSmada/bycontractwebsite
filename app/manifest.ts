import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BYCONTRACT",
    short_name: "BYCONTRACT",
    description:
      "Logiciel de gestion de contrats pour freelances, startups et PME.",
    start_url: "/fr",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#7440ef",
    lang: "fr",
    icons: [{ src: "/icon.png", type: "image/png" }],
  };
}
