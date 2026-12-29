import type { Metadata } from "next";
import { articlePath, blogPath, type BlogArticle } from "../data/blog";
import { localizedPath, type Locale, type TranslatedLocale } from "./i18n";
import { pageMetadata, siteUrl } from "./seo";
import fr from "../../locales/blog/fr.json";
import es from "../../locales/blog/es.json";
import ja from "../../locales/blog/ja.json";
import de from "../../locales/blog/de.json";
import ru from "../../locales/blog/ru.json";
import ar from "../../locales/blog/ar.json";
import ms from "../../locales/blog/ms.json";
import zh from "../../locales/blog/zh.json";
import zhDecember from "../../locales/blog/zh-2026-12-25.json";
import traditionalChinese from "../../locales/blog/zh-hant.json";
import zhBobiiDevelopment from "../../locales/blog/zh-2026-12-26.json";
import traditionalBobiiDevelopment from "../../locales/blog/zh-hant-2026-12-26.json";
import zhLaunchAndDesign from "../../locales/blog/zh-2026-12-29.json";
import traditionalLaunchAndDesign from "../../locales/blog/zh-hant-2026-12-29.json";
import ko from "../../locales/blog/ko.json";
import inquiryCopy from "../../locales/blog/inquiry-cta.json";

export const blogInquiryCopy: Record<Locale, {
  Samples: { note: string; label: string };
  "Custom development"?: { note: string; label: string };
}> = inquiryCopy;

const englishBlog = {
  title: "Single-Dose Cosmetic Packaging Blog",
  heading: "Single-Dose Packaging Blog",
  description: "Buying guides and development checklists for cosmetic packaging, formulation and beauty sampling.",
  indexCta: "Planning a single-dose project?",
  indexNote: "Share your formula, target market and expected quantity with our team.",
  articleCta: "Discuss your next project",
  references: "References",
  related: "Related articles",
  back: "Blog",
};

type ArticleCopy = Pick<BlogArticle, "title" | "description" | "category" | "sections" | "imageCaption"> & {
  alt: string;
  action: string;
  bodyInquiryCopy?: { note: string; label: string };
};
const localizedBlog: Record<TranslatedLocale, typeof englishBlog & { articles: Record<string, ArticleCopy> }> = {
  fr, es, ja, de, ru, ar, ms,
  zh: { ...zh, articles: { ...zh.articles, ...zhDecember, ...zhBobiiDevelopment, ...zhLaunchAndDesign } },
  "zh-hant": { ...traditionalChinese, articles: { ...traditionalChinese.articles, ...traditionalBobiiDevelopment, ...traditionalLaunchAndDesign } },
  ko,
};

export function blogCopy(locale: Locale) {
  return locale === "en" ? englishBlog : localizedBlog[locale];
}

export function localizeBlogArticle(article: BlogArticle, locale: Locale): BlogArticle {
  if (locale === "en") return article;
  const { alt, action, bodyInquiryCopy, ...copy } = localizedBlog[locale].articles[article.slug];
  const localized = { ...article, ...copy, image: { ...article.image, alt }, next: { ...article.next, label: action } };
  if (article.bodyInquiry && bodyInquiryCopy) {
    localized.bodyInquiry = { ...article.bodyInquiry, copy: bodyInquiryCopy };
  }
  return localized;
}

export function blogMetadata(locale: Locale, original?: BlogArticle): Metadata {
  if (!original) {
    const copy = blogCopy(locale);
    const description = locale === "en"
      ? "Buying guides and development checklists for single-dose cosmetic packaging, serum capsules, beauty sampling and formula compatibility."
      : copy.description;
    return pageMetadata({ title: `${copy.title} | L COSMETIX`, description }, blogPath, locale);
  }
  const article = localizeBlogArticle(original, locale);
  const title = `${article.title} | L COSMETIX`;
  const path = articlePath(article);
  const { src, ...image } = article.image;
  return {
    ...pageMetadata({ title, description: article.description }, path, locale),
    openGraph: {
      type: "article",
      title,
      description: article.description,
      url: siteUrl + localizedPath(locale, path),
      images: [{ ...image, url: siteUrl + src }],
      publishedTime: article.publishedAt,
    },
  };
}
