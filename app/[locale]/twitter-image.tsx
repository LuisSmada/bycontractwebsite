import { renderShareImage } from "@/lib/og-image";

export const alt = "BYCONTRACT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return renderShareImage(locale);
}
