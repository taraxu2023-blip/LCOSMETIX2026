import type { ReactNode } from "react";
import { ArrowUpRight, List } from "@phosphor-icons/react/dist/ssr";
import { blogPath } from "../data/blog";
import { company } from "../data/company";
import { localizedPath, siteLocaleFor, type TranslatedLocale } from "../lib/i18n";
import { dictionaries, traditionalBlogNavigation, translatedPages, type PageId } from "../lib/locale-pages";
import LanguageSwitcher from "./LanguageSwitcher";

export default function LocalizedSite({ locale, id, path, children }: {
  locale: TranslatedLocale;
  id: PageId | "blog";
  path: string;
  children: ReactNode;
}) {
  const dictionary = locale === "zh-hant" ? traditionalBlogNavigation : dictionaries[locale];
  const siteLocale = siteLocaleFor(locale);
  const home = localizedPath(siteLocale, "/");
  const navigationLinks = translatedPages.filter(({ id }) => id !== "home").map((item) => (
    <a key={item.path} href={localizedPath(siteLocale, item.path)} aria-current={item.id === id ? "page" : undefined}>
      {dictionary.navigation[item.id]}
    </a>
  ));
  const blogLink = <a href={localizedPath(locale, blogPath)} aria-current={id === "blog" ? "page" : undefined}>{dictionary.blog}</a>;
  return <div className={id === "home" ? "localized-site localized-home" : "localized-site"} id="top">
    <a href="#content" className="skip-link">{dictionary.skip}</a>
    <header className="localized-header">
      <a href={home}><img src="/assets/lcosmetix-logo.webp" width="256" height="34" alt={company.displayName} /></a>
      <nav aria-label={dictionary.menu} className="localized-nav">{navigationLinks}{blogLink}</nav>
      <div className="localized-header-actions">
        <LanguageSwitcher locale={locale} path={path} label={dictionary.language} />
        <a href={id === "blog" || id === "about" ? home + "#contact" : "#inquiry"} className="pill localized-header-quote">
          {dictionary.quote}<ArrowUpRight size="1rem" />
        </a>
        <details className="localized-menu">
          <summary className="pill">{dictionary.menu}<List size="1.125rem" /></summary>
          <nav aria-label={dictionary.menu} className="localized-menu-links">
            {navigationLinks}{blogLink}
            {id === "home" && <a className="localized-compact-quote" href="#inquiry">{dictionary.quote}</a>}
          </nav>
        </details>
      </div>
    </header>
    {children}
    <footer className="inner-container localized-footer">
      <nav aria-label={dictionary.menu}>{translatedPages.map((item) =>
        <a key={item.path} href={localizedPath(siteLocale, item.path)}>{dictionary.navigation[item.id]}</a>)}{blogLink}</nav>
      <address><a href={`mailto:${company.email}`}>{company.email}</a><span>{company.address}</span></address>
    </footer>
  </div>;
}
