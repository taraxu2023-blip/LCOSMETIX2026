import { aboutMedia } from "../data/about-media";
import { aboutProfile } from "../data/about-profile";
import { companyMilestones } from "../data/company-milestones";
import { company } from "../data/company";
import type { Locale, TranslatedLocale } from "./i18n";
import fr from "../../locales/about/fr.json";
import es from "../../locales/about/es.json";
import ja from "../../locales/about/ja.json";
import de from "../../locales/about/de.json";
import ru from "../../locales/about/ru.json";
import ar from "../../locales/about/ar.json";
import ms from "../../locales/about/ms.json";
import zh from "../../locales/about/zh.json";
import zhHant from "../../locales/about/zh-hant.json";
import ko from "../../locales/about/ko.json";

const englishAbout = {
  intro: {
    label: "About L COSMETIX",
    title: [aboutProfile.headline.line1, aboutProfile.headline.line2],
    receptionAlt: aboutMedia.reception.alt,
    introduction: aboutProfile.introduction,
    positioning: aboutProfile.positioning,
    established: "Established in {year}, our team works with beauty brands, importers, distributors and OEM manufacturers across {markets}.",
    categories: "Beauty categories",
    focusAreas: aboutProfile.focusAreas,
    discuss: "Discuss your project",
  },
  navigation: {
    label: "On this About page",
    mission: "Mission & vision",
    milestones: "Company milestones",
    story: "Integrated capabilities",
    network: "Global presence",
    manufacturing: "Single-dose development",
    locations: "Contact locations",
  },
  mission: {
    title: aboutProfile.mission.title,
    missionLabel: "Mission",
    mission: aboutProfile.mission.body,
    visionLabel: "Vision:",
    vision: aboutProfile.mission.vision,
    philosophyLabel: "Philosophy:",
    statement: aboutProfile.mission.philosophy.statement,
    philosophy: aboutProfile.mission.philosophy.body,
    photoAlt: aboutMedia.leadership.alt,
  },
  timeline: {
    title: "Company milestones.",
    intro: "Our journey of innovation and global expansion.",
    label: "Company history",
    entries: companyMilestones.map(({ title, description }) => ({ title, description })),
  },
  story: {
    label: "Our integrated capabilities",
    title: ["From research.", "To finished beauty."],
    paragraphs: aboutProfile.story,
    capabilities: aboutProfile.capabilities,
  },
  network: {
    label: "Our global presence",
    title: ["Connected expertise.", "Clear responsibilities."],
    paragraphs: [
      "Our international commercial hub in Singapore connects with directly operated R&D and manufacturing capabilities in Guangzhou.",
      "Independent OEM manufacturing partners in Nanjing and Singapore provide additional capabilities for product-specific and international market requirements.",
      "Guangzhou brings formulation research and in-house manufacturing together, supporting sample development and production preparation.",
      "Our South Korea beauty industry and manufacturing network helps brands explore formulation, packaging and production options.",
    ],
    hub: aboutProfile.commercialHub,
    offices: aboutProfile.network.map(({ location, title, description }) => ({ location, title, description })),
  },
  manufacturing: {
    label: "Single-dose development",
    title: ["One format.", "Developed together."],
    intro: aboutProfile.manufacturingIntro,
    bobii: aboutProfile.bobiiIntro,
    technologyLink: "Explore BOBII BALL",
    servicesLink: "Explore OEM / ODM services",
  },
  approach: {
    label: "Working together",
    title: ["A clear brief.", "A considered process."],
    intro: "Our dedicated OEM / ODM page brings together formulation directions, customization options and the steps from your initial brief to production preparation.",
    link: "Explore the development process",
  },
  markets: {
    label: "Partnerships across markets",
    title: ["For beauty brands.", "Across borders."],
    regions: company.markets,
    customers: company.customers,
    summary: "We work with customers in {markets}.",
    invitation: "Explore the BOBII BALL format, or start a conversation about your own single-dose project.",
    link: "Explore BOBII BALL",
  },
  contact: {
    title: ["Let’s develop", "what comes next."],
    quote: "Get a Quote",
  },
  map: {
    label: "Business contact locations",
    title: ["Find your contact.", "Start a conversation."],
    intro: ["Connect with our team across regions.", "Development and manufacturing capabilities are outlined separately above."],
    connected: "Connected across borders",
    count: "Contact locations",
    selected: "Selected",
    cityScope: "City-level location",
    countryScope: "Country-level location",
    postcode: "Postal code",
    email: "Email our team for {city} enquiries.",
    seeCity: "View on Google Maps",
    seeCountry: "View country on Google Maps",
    cityNames: { guangzhou: "Guangzhou", "hong-kong": "Hong Kong", singapore: "Singapore", "south-korea": "South Korea", nanjing: "Nanjing", london: "London" },
  },
};

type LocalizedText<T> = T extends string ? string
  : T extends readonly (infer Item)[] ? readonly LocalizedText<Item>[]
  : { [Key in keyof T]: LocalizedText<T[Key]> };

type AboutCopy = LocalizedText<typeof englishAbout>;
export type AboutMapCopy = AboutCopy["map"];

const aboutTranslations: Record<TranslatedLocale, AboutCopy> = { fr, es, ja, de, ru, ar, ms, zh, "zh-hant": zhHant, ko };

export function aboutCopy(locale: Locale): AboutCopy {
  return locale === "en" ? englishAbout : aboutTranslations[locale];
}
