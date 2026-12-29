import { siteText, siteMessages } from "../lib/site-details";
import { dictionaries } from "../lib/locale-pages";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { getPublishedProducts, productHref, type Product } from "../data/products";
import { singleDoseMenu } from "../lib/navigation";
import ColorCollection from "./ColorCollection";
import ProjectForm from "./ProjectForm";
import BobiiPatents from "./BobiiPatents";
import ProductBenefits from "./ProductBenefits";
import { localizedPath, type Locale } from "../lib/i18n";
import "../app/product-benefits.css";

export default function ProductContent({ product, locale = "en" }: { product: Product; locale?: Locale }) {
  const t = siteText(locale);
  const related = getPublishedProducts().filter((item) => item.id !== product.id);
  const dictionary = locale === "en" ? undefined : dictionaries[locale];
  const copy = dictionary?.pages.product;
  return <main id={locale === "en" ? "top" : "content"} className="inner-page product-detail">
      <section className="inner-container inner-intro" id="product-content">
        <nav className="breadcrumbs" aria-label={t("Breadcrumb")}><a href={localizedPath(locale, "/")}>{dictionary?.navigation.home ?? "Home"}</a><span>/</span><span>{dictionary?.navigation.product ?? product.category}</span></nav>
        <p className="eyebrow">{t(product.category)}</p>
        <h1>{product.brand}.<br /><span>{copy?.heading ?? (product.id === "bobii-ball" ? "Single-dose cosmetic containers." : product.name)}</span></h1>
        <p className="product-summary">{copy?.introduction ?? product.summary}</p>
        <div className="product-actions"><a className="pill dark-pill" href="#inquiry">{dictionary?.quote ?? "Get a Quote"} <ArrowUpRight size="1.1875rem" /></a><a className="text-link" href={localizedPath(locale, "/single-dose-technology#product-concepts")} id="product-concepts">{t("Explore formulation concepts")} <ArrowUpRight size="1.125rem" /></a></div>
        <ColorCollection messages={siteMessages(locale, "ColorCollection")} product={product} headingLevel={2} locale={locale} />
      </section>
      <ProductBenefits locale={locale} features={product.features} sections={copy?.sections} freshnessLayers={product.id === "bobii-ball" ? product.layers : undefined} />
      {product.id === "bobii-ball" && <section className="inner-container product-technology-reference" id="single-dose-technology" aria-labelledby="product-technology-reference-heading">
        <div className="inner-split"><div><p className="eyebrow">{t("MATERIALS & FORMULA TECHNOLOGY")}</p><h2 id="product-technology-reference-heading">{t("Single-Dose Technology.")}</h2></div><div><p>{t("Explore the material structure, formula evaluation and patent documentation behind the single-dose format.")}</p><nav aria-label={t("Explore Single-Dose Technology")}>{singleDoseMenu.links.map((topic) => {
          const anchor = topic.href.split("#")[1];
          const onThisPage = anchor === "five-layer-structure" || anchor === "patents";
          return <a className="text-link" key={topic.href} id={onThisPage ? undefined : anchor} href={onThisPage ? `#${anchor}` : localizedPath(locale, topic.href)}>{t(topic.label)} <ArrowUpRight size="1.0625rem" /></a>;
        })}<a className="text-link" href={localizedPath(locale, "/blog/single-dose-cosmetic-packaging-guide")}>{t("Read the single-dose packaging buyer’s guide")} <ArrowUpRight size="1.0625rem" /></a></nav></div></div>
      </section>}
      {product.id === "bobii-ball" && <BobiiPatents locale={locale} heading={copy?.sections[5].heading} introduction={copy?.sections[5].body} />}
      {related.length> 0 && <section className="inner-container"><h2>{t("Related products")}</h2><div className="application-grid">{related.map((item) => <a className="text-link" key={item.id} href={localizedPath(locale, productHref(item))}>{item.name}<ArrowUpRight size="1.125rem" /></a>)}</div></section>}
      <section id="inquiry" className="contact-section inner-container"><ProjectForm messages={siteMessages(locale, "ProjectForm")} productId={product.id} copy={dictionary?.inquiry} /></section>
    </main>;
}
