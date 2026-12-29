import { getLatestNews } from "../data/news";
import { articleDate } from "../data/blog";
import { languages, type Locale } from "../lib/i18n";
import translations from "../../locales/news.json";

export default function LatestNews({ locale = "en" }: { locale?: Locale }) {
  const copy = locale === "en" ? undefined : translations[locale];
  const news = getLatestNews(copy?.articles);
  return <section className="latest-news content-width" id="latest-news" aria-labelledby="latest-news-heading">
    <div className="latest-news-heading">
      <p className="eyebrow">{copy?.eyebrow ?? "FROM L COSMETIX"}</p>
      <h2 id="latest-news-heading">{copy?.heading ?? <>Latest<br />news.</>}</h2>
    </div>
    <div className="latest-news-list">{news.map((item) => <article className="news-story" key={item.id}>
      <div className="news-story-image"><img src={item.image.src} alt={copy ? "" : item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" /></div>
      <div className="news-story-copy">
        <div className="news-story-meta"><span>{item.category}</span>{item.dateLabel && (item.publishedAt ? <time dateTime={item.publishedAt}>{copy ? articleDate(item.publishedAt, languages[locale].tag) : item.dateLabel}</time> : <span>{item.dateLabel}</span>)}</div>
        <h3>{item.title}</h3><p>{item.summary}</p>
      </div>
    </article>)}</div>
  </section>;
}
