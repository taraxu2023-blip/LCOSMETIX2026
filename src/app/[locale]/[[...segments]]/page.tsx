import { notFound } from "next/navigation";
import AboutContent from "../../../components/AboutContent";
import LocalizedSite from "../../../components/LocalizedSite";
import BlogView from "../../../components/BlogView";
import HomeContent from "../../../components/HomeContent";
import OemContent from "../../../components/OemContent";
import ProductContent from "../../../components/ProductContent";
import TechnologyContent from "../../../components/TechnologyContent";
import { getProductById } from "../../../data/products";
import { articlePath, blogArticles, blogPath, getBlogArticle, isBlogArticleAvailable } from "../../../data/blog";
import { blogMetadata } from "../../../lib/blog-content";
import { isLocale, locales } from "../../../lib/i18n";
import { dictionaries, translatedPages } from "../../../lib/locale-pages";
import { pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string; segments?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").flatMap((locale) =>
    [...translatedPages.map(({ path }) => path), blogPath, ...blogArticles.filter((article) => isBlogArticleAvailable(article, locale)).map(articlePath)]
      .map((path) => ({ locale, segments: path.split("/").filter(Boolean) })),
  );
}
async function resolvePage(params: Props["params"]) {
  const { locale, segments = [] } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  const path = "/" + segments.join("/");
  if (path === blogPath) return { kind: "blog", locale } as const;
  if (segments[0] === "blog" && segments.length === 2) {
    const article = getBlogArticle(segments[1]);
    if (!article || !isBlogArticleAvailable(article, locale)) notFound();
    return { kind: "blog", locale, article } as const;
  }
  const page = translatedPages.find((candidate) => candidate.path === path);
  if (!page) notFound();
  return { kind: "site", locale, page } as const;
}
export async function generateMetadata({ params }: Props) {
  const route = await resolvePage(params);
  if (route.kind === "blog") return blogMetadata(route.locale, route.article);
  return pageMetadata(dictionaries[route.locale].pages[route.page.id], route.page.path, route.locale);
}
export default async function Page({ params }: Props) {
  const route = await resolvePage(params);
  if (route.kind === "blog") return <BlogView locale={route.locale} original={route.article} />;
  const { locale, page } = route;
  let content;
  switch (page.id) {
    case "about":
      content = <AboutContent locale={locale} oemLabel={dictionaries[locale].navigation.oem} />;
      break;
    case "home":
      content = <HomeContent locale={locale} />;
      break;
    case "innovations":
      content = <TechnologyContent locale={locale} />;
      break;
    case "oem":
      content = <OemContent locale={locale} />;
      break;
    case "product": {
      const product = getProductById("bobii-ball");
      if (!product) notFound();
      content = <ProductContent product={product} locale={locale} />;
      break;
    }
  }
  return <LocalizedSite locale={locale} id={page.id} path={page.path}>{content}</LocalizedSite>;
}
