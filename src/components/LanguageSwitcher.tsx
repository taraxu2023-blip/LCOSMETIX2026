import { Globe } from "@phosphor-icons/react/dist/ssr";
import { languages, type Locale } from "../lib/i18n";
import { pageLinks } from "../lib/locale-pages";

export default function LanguageSwitcher({ path, locale, label }: { path: string; locale: Locale; label: string }) {
  const current = languages[locale];
  return <details className="language-switcher relative" translate="no">
    <summary className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-neutral-300 px-3 text-sm" aria-label={label}>
      {current.flag ? <span aria-hidden="true">{current.flag}</span> : <Globe size="1rem" aria-hidden="true" />}
      <bdi>{current.name}</bdi><span aria-hidden="true">⌄</span>
    </summary>
    <nav aria-label={label} className="language-switcher-list absolute end-0 z-50 mt-2 min-w-40 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg">
      {pageLinks(path).map(({ locale: target, href }) => {
        const language = languages[target];
        return <a key={target} href={href} hrefLang={language.tag} lang={language.tag} dir={language.dir}
          aria-current={target === locale ? "page" : undefined} className="block rounded-lg px-3 py-2 text-sm hover:bg-neutral-100 focus-visible:bg-neutral-100">
          {language.flag && <span aria-hidden="true">{language.flag} </span>}{language.name}
        </a>;
      })}
    </nav>
  </details>;
}
