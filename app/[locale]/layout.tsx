import { ReactNode } from "react";

interface ILocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
}: Readonly<ILocaleLayoutProps>) {
  return <>{children}</>;
}
