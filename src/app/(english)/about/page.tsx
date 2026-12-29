import AboutContent from "../../../components/AboutContent";
import Footer from "../../../components/Footer";
import LanguageSwitcher from "../../../components/LanguageSwitcher";
import Navigation from "../../../components/Navigation";
import { pageSeo } from "../../../data/seo";
import { english } from "../../../lib/locale-pages";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata(pageSeo.about, "/about");

export default function About() {
  return <>
    <Navigation languageSwitcher={<LanguageSwitcher locale="en" path="/about" label={english.language} />} />
    <a href="#about-content" className="skip-link">Skip to content</a>
    <AboutContent locale="en" oemLabel="OEM / ODM" />
    <Footer />
  </>;
}
