import type { MetadataRoute } from "next";
import { getPublishedProducts, productHref } from "../data/products";
import { blogPaths } from "../data/blog";
import { alternateLanguages, indexingEnabled, siteUrl } from "../lib/seo";
import { pageLinks } from "../lib/locale-pages";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  return ["/", "/about", "/oem-odm", "/single-dose-technology", ...getPublishedProducts().map(productHref), ...blogPaths]
    .flatMap((path) => pageLinks(path).map(({ href }) => ({
      url: siteUrl + href,
      alternates: { languages: alternateLanguages(path) },
    })));
}
