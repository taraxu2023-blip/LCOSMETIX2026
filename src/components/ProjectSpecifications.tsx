import { siteText } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import type { Product } from "../data/products";

export default function ProjectSpecifications({ product, locale = "en" }: { product: Pick<Product, "specifications">; locale?: Locale }) {
  const t = siteText(locale);
  const specifications = product.specifications;
  const rows = [
    [t("Capacity"), specifications.capacityMl === null ? t("Confirm for your project") : `${specifications.capacityMl} ml`],
    [t("Target price"), t("Confirm for your project")],
    [t("Minimum order"), specifications.moq === null ? t("Request a quotation") : `${specifications.moq}`],
    [t("Lead time"), specifications.leadTimeDays === null ? t("Confirm with our team") : t("{count} days", {count: specifications.leadTimeDays})],
  ];
  return <section className="inner-container product-specifications" id="project-specifications" aria-labelledby="project-specifications-heading">
    <p className="eyebrow">{t("PROJECT SPECIFICATIONS")}</p>
    <div className="inner-split">
      <h2 id="project-specifications-heading">{t("Defined together.")}<br /><span>{t("Made for your formula.")}</span></h2>
      <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </section>;
}
