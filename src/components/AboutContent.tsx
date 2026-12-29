import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { aboutProfile } from "../data/about-profile";
import { aboutMedia } from "../data/about-media";
import { company } from "../data/company";
import { companyMilestones } from "../data/company-milestones";
import { getPublishedProducts, productHref } from "../data/products";
import { aboutCopy } from "../lib/about-content";
import { languages, localizedPath, type Locale } from "../lib/i18n";
import CompanyMap from "./CompanyMap";
import "../app/(english)/about/about-content.css";
import "../app/(english)/about/about-editorial.css";
import "../app/company-map.css";

export default function AboutContent({ locale, oemLabel }: { locale: Exclude<Locale, "zh-hant">; oemLabel: string }) {
  const copy = aboutCopy(locale);
  const language = languages[locale].tag;
  const product = getPublishedProducts()[0];
  const technologyPath = product && localizedPath(locale, productHref(product));
  const contactPath = localizedPath(locale, "/") + "#contact";
  const oemPath = localizedPath(locale, "/oem-odm");
  const regions = new Intl.ListFormat(language, { style: "long", type: "conjunction" }).format(copy.markets.regions);
  const navigation = [
    { href: "#mission", label: copy.navigation.mission },
    { href: "#milestones", label: copy.navigation.milestones },
    { href: "#story", label: copy.navigation.story },
    { href: "#capabilities", label: copy.navigation.network },
    { href: "#manufacturing", label: copy.navigation.manufacturing },
    { href: oemPath, label: oemLabel },
    { href: "#locations", label: copy.navigation.locations },
  ];
  return <main id={locale === "en" ? "top" : "content"} className="inner-page about-page">
    <section className="inner-container inner-intro" id="about-content">
      <p className="eyebrow">{copy.intro.label}</p>
      <h1>{copy.intro.title[0]}<br /><span>{copy.intro.title[1]}</span></h1>
      <div className="inner-split about-lead">
        <figure className="about-reception">
          <img src={aboutMedia.reception.src} srcSet={aboutMedia.reception.srcSet}
            sizes="(max-width: 760px) calc(100vw - 40px), 46vw" alt={copy.intro.receptionAlt}
            width={aboutMedia.reception.width} height={aboutMedia.reception.height} decoding="async" />
        </figure>
        <div className="about-lead-copy">
          <p>{copy.intro.introduction}</p>
          <p>{copy.intro.positioning}</p>
          <p>{copy.intro.established.replace("{year}", String(company.founded)).replace("{markets}", regions)}</p>
          <ul className="about-focus-areas" aria-label={copy.intro.categories}>
            {copy.intro.focusAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
          <a className="text-link" href={contactPath}>{copy.intro.discuss} <ArrowUpRight size="1.1875rem" /></a>
        </div>
      </div>
      <nav className="about-section-nav" aria-label={copy.navigation.label}>
        {navigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
      </nav>
    </section>

    <section className="inner-container about-mission" id="mission" aria-labelledby="about-mission-heading">
      <div className="about-mission-layout">
        <div className="about-mission-copy">
          <h2 id="about-mission-heading">{copy.mission.title}</h2>
          <div className="about-mission-statements">
            <div className="about-mission-statement"><h3>{copy.mission.missionLabel}</h3><p>{copy.mission.mission}</p></div>
            <div className="about-mission-statement"><h3>{copy.mission.visionLabel}</h3><p>{copy.mission.vision}</p></div>
            <div className="about-mission-statement">
              <h3>{copy.mission.philosophyLabel}</h3>
              <div className="about-philosophy"><p><strong>{copy.mission.statement}</strong></p><p>{copy.mission.philosophy}</p></div>
            </div>
          </div>
        </div>
        <figure className="about-leadership">
          <img
            src={aboutMedia.leadership.src} srcSet={aboutMedia.leadership.srcSet}
            sizes="auto, (max-width: 520px) min(calc(100vw - 40px), 352px), (max-width: 760px) 42vw, (max-width: 1100px) 256px, 384px"
            alt={copy.mission.photoAlt} width={aboutMedia.leadership.width} height={aboutMedia.leadership.height}
            loading="lazy" decoding="async"
          />
          <figcaption lang="en" dir="ltr" translate="no">
            <span className="about-leadership-role">{aboutProfile.leadership.role}</span>
            <span className="about-leadership-name">{aboutProfile.leadership.name}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section className="inner-container about-content-section about-milestones" id="milestones" aria-labelledby="about-milestones-heading">
      <header className="about-milestones-header">
        <h2 id="about-milestones-heading">{copy.timeline.title}</h2>
        <p>{copy.timeline.intro}</p>
      </header>
      <ol className="about-timeline" aria-label={copy.timeline.label}>
        {companyMilestones.map(({ period }, index) => <li key={period}>
          <div className="about-timeline-entry">
            <h3><span className="about-timeline-year">{period}</span>{copy.timeline.entries[index].title}</h3>
            <p>{copy.timeline.entries[index].description}</p>
          </div>
        </li>)}
      </ol>
    </section>

    <section className="inner-container about-content-section" id="story" aria-labelledby="about-story-heading">
      <p className="eyebrow">{copy.story.label}</p>
      <div className="inner-split">
        <h2 id="about-story-heading">{copy.story.title[0]}<br /><span>{copy.story.title[1]}</span></h2>
        <div>{copy.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <div className="about-integrated-grid">{copy.story.capabilities.map(({ title, description }) => <article key={title}>
        <h3>{title}</h3><p>{description}</p>
      </article>)}</div>
    </section>

    <section className="inner-container about-content-section" id="capabilities" aria-labelledby="about-capabilities-heading">
      <p className="eyebrow">{copy.network.label}</p>
      <div className="inner-split about-section-lead">
        <h2 id="about-capabilities-heading">{copy.network.title[0]}<br /><span>{copy.network.title[1]}</span></h2>
        <div>{copy.network.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <div className="about-commercial-hub">
        <div><p className="about-location-tag">{copy.network.hub.location}</p><h3>{copy.network.hub.title}</h3><p>{copy.network.hub.description}</p></div>
        <ul>{copy.network.hub.functions.map((role) => <li key={role}>{role}</li>)}</ul>
      </div>
      <div className="about-network-grid">{copy.network.offices.map(({ location, title, description }) => <article key={location}>
        <p className="about-location-tag">{location}</p><h3>{title}</h3><p>{description}</p>
      </article>)}</div>
    </section>

    <section className="inner-container about-factory" id="manufacturing" aria-labelledby="about-manufacturing-heading">
      <div className="inner-split">
        <div><p className="eyebrow">{copy.manufacturing.label}</p><h2 id="about-manufacturing-heading">{copy.manufacturing.title[0]}<br /><span>{copy.manufacturing.title[1]}</span></h2></div>
        <div>
          <p>{copy.manufacturing.intro}</p><p>{copy.manufacturing.bobii}</p>
          <div className="about-service-actions">
            {technologyPath && <a className="text-link" href={technologyPath}>{copy.manufacturing.technologyLink} <ArrowUpRight size="1.1875rem" /></a>}
            <a className="text-link" href={oemPath}>{copy.manufacturing.servicesLink} <ArrowUpRight size="1.1875rem" /></a>
          </div>
        </div>
      </div>
    </section>

    <section className="inner-container about-content-section" id="approach" aria-labelledby="about-approach-heading">
      <p className="eyebrow">{copy.approach.label}</p>
      <div className="inner-split">
        <h2 id="about-approach-heading">{copy.approach.title[0]}<br /><span>{copy.approach.title[1]}</span></h2>
        <div><p>{copy.approach.intro}</p><a className="text-link" href={oemPath + (locale === "en" ? "#approach" : "#development-process")}>{copy.approach.link} <ArrowUpRight size="1.1875rem" /></a></div>
      </div>
    </section>

    <section className="inner-container about-markets">
      <p className="eyebrow">{copy.markets.label}</p>
      <div className="inner-split">
        <h2>{copy.markets.title[0]}<br /><span>{copy.markets.title[1]}</span></h2>
        <div>
          <p>{copy.markets.summary.replace("{markets}", regions)}</p>
          <div className="market-tags">{copy.markets.customers.map((customer) => <span key={customer}>{customer}</span>)}</div>
          <p>{copy.markets.invitation}</p>
          {technologyPath && <a className="text-link" href={technologyPath}>{copy.markets.link} <ArrowUpRight size="1.1875rem" /></a>}
        </div>
      </div>
    </section>

    <CompanyMap widthClass="inner-container" copy={copy.map} language={language} />
    <section className="inner-container inner-contact-callout" id="inquiry">
      <h2>{copy.contact.title[0]}<br />{copy.contact.title[1]}</h2>
      <div><a className="pill dark-pill" href={contactPath}>{copy.contact.quote} <ArrowUpRight size="1.1875rem" /></a>
        <address dir="ltr"><a href={"mailto:" + company.email}>{company.email}</a><span>{company.address}</span></address>
      </div>
    </section>
  </main>;
}
