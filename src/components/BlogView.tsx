import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { articleDate, articlePath, blogArticles, blogPath, isBlogArticleAvailable, relatedBlogSlugs, type BlogArticle } from "../data/blog";
import { blogCopy, blogInquiryCopy, localizeBlogArticle } from "../lib/blog-content";
import { languages, localizedPath, type Locale } from "../lib/i18n";
import { dictionaries, english } from "../lib/locale-pages";
import { siteUrl } from "../lib/seo";
import Footer from "./Footer";
import LanguageSwitcher from "./LanguageSwitcher";
import LocalizedSite from "./LocalizedSite";
import Navigation from "./Navigation";

export default function BlogView({ locale, original }: { locale: Locale; original?: BlogArticle }) {
  const copy = blogCopy(locale);
  const language = languages[locale].tag;
  const path = original ? articlePath(original) : blogPath;
  const quote = locale === "en" ? english.inquiry.submit : dictionaries[locale].quote;
  const contactPath = localizedPath(locale, "/");
  const quoteLink = contactPath + "#contact";
  const articles = blogArticles.map((article) => {
    const articleLocale = isBlogArticleAvailable(article, locale) ? locale : "en";
    return { ...localizeBlogArticle(article, articleLocale), articleLocale, href: localizedPath(articleLocale, articlePath(article)) };
  });
  const published = original && localizeBlogArticle(original, locale);
  const relatedArticles = published ? (relatedBlogSlugs[published.slug] ?? []).flatMap((slug) => {
    const article = articles.find((candidate) => candidate.slug === slug);
    return article ? [article] : [];
  }) : [];
  const bodyInquiry = published?.bodyInquiry;
  const bodyInquiryCopy = bodyInquiry && (bodyInquiry.copy ?? blogInquiryCopy[locale][bodyInquiry.intent]);
  const content = <main id="content" className={locale === "en" ? "inner-page blog-page" : "blog-page localized-blog-page"}>
    {published ? <article className="inner-container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: published.title,
        description: published.description,
        image: [siteUrl + published.image.src],
        datePublished: published.publishedAt,
        inLanguage: language,
        mainEntityOfPage: siteUrl + localizedPath(locale, path),
        author: { "@type": "Organization", name: "L COSMETIX", url: siteUrl + localizedPath(locale, "/about") },
        publisher: { "@type": "Organization", name: "L COSMETIX", url: siteUrl + localizedPath(locale, "/") },
      }).replace(/</g, "\\u003c") }} />
      <header className="blog-intro blog-article-intro">
        <a href={localizedPath(locale, blogPath)} className="blog-back"><span aria-hidden="true">{languages[locale].dir === "rtl" ? "→" : "←"}</span> {copy.back}</a>
        <h1>{published.title}</h1>
        <p>{published.description}</p>
        <p className="blog-meta">L COSMETIX <span aria-hidden="true">·</span> <time dateTime={published.publishedAt}>{articleDate(published.publishedAt, language)}</time></p>
      </header>
      {published.imageCaption ? <figure className="blog-article-figure">
        <img className="blog-article-image" {...published.image} decoding="async" />
        <figcaption>{published.imageCaption}</figcaption>
      </figure> : <img className="blog-article-image" {...published.image} decoding="async" />}
      <div className="blog-copy">
        {published.sections.map((section, index) => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          {section.table && <table className="blog-comparison">
            <thead><tr>{section.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>{section.table.rows.map(([label, ...cells]) => <tr key={label}>
              <th scope="row">{label}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}
            </tr>)}</tbody>
          </table>}
          {section.figures && <div className="blog-examples">{section.figures.map(({ caption, ...image }) => <figure key={image.src}>
            <img {...image} loading="lazy" decoding="async" />
            <figcaption>{caption}</figcaption>
          </figure>)}</div>}
          {bodyInquiry && bodyInquiryCopy && index === bodyInquiry.afterSection && (
            <div className="blog-inline-inquiry">
              <p>{bodyInquiryCopy.note}</p>
              <a className="pill dark-pill" href={`${contactPath}?interest=${encodeURIComponent(bodyInquiry.intent)}#contact`}>
                {bodyInquiryCopy.label} <ArrowUpRight size="1rem" aria-hidden="true" />
              </a>
            </div>
          )}
        </section>)}
        <aside className="blog-cta">
          <div><h2>{copy.articleCta}</h2><a href={localizedPath(locale, published.next.href)}>{published.next.label} <ArrowUpRight size="1rem" /></a></div>
          <a className="pill dark-pill" href={quoteLink}>{quote} <ArrowUpRight size="1rem" /></a>
        </aside>
        {relatedArticles.length > 0 && <nav className="blog-reading" aria-label={copy.related}>
          <h2>{copy.related}</h2>
          <ul>{relatedArticles.map((article) => <li key={article.slug}><a href={article.href} lang={languages[article.articleLocale].tag} dir={languages[article.articleLocale].dir}>{article.title}{article.articleLocale !== locale && " · English"}</a></li>)}</ul>
        </nav>}
      </div>
    </article> : <div className="inner-container">
      <header className="blog-intro"><h1>{copy.heading}</h1><p>{copy.description}</p></header>
      <div className="blog-grid">
        {articles.map((article) => <article className="blog-card" key={article.slug}>
          <a href={article.href} hrefLang={languages[article.articleLocale].tag} lang={languages[article.articleLocale].tag} dir={languages[article.articleLocale].dir}>
            <div className="blog-card-image"><img {...(article.cardImage ?? article.image)} alt={article.image.alt} loading="lazy" decoding="async" /></div>
            <p className="blog-meta">{article.category}{article.articleLocale !== locale && " · English"} <span aria-hidden="true">·</span> <time dateTime={article.publishedAt}>{articleDate(article.publishedAt, language)}</time></p>
            <h2>{article.title} <ArrowUpRight size="1.25rem" aria-hidden="true" /></h2>
            <p>{article.description}</p>
          </a>
        </article>)}
      </div>
      <aside className="blog-cta">
        <div><h2>{copy.indexCta}</h2><p>{copy.indexNote}</p></div>
        <a className="pill dark-pill" href={quoteLink}>{quote} <ArrowUpRight size="1.0625rem" /></a>
      </aside>
    </div>}
  </main>;

  if (locale !== "en") return <LocalizedSite locale={locale} id="blog" path={path}>{content}</LocalizedSite>;
  return <>
    <Navigation activePath={blogPath} languageSwitcher={<LanguageSwitcher locale={locale} path={path} label={english.language} />} />
    <a className="skip-link" href="#content">Skip to content</a>
    {content}
    <Footer />
  </>;
}
