import { company } from "../data/company";
import { getProductById } from "../data/products";
import { bobiiPatents } from "../data/patents";
import { dictionaries, type PageId } from "../lib/locale-pages";
import type { TranslatedSiteLocale } from "../lib/i18n";
import HomeHero from "./HomeHero";
import LocalizedSite from "./LocalizedSite";
import ProjectForm from "./ProjectForm";
import { PackagingGrid } from "./SecondaryPackaging";

const sectionsByPage: Record<PageId, readonly string[]> = {
  home: ["capsules", "technology", "applications"],
  product: ["formula-compatibility", "five-layer-structure", "customizable-design", "portable-format", "material-options", "patents"],
  innovations: ["formula-compatibility", "product-concepts", "secondary-packaging"],
  oem: ["applications", "development-process", "manufacturing"],
  about: ["company", "global-presence", "contact-information"],
};
const product = getProductById("bobii-ball");

export default function LocalizedPage({ locale, id, path }: { locale: TranslatedSiteLocale; id: PageId; path: string }) {
  const dictionary = dictionaries[locale];
  const page = dictionary.pages[id];
  const featureImages = product?.features.map(({ media }) => media.images[0]) ?? [];
  const images = id === "product" ? featureImages
    : id === "home" || id === "innovations" ? [featureImages[0], featureImages[1]]
    : id === "oem" ? [featureImages[0], undefined, company.images.factory]
    : [];
  return <LocalizedSite locale={locale} id={id} path={path}>
    <main id="content">
      {id === "home" && <HomeHero copy={dictionary.hero} introduction={page.introduction} localized />}
      <div className="inner-container localized-main">
        {id !== "home" && <section className="localized-intro">
          <h1>{page.heading}</h1>
          <p>{page.introduction}</p>
          <a href="#inquiry" className="pill dark-pill">{dictionary.quote}</a>
        </section>}
        {page.sections.map((section, index) => {
          const image = images[index];
          return <section className="localized-section" key={section.heading} id={sectionsByPage[id][index]}>
            <div><h2>{section.heading}</h2><p>{section.body}</p></div>
            {image && section.alt && <img src={image.src} width={image.width} height={image.height} alt={section.alt} loading="lazy" decoding="async" />}
            {id === "product" && index === 5 && <ul className="localized-patents" aria-label={section.heading}>
              {bobiiPatents.map((patent) => <li key={patent.number}>
                <a href={`/assets/patents/${patent.asset}.webp`}><bdi>{patent.number}</bdi></a>
              </li>)}
            </ul>}
            {id === "innovations" && index === 2 && <PackagingGrid labels={dictionary.packaging} />}
          </section>;
        })}
        <section id="inquiry" className="contact-section localized-inquiry">
          <div id="contact"><ProjectForm productId={product?.id} copy={dictionary.inquiry} /></div>
        </section>
      </div>
    </main>
  </LocalizedSite>;
}
