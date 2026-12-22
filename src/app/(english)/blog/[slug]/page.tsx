import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "../../../../components/Footer";
import Navigation from "../../../../components/Navigation";
import { articleDate, articlePath, blogArticles, blogPath, getBlogArticle } from "../../../../data/blog";
import { pageMetadata, siteUrl } from "../../../../lib/seo";
import "../../../blog.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

async function resolveArticle(params: Props["params"]) {
  const article = getBlogArticle((await params).slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await resolveArticle(params);
  const title = `${article.title} | L COSMETIX`;
  const metadata = pageMetadata({ title, description: article.description }, articlePath(article));
  const { src, ...image } = article.image;
  return {
    ...metadata,
    openGraph: {
      type: "article",
      title,
      description: article.description,
      url: siteUrl + articlePath(article),
      images: [{ ...image, url: siteUrl + src }],
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const article = await resolveArticle(params);
  const related = blogArticles.filter(({ slug }) => slug !== article.slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: [siteUrl + article.image.src],
    datePublished: article.publishedAt,
    inLanguage: "en",
    mainEntityOfPage: siteUrl + articlePath(article),
    author: { "@type": "Organization", name: "L COSMETIX", url: siteUrl + "/about" },
    publisher: { "@type": "Organization", name: "L COSMETIX", url: siteUrl + "/" },
  };

  return <>
    <Navigation activePath={blogPath} />
    <a className="skip-link" href="#article-content">Skip to content</a>
    <main id="article-content" className="inner-page blog-page">
      <article className="inner-container">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <header className="blog-intro blog-article-intro">
          <a href={blogPath} className="blog-back">← Blog</a>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <p className="blog-meta">L COSMETIX <span aria-hidden="true">·</span> <time dateTime={article.publishedAt}>{articleDate(article.publishedAt)}</time></p>
        </header>
        <img className="blog-article-image" {...article.image} decoding="async" />
        <div className="blog-copy">
          {article.sections.map((section) => <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          </section>)}
          <section className="blog-reading">
            <h2>References</h2>
            <ul>{article.sources.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </section>
          <aside className="blog-cta">
            <div><h2>Discuss your next project</h2><a href={article.next.href}>{article.next.label} <ArrowUpRight size="1rem" /></a></div>
            <a className="pill dark-pill" href="/#contact">Get a Quote <ArrowUpRight size="1rem" /></a>
          </aside>
          <nav className="blog-reading" aria-label="Related articles">
            <h2>Related articles</h2>
            <ul>{related.map((item) => <li key={item.slug}><a href={articlePath(item)}>{item.title}</a></li>)}</ul>
          </nav>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
