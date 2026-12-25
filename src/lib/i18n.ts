export const languages = {
  en: { name: "English", flag: "🇬🇧", tag: "en", dir: "ltr" },
  fr: { name: "Français", flag: "🇫🇷", tag: "fr", dir: "ltr" },
  es: { name: "Español", flag: "🇪🇸", tag: "es", dir: "ltr" },
  ja: { name: "日本語", flag: "🇯🇵", tag: "ja", dir: "ltr" },
  de: { name: "Deutsch", flag: "🇩🇪", tag: "de", dir: "ltr" },
  ru: { name: "Русский", flag: "🇷🇺", tag: "ru", dir: "ltr" },
  ar: { name: "العربية", flag: "", tag: "ar", dir: "rtl" },
  ms: { name: "Bahasa Melayu", flag: "🇲🇾", tag: "ms", dir: "ltr" },
  zh: { name: "简体中文", flag: "", tag: "zh-Hans", dir: "ltr" },
  "zh-hant": { name: "繁體中文", flag: "", tag: "zh-Hant", dir: "ltr" },
  ko: { name: "한국어", flag: "🇰🇷", tag: "ko", dir: "ltr" },
} as const;
export type Locale = keyof typeof languages;
export type TranslatedLocale = Exclude<Locale, "en">;
export type TranslatedSiteLocale = Exclude<TranslatedLocale, "zh-hant">;
export const locales = Object.keys(languages) as Locale[];
export const siteLocales = locales.filter((locale) => locale !== "zh-hant");
export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languages, value);
}
export function localizedPath(locale: Locale, path: string) {
  return locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
}
export function siteLocaleFor(locale: Locale) {
  return locale === "zh-hant" ? "zh" : locale;
}
