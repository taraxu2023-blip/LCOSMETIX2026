import { siteText } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import type { Product, ProductFeature } from "../data/products";

export default function ProductBenefits({ features, freshnessLayers, sections, locale = "en" }: { features: ProductFeature[]; freshnessLayers?: Product["layers"]; sections?: { heading: string; body: string }[]; locale?: Locale }) {
  const t = siteText(locale);
  return <section className="inner-container product-benefits-story" id="advantages" aria-labelledby="product-benefits-heading">
    <header className="product-benefits-heading">
      <p className="eyebrow">{t("THE BOBII BALL ADVANTAGE")}</p>
      <h2 id="product-benefits-heading">{t("Five advantages.")}<br /><span>{t("One BOBII BALL.")}</span></h2>
    </header>
    <div className="product-benefits-list">{features.map((feature, index) => <article className={`benefit-story${index % 2 === 1 ? " benefit-story--reversed" : ""}${feature.id === "freshness-protection" ? " benefit-story--freshness" : ""}`} id={`advantage-${feature.id}`} key={feature.id}>
      {feature.id === "freshness-protection" && freshnessLayers && <span className="benefit-structure-anchor" id="five-layer-structure" aria-hidden="true" />}
      <figure className={`benefit-media benefit-media--${feature.media.layout}`}>
        {feature.media.images.map((image) => <img key={image.src} src={image.src} alt={t(image.alt)} width={image.width} height={image.height} loading="lazy" decoding="async" />)}
      </figure>
      <div className="benefit-story-copy">
        <span className="benefit-story-index">{String(index + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}</span>
        <h3>{sections?.[index]?.heading ?? t(feature.title)}</h3>
        <p>{sections?.[index]?.body ?? t(feature.description)}</p>
        <ul>{feature.details.map((detail) => <li key={detail}>{t(detail)}</li>)}</ul>
      </div>
      {feature.id === "freshness-protection" && freshnessLayers && <div className="benefit-layer-details">
        <ol className="layer-list" aria-label={t("Five-layer material structure")}>{freshnessLayers.map((layer, layerIndex) => <li key={`${layer.material}-${layerIndex}`}><span>0{layerIndex + 1}</span><div><h4 translate={layer.material === "PE" || layer.material === "EVOH" ? "no" : undefined}>{layer.material === "PE" || layer.material === "EVOH" ? layer.material : t(layer.material)}</h4><p>{t(layer.description)}</p></div></li>)}</ol>
      </div>}
    </article>)}</div>
  </section>;
}
