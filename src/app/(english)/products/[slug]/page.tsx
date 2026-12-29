import ProductContent from "../../../../components/ProductContent";
import Navigation from "../../../../components/Navigation";
import LanguageSwitcher from "../../../../components/LanguageSwitcher";
import Footer from "../../../../components/Footer";
import { english } from "../../../../lib/locale-pages";
import { pageMetadata } from "../../../../lib/seo";
import { notFound } from "next/navigation";
import { getPublishedProducts, getProductBySlug, productHref } from "../../../../data/products";

export const dynamicParams = false;
export function generateStaticParams() { return getPublishedProducts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  return pageMetadata(product.seo, productHref(product));
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  return <>
    <Navigation languageSwitcher={<LanguageSwitcher locale="en" path={productHref(product)} label={english.language} />} />
    <a href="#product-content" className="skip-link">Skip to content</a>
    <ProductContent product={product} />
    <Footer />
  </>;
}
