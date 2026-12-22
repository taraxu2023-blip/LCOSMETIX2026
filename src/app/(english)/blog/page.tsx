import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Footer from "../../../components/Footer";
import Navigation from "../../../components/Navigation";
import { articleDate, articlePath, blogArticles, blogPath } from "../../../data/blog";
import { pageMetadata } from "../../../lib/seo";
import "../../blog.css";

export const metadata = pageMetadata({
  title: "Single-Dose Cosmetic Packaging Blog | L COSMETIX",
  description: "Buying guides and development checklists for single-dose cosmetic packaging, serum capsules, beauty sampling and formula compatibility.",
}, blogPath);

export default function BlogPage() {
  return <>
    <Navigation activePath={blogPath} />
    <a className="skip-link" href="#blog-content">Skip to content</a>
    <main id="blog-content" className="inner-page blog-page">
      <div className="inner-container">
        <header className="blog-intro">
          <h1>Single-Dose Packaging Blog</h1>
          <p>Buying guides and development checklists for cosmetic packaging, formulation and beauty sampling.</p>
        </header>
        <div className="blog-grid">
          {blogArticles.map((article) => (
            <article className="blog-card" key={article.slug}>
              <a href={articlePath(article)}>
                <div className="blog-card-image">
                  <img {...article.image} loading="lazy" decoding="async" />
                </div>
                <p className="blog-meta">{article.category} <span aria-hidden="true">·</span> <time dateTime={article.publishedAt}>{articleDate(article.publishedAt)}</time></p>
                <h2>{article.title} <ArrowUpRight size="1.25rem" aria-hidden="true" /></h2>
                <p>{article.description}</p>
              </a>
            </article>
          ))}
        </div>
        <aside className="blog-cta">
          <div><h2>Planning a single-dose project?</h2><p>Share your formula, target market and expected quantity with our team.</p></div>
          <a className="pill dark-pill" href="/#contact">Get a Quote <ArrowUpRight size="1.0625rem" /></a>
        </aside>
      </div>
    </main>
    <Footer />
  </>;
}
