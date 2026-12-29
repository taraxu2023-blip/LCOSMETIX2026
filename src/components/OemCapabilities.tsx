import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { oemCapabilityRoles, oemCertificates, oemCollaboration, oemMedia, oemNetworkCards, oemQualityChecks } from "../data/oem-solutions";

function ProductionPhoto({
  photo,
  sizes,
}: {
  photo: typeof oemMedia.factory;
  sizes: string;
}) {
  return <figure className="oem-production-photo">
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
    <figcaption>{photo.caption}</figcaption>
  </figure>;
}

export default function OemCapabilities({ collaboration, manufacturing }: { collaboration?: { heading: string; body: string }; manufacturing?: { heading: string; body: string } }) {
  return <>
    <section className="inner-container oem-section" id="collaboration" aria-labelledby="oem-collaboration-heading">
      <p className="eyebrow">TWO WAYS TO WORK TOGETHER</p>
      <div className="inner-split oem-section-lead"><h2 id="oem-collaboration-heading">{collaboration?.heading ?? <>Your starting point.<br /><span>A route of its own.</span></>}</h2><div><p>{collaboration?.body ?? "Bring an established formula or an idea for something new. We define the development scope around your brand, target market and project stage."}</p></div></div>
      <div className="oem-collaboration-grid" lang="en">{oemCollaboration.map((route) => <article key={route.name}>
        <p className="eyebrow">{route.name}</p><h3>{route.title}</h3><p>{route.description}</p>
        <ul>{route.scope.map((item) => <li key={item}>{item}</li>)}</ul>
        <a className="text-link" href="#inquiry">Discuss your {route.name} project <ArrowUpRight size="1.125rem" /></a>
      </article>)}</div>
    </section>

    <section className="inner-container oem-section" id="manufacturing" aria-labelledby="oem-manufacturing-heading">
      <p className="eyebrow">MANUFACTURING / SINGLE-DOSE EXPERTISE</p>
      <h2 className="oem-section-lead" id="oem-manufacturing-heading">{manufacturing?.heading ?? <>Beyond the concept.<br /><span>Into production.</span></>}</h2>
      <div className="inner-split oem-manufacturing-layout">
        <ProductionPhoto photo={oemMedia.factory} sizes="auto, (max-width: 360px) calc(100vw - 40px), (max-width: 760px) 320px, 420px" />
        <div>
          {manufacturing && <p>{manufacturing.body}</p>}
          <p lang="en">BOBII BALL development connects packaging design, formulation innovation and automated filling. The container, formula and production process are developed as one connected system.</p>
          <p lang="en">Our directly operated Guangzhou capabilities work with independent manufacturing partners in Nanjing and Singapore to define the right production route for each project.</p>
        </div>
      </div>
      <article className="oem-certificates-panel" lang="en" aria-labelledby="oem-certificates-heading">
        <div>
          <p className="eyebrow">CERTIFICATES</p>
          <h3 id="oem-certificates-heading">Quality references</h3>
        </div>
        <div className="oem-certificate-list">
          {oemCertificates.map((certificate) => <figure className="oem-certificate" key={certificate.title}>
            <img src={certificate.image.src} width={440} height={470} alt={certificate.image.alt} loading="lazy" decoding="async" />
            <figcaption><strong>{certificate.title}</strong><span>{certificate.subtitle}</span></figcaption>
          </figure>)}
        </div>
      </article>
      <div className="oem-capability-roles" lang="en">
        {oemCapabilityRoles.map((role) => <article key={role.title}><p className="eyebrow">{role.location}</p><h3>{role.title}</h3><p>{role.description}</p></article>)}
      </div>
    </section>

    <section className="inner-container oem-section" id="quality" lang="en" aria-labelledby="oem-quality-heading">
      <div className="inner-split oem-quality-layout">
        <div>
          <p className="eyebrow">PROJECT EVALUATION / QUALITY COORDINATION</p>
          <h2 id="oem-quality-heading">R&D and production.<br /><span>Across our network.</span></h2>
          <ul className="oem-network-grid" aria-label="Manufacturing and industry network">
            {oemNetworkCards.map(({ location, role, image }) => (
              <li key={location} className="oem-network-card">
                <img
                  src={`/assets/oem-network-${image.key}-800.webp`}
                  srcSet={`/assets/oem-network-${image.key}-400.webp 400w, /assets/oem-network-${image.key}-800.webp 800w`}
                  sizes="auto, (max-width: 480px) calc(100vw - 64px), (max-width: 760px) 45vw, 24vw"
                  width={800}
                  height={600}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{location}</h3>
                <p>{role}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="oem-quality-intro">Each project needs a quality plan suited to its formula, packaging and target market. We agree on what to check, who reviews the results and what needs approval before the next stage.</p>
          <ol className="oem-quality-checks">
            {oemQualityChecks.map((check, index) => (
              <li key={check.title}>
                <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{check.title}</h3>
                  <p>{check.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="oem-quality-brief">
            <p>Share your formula brief, preferred pack format and target market so we can discuss the checks your project needs.</p>
            <a className="text-link" href="#inquiry">Discuss your project requirements <ArrowUpRight size="1.125rem" /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
