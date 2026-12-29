import { dictionaries } from "../lib/locale-pages";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ProjectForm from "./ProjectForm";
import ConceptLibrary from "./ConceptLibrary";
import SecondaryPackaging from "./SecondaryPackaging";
import { productInnovationsCopy } from "../data/innovations";
import { getProductById, productHref } from "../data/products";
import { technologyCompatibilityCopy, technologyCompatibilityMedia } from "../data/technology";
import { localizedPath, type Locale } from "../lib/i18n";
import "../app/(english)/single-dose-technology/single-dose-technology.css";
import "../app/concepts.css";
import "../app/secondary-packaging.css";

export default function TechnologyContent({ locale = "en" }: { locale?: Locale }) {
  const product = getProductById("bobii-ball");
  if (!product) notFound();
  const dictionary = locale === "en" ? undefined : dictionaries[locale];
  const copy = dictionary?.pages.innovations;
  return <main id={locale === "en" ? "top" : "content"} className="inner-page single-dose-page">
      <section className="inner-container inner-intro" id="technology-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href={localizedPath(locale, "/")}>{dictionary?.navigation.home ?? "Home"}</a><span>/</span><span>{dictionary?.navigation.innovations ?? productInnovationsCopy.title}</span></nav>
        <p className="eyebrow" id="single-dose-technology">{productInnovationsCopy.eyebrow}</p>
        <h1>{copy ? copy.heading : <>{productInnovationsCopy.headline.line1}<br /><span>{productInnovationsCopy.headline.line2}</span></>}</h1>
        <p className="product-summary">{copy?.introduction ?? productInnovationsCopy.introduction}</p>
        <div className="single-dose-actions"><a className="pill dark-pill" href="#inquiry">{dictionary?.inquiry.intents[0] ?? "Request Samples"} <ArrowUpRight size="1.1875rem" /></a><a className="text-link" href={localizedPath(locale, productHref(product))}>Explore BOBII BALL <ArrowUpRight size="1.125rem" /></a></div>
        <nav className="single-dose-section-nav" aria-label="Single-dose technology topics">
          <a href="#product-concepts">Product concepts</a><a href={localizedPath(locale, "/oem-odm#services")}>Development support</a><a href={localizedPath(locale, "/oem-odm#approach")}>Project steps</a>
          <a href={localizedPath(locale, productHref(product) + "#five-layer-structure")}>Five-Layer Structure</a><a href="#formula-compatibility">Formula Compatibility</a><a href="#secondary-packaging">Secondary Packaging</a><a href={localizedPath(locale, productHref(product) + "#patents")}>Patents</a><a href="#inquiry">{dictionary?.inquiry.intents[0] ?? "Request Samples"}</a>
        </nav>
      </section>

      <ConceptLibrary productId={product.id} section={copy?.sections[1]} />

      <section className="inner-container technology-section" id="formula-compatibility" aria-labelledby="technology-compatibility-heading">
        <p className="eyebrow">YOUR FORMULA / OUR DEVELOPMENT PROCESS</p>
        <h2 id="technology-compatibility-heading">{copy?.sections[0].heading ?? "Formula compatibility."}</h2>
        <p className="technology-section-intro">{copy?.sections[0].body ?? technologyCompatibilityCopy.introduction}</p>
        <div className="application-grid formula-application-grid">{product.applications.map((application) => {
          const media = technologyCompatibilityMedia[application.name as keyof typeof technologyCompatibilityMedia];
          return <article key={application.name}>
            <figure className="formula-application-media">
              <img src={media.src} alt={media.alt} loading="lazy" decoding="async" />
            </figure>
            <div className="formula-application-copy" lang="en" dir="ltr"><h3>{application.name}</h3><p>{application.description}</p></div>
          </article>;
        })}</div>
        <p className="fine-print">{technologyCompatibilityCopy.note}</p>
        <a className="text-link" href={localizedPath(locale, "/single-dose-technology")}>Product Innovations <ArrowUpRight size="1.125rem" /></a>
      </section>

      <SecondaryPackaging labels={dictionary?.packaging} section={copy?.sections[2]} quote={dictionary?.quote} />

      <section className="inner-container single-dose-project-links" aria-label="Explore products and development services">
        <p>Continue with a product concept or discuss the development support your project needs.</p>
        <div><a className="text-link" href={localizedPath(locale, productHref(product))}>Explore BOBII BALL <ArrowUpRight size="1.125rem" /></a><a className="text-link" href={localizedPath(locale, "/oem-odm")}>OEM / ODM services <ArrowUpRight size="1.125rem" /></a></div>
      </section>

      <section id="inquiry" className="contact-section inner-container" aria-labelledby="technology-samples-heading">
        <div className="single-dose-samples-intro"><p className="eyebrow">START WITH YOUR PROJECT</p><h2 id="technology-samples-heading">{dictionary?.inquiry.intents[0] ?? "Request Samples."}</h2><p>Tell us about your formula, target market and intended format. Sampling availability and the evaluation required are confirmed for your project.</p></div>
        <ProjectForm productId={product.id} copy={dictionary?.inquiry} />
      </section>
    </main>;
}
