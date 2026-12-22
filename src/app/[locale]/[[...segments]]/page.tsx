import { notFound } from "next/navigation";
import LocalizedPage from "../../../components/LocalizedPage";
import { isLocale, locales } from "../../../lib/i18n";
import { dictionaries, translatedPages } from "../../../lib/locale-pages";
import { pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string; segments?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").flatMap((locale) =>
    translatedPages.map(({ path }) => ({ locale, segments: path.split("/").filter(Boolean) })),
  );
}
async function resolvePage(params: Props["params"]) {
  const { locale, segments = [] } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  const page = translatedPages.find(({ path }) => path === "/" + segments.join("/"));
  if (!page) notFound();
  return { locale, page };
}
export async function generateMetadata({ params }: Props) {
  const { locale, page } = await resolvePage(params);
  return pageMetadata(dictionaries[locale].pages[page.id], page.path, locale);
}
export default async function Page({ params }: Props) {
  const { locale, page } = await resolvePage(params);
  return <LocalizedPage locale={locale} id={page.id} path={page.path} />;
}
