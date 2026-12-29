import { siteText } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import { secondaryPackaging } from "../data/secondary-packaging";

export default function SecondaryPackaging({ labels, section, quote, locale = "en" }: { labels?: string[]; section?: { heading: string; body: string }; quote?: string; locale?: Locale }) {
  const t = siteText(locale);
  return <section className="inner-container secondary-packaging" id="secondary-packaging" aria-labelledby="secondary-packaging-heading">
    <header className="packaging-heading">
      <div><p className="eyebrow">{t("SECONDARY PACKAGING / {count} DIRECTIONS", {count: secondaryPackaging.length})}</p><h2 id="secondary-packaging-heading">{section?.heading ?? <>{t("Beyond the capsule.")}<br /><span>{t("Designed for your brand.")}</span></>}</h2></div>
      <p>{section?.body ?? t("Explore {count} outer-packaging formats for single-dose beauty.", {count: secondaryPackaging.length})}</p>
    </header>
    <PackagingGrid labels={labels} />
    <div className="packaging-project"><a className="text-link" href="#inquiry">{quote ?? t("Discuss your packaging")} <span aria-hidden="true">↗</span></a></div>
  </section>;
}

export function PackagingGrid({ labels }: { labels?: string[] }) {
  return <div className="packaging-grid">{secondaryPackaging.map((format, index) => <article className={`packaging-card packaging-card--${format.id}`} key={format.id} aria-labelledby={`packaging-${format.id}`}>
      <figure className={`packaging-image packaging-image--${format.id}`}><img
        src={`/assets/secondary-packaging/${format.id}.webp`}
        srcSet={`/assets/secondary-packaging/${format.id}-small.webp ${format.smallWidth}w, /assets/secondary-packaging/${format.id}.webp ${format.width}w`}
        sizes="(max-width: 760px) 46vw, 30vw" alt={labels?.[index] ?? format.alt} width={format.width} height={format.height} loading="lazy" decoding="async"
      /></figure>
      <div className="packaging-copy">
        <p className="packaging-index">{String(index + 1).padStart(2, "0")} / {String(secondaryPackaging.length).padStart(2, "0")}</p>
        <h3 id={`packaging-${format.id}`}>{labels?.[index] ?? format.title}</h3>
      </div>
    </article>)}</div>;
}
