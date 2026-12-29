import HomeContent from "../../components/HomeContent";
import Navigation from "../../components/Navigation";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import Footer from "../../components/Footer";
import { english } from "../../lib/locale-pages";
import { pageMetadata } from "../../lib/seo";
import { pageSeo } from "../../data/seo";

export const metadata = pageMetadata(pageSeo.home, "/");

export default function Home() {
  return <>
    <Navigation languageSwitcher={<LanguageSwitcher locale="en" path={"/"} label={english.language} />} />
    <a href="#capsules" className="skip-link">Skip to content</a>
    <HomeContent />
    <Footer />
  </>;
}
