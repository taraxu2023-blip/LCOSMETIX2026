import { siteText } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import { ArrowUpRight, Plus } from "@phosphor-icons/react/dist/ssr";
import { getPublishedConceptCollections } from "../data/concepts";

const developmentLabels = {
  concept: "Development concept",
  sampling: "Sampling available",
  validated: "Development validated",
} as const;

export default function ConceptLibrary({ productId, section, locale = "en" }: { productId: string; section?: { heading: string; body: string }; locale?: Locale }) {
  const t = siteText(locale);
  const collections = getPublishedConceptCollections(productId);
  if (collections.length === 0) return null;
  const productCount = collections.reduce((count, collection) => count + collection.productNames.length, 0);

  return <section id="product-concepts" className="inner-container concept-library" aria-labelledby="concept-library-heading">
    <div className="inner-split concept-library-intro">
      <div>
        <p className="eyebrow">{t("PRODUCT INNOVATIONS")}</p>
        <h2 id="concept-library-heading">{section?.heading ?? <>{t("A starting point.")}<br /><span>{t("Made to develop.")}</span></>}</h2>
      </div>
      <div>
        {section && <p>{section.body}</p>}
        <p>{t("{collections} collections. {concepts} product concepts. Explore formulation directions across skincare, facial oils, cleansing, hybrid makeup and sun care.", {collections: collections.length, concepts: productCount})}</p>
        <p>{t("Each concept is a starting point for brand-specific development. Formula compatibility, ingredients, claims, samples and manufacturing readiness are confirmed for your project.")}</p>
      </div>
    </div>
    <p className="concept-illustration-note">{t("Illustrative container colors. Final formulation and packaging specifications are agreed per project.")}</p>
    <div className="concept-collection-grid">
      {collections.map((collection, index) => <article className="concept-collection-card" id={`concept-${collection.id}`} key={collection.id}>
        <div className="concept-card-top">
          <span className="concept-card-index">{String(index + 1).padStart(2, "0")}</span>
          <img src={collection.illustration.src} alt={t(collection.illustration.alt)} width={collection.illustration.width} height={collection.illustration.height} loading="lazy" />
        </div>
        <p className="concept-card-category">{t(collection.category)}</p>
        <h3>{t(collection.name)}</h3>
        <span className="concept-development-stage">{t(developmentLabels[collection.developmentStage])}</span>
        <p className="concept-card-summary">{t(collection.summary)}</p>
        <details className="concept-card-details">
          <summary>{collection.productNames.length === 1 ? t("Explore one product concept") : t("Explore {count} product concepts", {count: collection.productNames.length})}<Plus size="1rem" aria-hidden="true" /></summary>
          <div>
            <h4>{t("Concept lineup")}</h4>
            <ul>{collection.productNames.map((name) => <li key={name}>{t(name)}</li>)}</ul>
            <h4>{t("Formulation directions")}</h4>
            <p>{collection.formulationThemes.map(theme => t(theme)).join(" · ")}</p>
          </div>
        </details>
      </article>)}
    </div>
    <div className="concept-library-footer">
      <p>{t("Choose a collection in the inquiry form and tell us your target market, preferred format and estimated volume.")}</p>
      <a className="text-link" href="#inquiry">{t("Discuss a product concept")} <ArrowUpRight size="1.1875rem" /></a>
    </div>
  </section>;
}
