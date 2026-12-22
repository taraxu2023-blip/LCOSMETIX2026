import type { Metadata } from "next";
import { company } from "../data/company";
import { languages, localizedPath, type Locale } from "./i18n";
import { english, pageLinks, translatedPages } from "./locale-pages";

const configuredUrl = process.env.SITE_URL;
export const siteUrl = configuredUrl && /^https:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i.test(configuredUrl)
  ? configuredUrl.replace(/\/$/, "") : company.website;
export const indexingEnabled = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production" && process.env.ENABLE_INDEXING !== "false"
  : process.env.ENABLE_INDEXING === "true";

export function alternateLanguages(path: string) {
  return {
    ...Object.fromEntries(pageLinks(path).map(({ locale, href }) => [languages[locale].tag, siteUrl + href])),
    "x-default": siteUrl + path,
  };
}

export function pageMetadata(copy: { title: string; description: string; keywords?: string[] }, path: string, locale: Locale = "en"): Metadata {
  const canonical = siteUrl + localizedPath(locale, path);
  const pageId = translatedPages.find((page) => page.path === path)?.id;
  const keywords = copy.keywords ?? (locale === "en" && pageId ? english.keywords[pageId] : undefined);
  return {
    title: copy.title,
    description: copy.description,
    keywords,
    alternates: { canonical, languages: alternateLanguages(path) },
    robots: { index: indexingEnabled, follow: indexingEnabled },
    openGraph: { title: copy.title, description: copy.description, type: "website", url: canonical },
  };
}
