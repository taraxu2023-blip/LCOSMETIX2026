import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, languages } from "../../lib/i18n";
import "../globals.css";
import "../information.css";
import "../site-responsive.css";
import "../home-responsive.css";
import "../secondary-packaging.css";
import "../localized.css";
import "../blog.css";

export default async function LocalizedLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  const { tag, dir } = languages[locale];
  return <html lang={tag} dir={dir}><body>{children}</body></html>;
}
