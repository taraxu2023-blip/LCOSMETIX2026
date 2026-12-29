import { siteText, siteMessages } from "../lib/site-details";
import { dictionaries, english } from "../lib/locale-pages";
import {
  ArrowUpRight,
  Plus,
} from "@phosphor-icons/react/dist/ssr";
import HomeHero from "./HomeHero";
import ColorCollection from "./ColorCollection";
import ProjectForm from "./ProjectForm";
import ScrollVideo from "./ScrollVideo";
import { getPublishedProducts } from "../data/products";
import { homepageMedia } from "../data/media";
import { technologyCompatibilityMedia } from "../data/technology";
import LatestNews from "./LatestNews";
import { localizedPath, type Locale } from "../lib/i18n";
import "../app/latest-news.css";

export default function HomeContent({ locale = "en" }: { locale?: Locale }) {
  const t = siteText(locale);
  const product = getPublishedProducts()[0];
  const dictionary = locale === "en" ? undefined : dictionaries[locale];
  const hero = dictionary?.hero ?? english.hero;
  const copy = dictionary?.pages.home;
  return <main id={locale === "en" ? "top" : "content"}>
        <HomeHero copy={hero} introduction={copy?.introduction ?? english.hero.introduction} localized={locale !== "en"} />

        <section
          className="intro-section content-width"
          id="capsules"
          aria-labelledby="capsule-heading"
       >
          <div className="section-heading">
            <p className="eyebrow">BOBII BALL</p>
            <h2 id="capsule-heading">{copy ? copy.sections[0].heading : <>{t("A little capsule.")}<br /><span>{t("A whole new perspective.")}</span></>}</h2>
          </div>
          {product && <ColorCollection messages={siteMessages(locale, "ColorCollection")} product={product} locale={locale} description={copy?.sections[0].body} />}
        </section>

        <section
          className="technology-section content-width"
          id="technology"
          aria-labelledby="technology-heading"
       >
          <div className="technology-copy">
            <p className="eyebrow">{t("THINKING INSIDE THE CAPSULE")}</p>
            <h2 id="technology-heading">{copy ? copy.sections[1].heading : <>{t("More than")}<br />{t("meets the eye.")}</>}</h2>
            <p>{copy?.sections[1].body ?? "A five-layer shell, built around your formula. BOBII BALL brings materials, design and single-dose filling into one development project."}</p>
            <div className="tech-detail">
              <Plus size="1.0625rem" />
              <span>{t("Five-layer shell")}</span>
              <span>{t("PE / EVOH / PE + bonding layers")}</span>
            </div>
            <div className="tech-detail">
              <Plus size="1.0625rem" />
              <span>{t("Formula compatibility")}</span>
              <span>{t("Evaluated for your project")}</span>
            </div>
            <a href={localizedPath(locale, "/single-dose-technology#formula-compatibility")} className="text-link">
              {t("Explore Single-Dose Technology")} <ArrowUpRight size="1.375rem" />
            </a>
          </div>
          <div className="technical-image technical-video">
            <ScrollVideo messages={siteMessages(locale, "ScrollVideo")}
              src={homepageMedia.capsuleStructure.src}
              poster={homepageMedia.capsuleStructure.poster}
              width={homepageMedia.capsuleStructure.width}
              height={homepageMedia.capsuleStructure.height}
              label={t(homepageMedia.capsuleStructure.title)}
            />
            <span>{t("BOBII BALL® / CAPSULE STRUCTURE")}</span>
          </div>
        </section>

        {product && <section className="applications-section content-width" id="applications" aria-labelledby="applications-heading">
          <p className="eyebrow">{t("ONE FORMAT. MANY POSSIBILITIES.")}</p>
          <h2 id="applications-heading">{copy ? copy.sections[2].heading : <>{t("Your formula.")}<br />{t("A new way to experience it.")}</>}</h2>{copy && <p>{copy.sections[2].body}</p>}
          <div className="application-grid homepage-formula-grid">{product.applications.map((application) => {
            const media = technologyCompatibilityMedia[application.name as keyof typeof technologyCompatibilityMedia];
            return <article key={application.name}>
              <figure className="formula-application-media">
                <img src={media.src} alt={t(media.alt)} loading="lazy" decoding="async" />
              </figure>
              <div className="formula-application-copy"><h3>{t(application.name)}</h3><p>{t(application.description)}</p></div>
            </article>;
          })}</div>
          <a href={localizedPath(locale, "/oem-odm#applications")} className="text-link">{t("Explore applications")} <ArrowUpRight size="1.1875rem" /></a>
          <p className="fine-print">{t("Formula compatibility and performance are evaluated for each project.")}</p>
        </section>}
        <LatestNews locale={locale} />

        <section
          className="contact-section content-width"
          id="contact"
          aria-label={dictionary?.quote ?? t("Discuss your capsule project")}
       >
          <span id="inquiry" />
          <ProjectForm messages={siteMessages(locale, "ProjectForm")} copy={dictionary?.inquiry} />
        </section>
      </main>;
}
