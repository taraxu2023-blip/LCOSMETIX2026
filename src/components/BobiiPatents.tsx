import { siteText, siteMessages } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { bobiiPatents } from "../data/patents";
import PatentGallery from "./PatentGallery";

export default function BobiiPatents({ heading, introduction, locale = "en" }: { heading?: string; introduction?: string; locale?: Locale }) {
  const t = siteText(locale);
  return <section className="inner-container bobii-patents" id="patents" aria-labelledby="bobii-patents-heading">
    <p className="eyebrow">{t("BOBII BALL / PATENTS")}</p>
    <h2 id="bobii-patents-heading">{heading ?? <>{t("Innovation.")}<br /><span>{t("Protected by patents.")}</span></>}</h2>
    {introduction && <p>{introduction}</p>}
    <div className="bobii-patents-layout">
      <PatentGallery messages={siteMessages(locale, "PatentGallery")} patents={bobiiPatents} />
      <div className="bobii-patents-summary">
        <p className="eyebrow">{t("PATENT NUMBERS")}</p>
        <ul className="patent-number-list">{bobiiPatents.map((patent) => <li key={patent.number} translate="no">{patent.number}</li>)}</ul>
        <p className="patent-progress">{t("Further applications in progress.")}</p>
        <img className="patent-product-image" src="/assets/about-capsule-collection.webp" alt={t("BOBII BALL single-dose capsules in a collection jar")} width="1400" height="1050" loading="lazy" />
        <a className="text-link" href="#inquiry">{t("Discuss patent documentation")} <ArrowUpRight size="1.125rem" /></a>
      </div>
    </div>
  </section>;
}
