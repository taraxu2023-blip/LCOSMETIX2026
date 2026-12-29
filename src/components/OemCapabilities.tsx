import { siteText } from "../lib/site-details";
import type { Locale } from "../lib/i18n";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { oemCapabilityRoles, oemCertificates, oemCollaboration, oemMedia, oemNetworkCards, oemQualityChecks } from "../data/oem-solutions";

function ProductionPhoto({
  photo,
  sizes,
  t,
}: {
  photo: typeof oemMedia.factory;
  sizes: string;
  t: ReturnType<typeof siteText>;
}) {
  return <figure className="oem-production-photo">
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height} alt={t(photo.alt)} loading="lazy" decoding="async" />
    <figcaption>{t(photo.caption)}</figcaption>
  </figure>;
}

export default function OemCapabilities({ collaboration, manufacturing, locale = "en" }: { collaboration?: { heading: string; body: string }; manufacturing?: { heading: string; body: string }; locale?: Locale }) {
  const t = siteText(locale);
  return <>
    <section className="inner-container oem-section" id="collaboration" aria-labelledby="oem-collaboration-heading">
      <p className="eyebrow">{t("TWO WAYS TO WORK TOGETHER")}</p>
      <div className="inner-split oem-section-lead"><h2 id="oem-collaboration-heading">{collaboration?.heading ?? <>{t("Your starting point.")}<br /><span>{t("A route of its own.")}</span></>}</h2><div><p>{collaboration?.body ?? "Bring an established formula or an idea for something new. We define the development scope around your brand, target market and project stage."}</p></div></div>
      <div className="oem-collaboration-grid">{oemCollaboration.map((route) => <article key={route.name}>
        <p className="eyebrow">{route.name}</p><h3>{t(route.title)}</h3><p>{t(route.description)}</p>
        <ul>{route.scope.map((item) => <li key={item}>{t(item)}</li>)}</ul>
        <a className="text-link" href="#inquiry">{t("Discuss your {type} project", {type: route.name})} <ArrowUpRight size="1.125rem" /></a>
      </article>)}</div>
    </section>

    <section className="inner-container oem-section" id="manufacturing" aria-labelledby="oem-manufacturing-heading">
      <p className="eyebrow">{t("MANUFACTURING / SINGLE-DOSE EXPERTISE")}</p>
      <h2 className="oem-section-lead" id="oem-manufacturing-heading">{manufacturing?.heading ?? <>{t("Beyond the concept.")}<br /><span>{t("Into production.")}</span></>}</h2>
      <div className="inner-split oem-manufacturing-layout">
        <ProductionPhoto t={t} photo={oemMedia.factory} sizes="auto, (max-width: 360px) calc(100vw - 40px), (max-width: 760px) 320px, 420px" />
        <div>
          {manufacturing && <p>{manufacturing.body}</p>}
          <p>{t("BOBII BALL development connects packaging design, formulation innovation and automated filling. The container, formula and production process are developed as one connected system.")}</p>
          <p>{t("Our directly operated Guangzhou capabilities work with independent manufacturing partners in Nanjing and Singapore to define the right production route for each project.")}</p>
        </div>
      </div>
      <article className="oem-certificates-panel" aria-labelledby="oem-certificates-heading">
        <div>
          <p className="eyebrow">{t("CERTIFICATES")}</p>
          <h3 id="oem-certificates-heading">{t("Quality references")}</h3>
        </div>
        <div className="oem-certificate-list">
          {oemCertificates.map((certificate) => <figure className="oem-certificate" key={certificate.title}>
            <img src={certificate.image.src} width={440} height={470} alt={t(certificate.image.alt)} loading="lazy" decoding="async" />
            <figcaption><strong>{t(certificate.title)}</strong><span>{t(certificate.subtitle)}</span></figcaption>
          </figure>)}
        </div>
      </article>
      <div className="oem-capability-roles">
        {oemCapabilityRoles.map((role) => <article key={role.title}><p className="eyebrow">{t(role.location)}</p><h3>{t(role.title)}</h3><p>{t(role.description)}</p></article>)}
      </div>
    </section>

    <section className="inner-container oem-section" id="quality" aria-labelledby="oem-quality-heading">
      <div className="inner-split oem-quality-layout">
        <div>
          <p className="eyebrow">{t("PROJECT EVALUATION / QUALITY COORDINATION")}</p>
          <h2 id="oem-quality-heading">{t("R&D and production.")}<br /><span>{t("Across our network.")}</span></h2>
          <ul className="oem-network-grid" aria-label={t("Manufacturing and industry network")}>
            {oemNetworkCards.map(({ location, role, image }) => (
              <li key={location} className="oem-network-card">
                <img
                  src={`/assets/oem-network-${image.key}-800.webp`}
                  srcSet={`/assets/oem-network-${image.key}-400.webp 400w, /assets/oem-network-${image.key}-800.webp 800w`}
                  sizes="auto, (max-width: 480px) calc(100vw - 64px), (max-width: 760px) 45vw, 24vw"
                  width={800}
                  height={600}
                  alt={t(image.alt)}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{t(location)}</h3>
                <p>{t(role)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="oem-quality-intro">{t("Each project needs a quality plan suited to its formula, packaging and target market. We agree on what to check, who reviews the results and what needs approval before the next stage.")}</p>
          <ol className="oem-quality-checks">
            {oemQualityChecks.map((check, index) => (
              <li key={check.title}>
                <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t(check.title)}</h3>
                  <p>{t(check.description)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="oem-quality-brief">
            <p>{t("Share your formula brief, preferred pack format and target market so we can discuss the checks your project needs.")}</p>
            <a className="text-link" href="#inquiry">{t("Discuss your project requirements")} <ArrowUpRight size="1.125rem" /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
