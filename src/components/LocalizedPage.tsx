import { ArrowUpRight, List } from "@phosphor-icons/react/dist/ssr";
import { company } from "../data/company";
import { getProductById } from "../data/products";
import { bobiiPatents } from "../data/patents";
import { blogPath } from "../data/blog";
import { dictionaries, translatedPages, type PageId } from "../lib/locale-pages";
import { localizedPath, type TranslatedLocale } from "../lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import HomeHero from "./HomeHero";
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
const logo = "/assets/lcosmetix-logo.webp";

export default function LocalizedPage({ locale, id, path }: { locale: TranslatedLocale; id: PageId; path: string }) {
  const dictionary = dictionaries[locale];
  const page = dictionary.pages[id];
  const home = localizedPath(locale, "/");
  const navigation = translatedPages.filter(({ id }) => id !== "home");
  const navigationLinks = navigation.map((item) => <a key={item.path} href={localizedPath(locale, item.path)}
    aria-current={item.id === id ? "page" : undefined}>{dictionary.navigation[item.id]}</a>);
  const blogLink = <a href={blogPath} hrefLang="en">{dictionary.blog} <span lang="en">(EN)</span></a>;
  const featureImages = product?.features.map(({ media }) => media.images[0]) ?? [];
  const images = id === "product" ? featureImages
    : id === "home" || id === "innovations" ? [featureImages[0], featureImages[1]]
    : id === "oem" ? [featureImages[0], undefined, company.images.factory]
    : [];
  return <div className={id === "home" ? "localized-site localized-home" : "localized-site"} id="top">
    <a href="#content" className="skip-link">{dictionary.skip}</a>
    <header className="localized-header">
      <a href={home}><img src={logo} width="256" height="34" alt={company.displayName} /></a>
      <nav aria-label={dictionary.menu} className="localized-nav">{navigationLinks}{blogLink}</nav>
      <div className="localized-header-actions">
        <LanguageSwitcher locale={locale} path={path} label={dictionary.language} />
        <a href="#inquiry" className="pill localized-header-quote">{dictionary.quote}<ArrowUpRight size="1rem" /></a>
        <details className="localized-menu">
          <summary className="pill">{dictionary.menu}<List size="1.125rem" /></summary>
          <nav aria-label={dictionary.menu} className="localized-menu-links">{navigationLinks}{blogLink}</nav>
        </details>
      </div>
    </header>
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
    <footer className="inner-container localized-footer">
      <nav aria-label={dictionary.menu}>{translatedPages.map((item) =>
        <a key={item.path} href={localizedPath(locale, item.path)}>{dictionary.navigation[item.id]}</a>)}{blogLink}</nav>
      <address><a href={`mailto:${company.email}`}>{company.email}</a><span>{company.address}</span></address>
    </footer>
  </div>;
}
