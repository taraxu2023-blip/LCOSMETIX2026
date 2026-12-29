import TechnologyContent from "../../../components/TechnologyContent";
import Navigation from "../../../components/Navigation";
import LanguageSwitcher from "../../../components/LanguageSwitcher";
import Footer from "../../../components/Footer";
import { english } from "../../../lib/locale-pages";
import { pageMetadata } from "../../../lib/seo";
import { pageSeo } from "../../../data/seo";

export const metadata = pageMetadata(pageSeo.productInnovations, "/single-dose-technology");

export default function Technology() {
  return <>
    <Navigation languageSwitcher={<LanguageSwitcher locale="en" path={"/single-dose-technology"} label={english.language} />} />
    <a href="#technology-content" className="skip-link">Skip to content</a>
    <TechnologyContent />
    <Footer />
  </>;
}
