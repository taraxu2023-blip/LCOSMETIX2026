import type { Locale, TranslatedLocale } from "./i18n";
import { makeTranslator, type SiteMessages } from "./detail-translator";
import clientKeys from "../../locales/details/client-keys.json";
import fr from "../../locales/details/fr.json";
import es from "../../locales/details/es.json";
import ja from "../../locales/details/ja.json";
import de from "../../locales/details/de.json";
import ru from "../../locales/details/ru.json";
import ar from "../../locales/details/ar.json";
import ms from "../../locales/details/ms.json";
import zh from "../../locales/details/zh.json";
import zhHant from "../../locales/details/zh-hant.json";
import ko from "../../locales/details/ko.json";

const catalogues: Record<TranslatedLocale, SiteMessages> = { fr, es, ja, de, ru, ar, ms, zh, "zh-hant": zhHant, ko };

export function siteText(locale: Locale) {
  return makeTranslator(locale === "en" ? undefined : catalogues[locale]);
}

export function siteMessages(locale: Locale, component: keyof typeof clientKeys): SiteMessages | undefined {
  if (locale === "en") return undefined;
  const catalogue = catalogues[locale];
  return Object.fromEntries(clientKeys[component].map((key) => [key, catalogue[key] ?? key]));
}
