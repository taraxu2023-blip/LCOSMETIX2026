import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import CapsulePlayground, { type CapsuleAnimationCopy } from "./CapsulePlayground";

export type HomeHeroCopy = {
  headings: string[];
  action: string;
  tagline: string;
  contact: string;
  animation: CapsuleAnimationCopy;
};

export default function HomeHero({ copy, introduction, localized = false }: {
  copy: HomeHeroCopy;
  introduction: string;
  localized?: boolean;
}) {
  return <section className={localized ? "hero localized-hero" : "hero"} aria-labelledby="hero-heading">
    <div className="hero-main">
      <h1 id="hero-heading">
        <span className="hero-title-layout">
          <span className="hero-message">{copy.headings.map((line) => <span key={line}>{line}</span>)}</span>
          <span className="hero-brand" dir="ltr" translate="no">BOBII BALL.</span>
        </span>
      </h1>
      <div className="hero-intro">
        <p>{introduction}</p>
        <a href="#capsules">{copy.action} <ArrowDownRight size="1.1875rem" /></a>
      </div>
    </div>
    <CapsulePlayground copy={copy.animation} />
    <div className="hero-bottom">
      <span>{copy.tagline}</span>
      <a href="#contact">{copy.contact} <ArrowUpRight size="0.9375rem" /></a>
    </div>
  </section>;
}
