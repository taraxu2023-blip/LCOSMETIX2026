import OemContent from "../../../components/OemContent";
import Navigation from "../../../components/Navigation";
import LanguageSwitcher from "../../../components/LanguageSwitcher";
import Footer from "../../../components/Footer";
import { english } from "../../../lib/locale-pages";
import { pageMetadata } from "../../../lib/seo";
import { pageSeo } from "../../../data/seo";

export const metadata = pageMetadata(pageSeo.oemOdm, "/oem-odm");

export default function Oem() {
  return <>
    <Navigation languageSwitcher={<LanguageSwitcher locale="en" path={"/oem-odm"} label={english.language} />} />
    <a href="#oem-content" className="skip-link">Skip to content</a>
    <OemContent />
    <Footer />
  </>;
}
