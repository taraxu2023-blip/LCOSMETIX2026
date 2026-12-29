import { siteText, siteMessages } from "../lib/site-details";
import { dictionaries } from "../lib/locale-pages";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ProjectForm from "./ProjectForm";
import ProjectSpecifications from "./ProjectSpecifications";
import OemCapabilities from "./OemCapabilities";
import { oemOdmServices, projectApproach } from "../data/company-profile";
import { getProductById } from "../data/products";
import { getPublishedConceptCollections } from "../data/concepts";
import { productConceptsHref } from "../lib/navigation";
import { localizedPath, languages, type Locale } from "../lib/i18n";
import "../app/(english)/oem-odm/oem-odm.css";

export default function OemContent({ locale = "en" }: { locale?: Locale }) {
  const t = siteText(locale);
  const product = getProductById("bobii-ball");
  const collections = product ? getPublishedConceptCollections(product.id) : [];
  const conceptCount = collections.reduce((total, collection) => total + collection.productNames.length, 0);
  const dictionary = locale === "en" ? undefined : dictionaries[locale];
  const copy = dictionary?.pages.oem;
  return <main id={locale === "en" ? "top" : "content"} className="inner-page oem-page">
      <section className="inner-container inner-intro" id="oem-content">
        <nav className="breadcrumbs" aria-label={t("Breadcrumb")}><a href={localizedPath(locale, "/")}>{dictionary?.navigation.home ?? "Home"}</a><span>/</span><span>OEM / ODM</span></nav>
        <p className="eyebrow">{t("OEM / ODM SOLUTIONS")}</p>
        <h1>{copy ? copy.heading : <>{t("Cosmetic OEM / ODM.")}<br /><span>{t("From idea to product.")}</span></>}</h1>
        <div className="inner-split oem-intro-copy">
          <p className="large-copy">{copy ? copy.introduction : <>{t("Your formula.")}<br />{t("A development route of its own.")}</>}</p>
          <div>
            <p>{t("From concept to commercialization, we bring together product strategy, formulation development, BOBII BALL integration, packaging design, prototyping, manufacturing and quality coordination.")}</p>
            <p>{t("Bring your formula or develop a new concept with us. Our technical team and manufacturing network help define a practical route for your brand and target market.")}</p>
            <div className="oem-hero-actions" lang={languages[locale].tag}><a className="pill dark-pill" href="#inquiry">{dictionary?.quote ?? "Start your project"} <ArrowUpRight size="1.1875rem" /></a></div>
          </div>
        </div>
        <nav className="oem-section-nav" aria-label={t("OEM / ODM topics and formulation concepts")}>
          <a href="#collaboration">{t("OEM & ODM")}</a><a href="#manufacturing">{t("Manufacturing")}</a><a href="#quality">{t("Quality coordination")}</a><a href="#services">{t("Services")}</a><a href="#approach">{t("Project steps")}</a>{product && <a href="#project-specifications">{t("Project specifications")}</a>}<a href="#inquiry">{dictionary?.quote ?? "Start your project"}</a>
        </nav>
      </section>

      <OemCapabilities locale={locale} collaboration={copy?.sections[0]} manufacturing={copy?.sections[2]} />

      {product &&
        <section className="inner-container oem-section" id="product-concepts" aria-labelledby="oem-concepts-heading">
          <p className="eyebrow" id="applications">{t("FORMULATION DEVELOPMENT")}</p>
          <div className="inner-split">
            <h2 id="oem-concepts-heading">{t("Formulation concepts.")}<br /><span>{t("Explore product innovations.")}</span></h2>
            <div>
              <p>{t("Explore {collections} formulation collections and {concepts} development concepts on the Product Innovations page. Each concept is a starting point for project-specific formulation and packaging development.", {collections: collections.length, concepts: conceptCount})}</p>
              <p>{t("Developing a private-label single-dose serum? Share your target dose, texture, launch market and estimated order volume so we can evaluate the formula and packaging together.")}</p>
              <a className="text-link" href={localizedPath(locale, productConceptsHref)}>{t("Explore {count} formulation collections", {count: collections.length})} <ArrowUpRight size="1.1875rem" /></a>
              <a className="text-link" href={localizedPath(locale, "/blog/single-dose-serum-packaging")}>{t("Read the single-dose serum packaging checklist")} <ArrowUpRight size="1.1875rem" /></a>
            </div>
          </div>
        </section>
      }

      <section className="inner-container oem-section" id="services" aria-labelledby="oem-services-heading">
        <p className="eyebrow">{t("OUR DEVELOPMENT SCOPE")}</p>
        <div className="inner-split oem-section-lead"><h2 id="oem-services-heading">{t("Built around")}<br /><span>{t("your project.")}</span></h2><div><p>{t("Our Guangzhou development and production capabilities work with an independent manufacturing partner network. The participating team, facility and responsibilities are defined for your project.")}</p><p>{t("Select the support your brief needs, from an initial formulation direction to sampling, packaging and manufacturing coordination.")}</p></div></div>
        <div className="oem-services-grid">{oemOdmServices.map((service, index) => <article key={service.title}><span className="eyebrow">0{index + 1}</span><h3>{t(service.title)}</h3><p>{t(service.description)}</p></article>)}</div>
      </section>

      <section className="inner-container oem-section" id="approach" aria-labelledby="oem-approach-heading">
        <p className="eyebrow">{t("WORKING TOGETHER")}</p>
        <div className="inner-split" id="development-process">
          <div><h2 id="oem-approach-heading">{copy ? copy.sections[1].heading : <>{t("A clear brief.")}<br /><span>{t("A considered process.")}</span></>}</h2><p className="oem-approach-intro">{copy?.sections[1].body ?? "Start with samples, customization or brand-specific development. Timing, order quantities and testing requirements are confirmed for the selected product and project scope."}</p><a className="text-link" href="#inquiry">{t("Tell us about your idea")} <ArrowUpRight size="1.1875rem" /></a></div>
          <ol className="oem-process-list">{projectApproach.map((step, index) => <li key={step.title}><span>0{index + 1}</span><div><h3>{t(step.title)}</h3><p>{t(step.description)}</p></div></li>)}</ol>
        </div>
      </section>

      {product && <ProjectSpecifications locale={locale} product={product} />}
      <section id="inquiry" className="contact-section inner-container"><ProjectForm messages={siteMessages(locale, "ProjectForm")} productId={product?.id} copy={dictionary?.inquiry} /></section>
    </main>;
}
