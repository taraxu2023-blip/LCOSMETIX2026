import { getPublishedProducts, productHref } from "../data/products";
import { articlePath, blogArticles, blogPath, isBlogArticleAvailable } from "../data/blog";
import { locales, localizedPath, type Locale, type TranslatedLocale } from "./i18n";
import type { HomeHeroCopy } from "../components/HomeHero";
import en from "../../locales/en.json";
import fr from "../../locales/fr.json";
import es from "../../locales/es.json";
import ja from "../../locales/ja.json";
import de from "../../locales/de.json";
import ru from "../../locales/ru.json";
import ar from "../../locales/ar.json";
import ms from "../../locales/ms.json";
import zh from "../../locales/zh.json";
import zhHant from "../../locales/zh-hant.json";
import ko from "../../locales/ko.json";

export type PageId = "home" | "product" | "innovations" | "oem" | "about";
type Section = { heading: string; body: string; alt?: string };
type PageCopy = {
  title: string;
  description: string;
  keywords: string[];
  heading: string;
  introduction: string;
  sections: Section[];
};
export type InquiryCopy = typeof en.inquiry;
export type SiteCopy = {
  hero: HomeHeroCopy;
  blog: string;
  language: string;
  navigation: Record<PageId, string>;
  menu: string;
  quote: string;
  skip: string;
  inquiry: InquiryCopy;
  packaging: string[];
  pages: Record<PageId, PageCopy>;
};
export const dictionaries: Record<TranslatedLocale, SiteCopy> = { fr, es, ja, de, ru, ar, ms, zh, "zh-hant": zhHant, ko };
export const english = en;

const pages = [
  { id: "home", path: "/" },
  { id: "innovations", path: "/single-dose-technology" },
  { id: "oem", path: "/oem-odm" },
  { id: "about", path: "/about" },
] as const;
const bobii = getPublishedProducts().find(({ id }) => id === "bobii-ball");
export const translatedPages = bobii ? [...pages, { id: "product" as const, path: productHref(bobii) }] : pages;
export function availableLocales(path: string): Locale[] {
  const article = blogArticles.find((entry) => articlePath(entry) === path);
  if (article) return locales.filter((locale) => isBlogArticleAvailable(article, locale));
  if (path === blogPath) return locales;
  return translatedPages.some((page) => page.path === path) ? locales : ["en"];
}
export function pageLinks(path: string) {
  return availableLocales(path).map((locale) => ({ locale, href: localizedPath(locale, path) }));
}
