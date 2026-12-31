import { sampleCardAndKitArticles } from "./blog-2026-12-31";
import { launchAndDesignArticles } from "./blog-2026-12-29";
import { bobiiDevelopmentArticles } from "./blog-2026-12-26";
import { decemberArticles } from "./blog-2026-12-25";
import { capsuleStructureImage } from "./media";
import type { Locale } from "../lib/i18n";

type BlogSection = {
  heading: string;
  paragraphs?: string[];
  points?: string[];
  table?: { columns: string[]; rows: string[][] };
  figures?: { src: string; alt: string; width: number; height: number; caption: string }[];
};

export type BlogArticle = {
  locales?: readonly Locale[];
  slug: string;
  title: string;
  description: string;
  category: string;
  image: { src: string; alt: string; width: number; height: number };
  imageCaption?: string;
  cardImage?: { src: string; width: number; height: number };
  publishedAt: string;
  sections: BlogSection[];
  bodyInquiry?: {
    afterSection: number;
    intent: "Samples" | "Custom development";
    copy?: { note: string; label: string };
  };
  next: { href: string; label: string };
  sources: { href: string; label: string }[];
};

export const blogPath = "/blog";
export const articlePath = (article: Pick<BlogArticle, "slug">) => `${blogPath}/${article.slug}`;

export const blogArticles: BlogArticle[] = [
  ...sampleCardAndKitArticles,
  ...launchAndDesignArticles,
  ...bobiiDevelopmentArticles,
  ...decemberArticles,
  {
    slug: "single-dose-cosmetic-packaging-guide",
    title: "Single-Dose Cosmetic Packaging: A Buyer’s Guide",
    description: "Compare capsules, sachets and ampoules for single-dose cosmetics. Learn what to specify when sourcing packaging for samples, kits or retail.",
    category: "Packaging formats",
    image: { src: "/assets/benefits/formula-compatibility-overview.webp", alt: "Four BOBII BALL capsules dispensing cosmetic formulas with different textures", width: 1920, height: 761 },
    publishedAt: "2026-12-22",
    sections: [
      {
        heading: "Start with the use case",
        paragraphs: [
          "Single-dose cosmetic packaging, also called unit-dose or monodose packaging, holds a defined amount for one application. A brand may use it as a trial sample, part of a travel or routine kit, or as the main format of a retail product. Decide what the customer should do with the dose before selecting the container.",
          "Define the amount the customer actually needs. An eye serum, a full-face treatment and a body lotion have different application areas and dispensing behavior. Compare the intended amount with what the customer can get out of a representative pack.",
        ],
      },
      {
        heading: "Compare sachets, ampoules and capsules",
        points: [
          "Sachets and stick packs can suit flat mailers, cards and high-volume sampling. Check that users can open the pack and dispense the formula cleanly through the intended opening.",
          "Ampoules or small vials can suit a measured treatment or a multi-day kit. Confirm the opening method, whether the container can stand upright, and what the user should do after opening.",
          "Rigid or semi-rigid capsules give room for a distinct silhouette, color and presentation. Evaluate squeeze force, formula left in the capsule and how the capsule fits into the outer package.",
        ],
      },
      {
        heading: "What to send a supplier before requesting a quote",
        paragraphs: [
          "Give every supplier the same brief. Include the market, use case, formula type, dose and expected first order. Separate the cost of a plain filled sample from individual printing, tooling and the retail pack. That lets you compare quotes on the same scope.",
        ],
        points: [
          "Name the formula type and give the target fill per unit in grams or millilitres. Specify whether the buyer or the supplier will provide the formula.",
          "List the trial quantity and anticipated first production order per SKU. Ask for the minimum order quantity by format and what changes if you add a custom colour or printing.",
          "Share the intended shelf presentation or distribution channel. Specify whether a paper jar, card, carton or fitted tray should be included in the quote.",
          "Ask for lead times from approved artwork and samples, the proposed sample materials, and who will coordinate compatibility and shipment checks.",
        ],
      },
    ],
    next: { href: "/products/bobii-ball-single-dose-container", label: "Explore BOBII BALL single-dose containers" },
    sources: [
      { href: "https://www.valmaticsrl.com/en/unit-dose-packaging/single-dose-packaging-for-the-cosmetic-industry/", label: "Valmatic · Unit-dose cosmetic packaging formats" },
      { href: "https://multipacksolutions.com/packaging-capabilities/cosmetic-sample-packaging-beauty-products/", label: "Multi-Pack Solutions · Cosmetic sample formats" },
    ],
  },
  {
    slug: "single-dose-serum-packaging",
    title: "How to Specify Single-Dose Serum Packaging",
    description: "A procurement checklist for single-dose serum packaging, from dose size and dispensing to formula validation and pilot samples.",
    category: "Formula development",
    image: { src: "/assets/formulas/serum-oil-texture.webp", alt: "Golden serum texture with a thin glossy edge and fine bubbles", width: 1448, height: 1086 },
    publishedAt: "2026-12-22",
    sections: [
      {
        heading: "Define one application",
        paragraphs: [
          "A single-dose serum pack should deliver the amount needed for the intended routine. Specify whether the treatment covers just the eye area, the full face or the face and neck. Agree on the measurement unit with your filler. If your brief states a target fill weight, the equivalent volume should be based on the actual formula density.",
          "Set an initial dose using a representative sample. Assess both the nominal fill quantity and how much reaches the user. Residue can matter more with a thicker serum or a pack with narrow corners.",
        ],
      },
      {
        heading: "Match the container to the formulation",
        paragraphs: [
          "A light water-based serum may flow before the user positions the opening. A thicker emulsion may need a wider opening or a wall the customer can squeeze comfortably. Evaluate the same formula with different opening designs and collect feedback on control, ease of use and residue.",
          "If the formula is sensitive to oxygen or light, explain which characteristics matter in the project brief. Barrier properties are one part of the assessment. The closure, seal, filling process and stability in the final container also affect the result.",
          "For your first sample request, specify the formula type and texture, target fill weight or volume, and the amount you want the customer to dispense. Add the target market, units per kit and number of samples needed. This gives your team a common brief for comparing opening, dispensing and residue.",
        ],
      },
      {
        heading: "Brief your private-label or OEM/ODM supplier",
        points: [
          "State whether you already have a formula or want formulation development included.",
          "Provide the target market, use instructions, expected quantity and intended retail or sample pack.",
          "Ask for pilot samples using the intended fill, contact materials and opening design before approving the pack.",
          "Agree on evaluation responsibilities and what would trigger a revision to the pack or formula.",
        ],
      },
    ],
    bodyInquiry: { afterSection: 1, intent: "Samples" },
    next: { href: "/oem-odm", label: "Discuss serum development and OEM/ODM services" },
    sources: [{ href: "https://www.intertek.com/beauty-personal-care/cosmetic-stability-testing/", label: "Intertek · Stability and compatibility testing" }],
  },
  {
    slug: "cosmetic-packaging-compatibility-testing",
    title: "Cosmetic Packaging Compatibility Testing: What To Check",
    description: "Plan a cosmetic packaging compatibility study with the actual formula, contact materials, closure and expected storage and use conditions.",
    category: "Compatibility testing",
    image: { ...capsuleStructureImage.full, alt: "Exploded diagram of the five material layers in the BOBII BALL capsule" },
    cardImage: capsuleStructureImage.preview,
    publishedAt: "2026-12-22",
    sections: [
      {
        heading: "What does a compatibility study answer?",
        paragraphs: [
          "A compatibility study looks at how a specific cosmetic formula and its package behave together. For a unit-dose format, the container wall, seal and opening all affect how well the product can be stored and dispensed. An empty container sample is useful for checking shape and handling. Use the actual formula in a representative filled pack when evaluating the combination.",
          "Agree with your testing partner on the conditions, checkpoints and acceptance criteria before study samples are prepared. The appropriate plan depends on the formula, packaging, intended market and expected conditions of storage, transport and use.",
        ],
      },
      {
        heading: "What to examine with a representative pack",
        points: [
          "Record the contact materials, treatment or colorant where relevant, closing method and packaging version used for the samples.",
          "Check the formula for relevant changes such as appearance, odor, consistency or separation. Decide with your team what measurements are meaningful for the formula.",
          "Check the pack for seal integrity, leakage, swelling or deformation, and then assess how the user opens and dispenses it.",
          "Keep a record of conditions, sampling points and outcomes so a later change in formula or material can be compared with the approved version.",
        ],
      },
      {
        heading: "How to interpret a five-layer barrier structure",
        paragraphs: [
          "The BOBII BALL structure uses PE, bonding layers and an EVOH barrier. The layers have distinct roles, such as product contact, mechanical protection and limiting oxygen permeation. A material description helps start the discussion. Finished-pack performance is evaluated against the formula, geometry and seal selected for your project.",
        ],
      },
    ],
    next: { href: "/single-dose-technology#formula-compatibility", label: "Review formula compatibility and development options" },
    sources: [
      { href: "https://cosmeticseurope.eu/wp-content/uploads/2024/10/Guidelines_on_Stability_Testing_of_Cosmetics_CE-CTFA_-_2004.pdf", label: "Cosmetics Europe and CTFA · Guidelines on Stability Testing of Cosmetics" },
      { href: "https://www.intertek.com/beauty-personal-care/cosmetic-stability-testing/", label: "Intertek · Cosmetic stability and packaging compatibility" },
    ],
  },
  {
    slug: "cosmetic-sample-packaging-buyers-guide",
    title: "Cosmetic Sample Packaging for Beauty Brands",
    description: "Choose cosmetic sample packaging for mailers, retail discovery and trial kits. Compare the primary dose, outer pack, artwork and distribution needs.",
    category: "Sampling and retail",
    image: { src: "/assets/secondary-packaging/folding-sample-card.webp", alt: "Printed folding sample cards with cut-outs for single-dose cosmetic capsules", width: 1400, height: 990 },
    publishedAt: "2026-12-22",
    sections: [
      {
        heading: "Choose the format for the sampling channel",
        paragraphs: [
          "A mailer, an in-store sample and a multi-day trial kit place different demands on the same formula. For a mailer, check the size and thickness of the assembled pack and test it in the intended mailing configuration. For a counter display, prioritize clear instructions and the ability to select the right sample. For a routine kit, plan how the customer identifies each dose and follows the sequence.",
        ],
      },
      {
        heading: "Choose the dose and the outer pack together",
        points: [
          "Flat sachets and stick packs can be practical for inserts and short directions. Check the opening and dispensing experience with the intended texture.",
          "Capsules or vials can be held by a folding card or fitted tray. Confirm the attachment stays secure during handling and that the user can remove one unit easily.",
          "Paper jars, card boxes and hanging strips create different retail presentations. Check the assembled pack for stability, visibility and room for artwork.",
        ],
      },
      {
        heading: "Check a finished sample before committing to volume",
        paragraphs: [
          "Ask for a filled sample and, where practical, an assembled sample with representative artwork. Check the opening, available label area and how the pack fits into a shipping box or counter display. Give your supplier the distribution channel and quantity so the quotation can include the right combination of filling and assembly.",
        ],
      },
    ],
    next: { href: "/single-dose-technology#secondary-packaging", label: "See paper jars, hanging strips and folding sample cards" },
    sources: [{ href: "https://multipacksolutions.com/packaging-capabilities/cosmetic-sample-packaging-beauty-products/", label: "Multi-Pack Solutions · Cosmetic sample packaging formats" }],
  },
];


export const relatedBlogSlugs: Readonly<Record<string, readonly string[]>> = {
  "single-dose-skincare-sample-card-design": [
    "single-dose-skincare-packaging-serum-launch-formats",
    "twist-open-cosmetic-capsule-dispensing-test",
    "single-dose-cosmetic-kit-insert-testing",
  ],
  "single-dose-cosmetic-kit-insert-testing": [
    "single-dose-skincare-regimen-kit-design",
    "secondary-packaging-single-dose-cosmetics",
    "single-dose-skincare-sample-card-design",
  ],
  "single-dose-skincare-packaging-serum-launch-formats": [
    "single-dose-serum-packaging",
    "cosmetic-sample-packaging-buyers-guide",
    "secondary-packaging-single-dose-cosmetics",
  ],
  "custom-single-dose-cosmetic-capsules-brand-colors-shapes": [
    "twist-open-cosmetic-capsule-dispensing-test",
    "cosmetic-packaging-rfq-moq-tooling-checklist",
    "secondary-packaging-single-dose-cosmetics",
  ],
  "twist-open-cosmetic-capsule-dispensing-test": [
    "single-dose-serum-packaging",
    "cosmetic-packaging-compatibility-testing",
    "single-dose-cosmetic-oem-odm-contract-filling",
  ],
  "single-dose-skincare-regimen-kit-design": [
    "single-dose-skincare-packaging-serum-launch-formats",
    "secondary-packaging-single-dose-cosmetics",
    "single-dose-cosmetic-kit-insert-testing",
  ],
  "single-dose-cosmetic-oem-odm-contract-filling": [
    "cosmetic-packaging-rfq-moq-tooling-checklist",
    "single-dose-serum-packaging",
    "cosmetic-packaging-compatibility-testing",
  ],
  "fragrance-sample-packaging-spray-vial-single-dose": [
    "cosmetic-sample-packaging-buyers-guide",
    "cosmetic-packaging-compatibility-testing",
    "secondary-packaging-single-dose-cosmetics",
  ],
  "secondary-packaging-single-dose-cosmetics": [
    "single-dose-skincare-regimen-kit-design",
    "cosmetic-sample-packaging-buyers-guide",
    "cosmetic-packaging-rfq-moq-tooling-checklist",
  ],
  "cosmetic-packaging-rfq-moq-tooling-checklist": [
    "single-dose-cosmetic-oem-odm-contract-filling",
    "custom-single-dose-cosmetic-capsules-brand-colors-shapes",
    "secondary-packaging-single-dose-cosmetics",
  ],
  "single-dose-cosmetic-packaging-guide": [
    "single-dose-serum-packaging",
    "cosmetic-sample-packaging-buyers-guide",
    "cosmetic-packaging-rfq-moq-tooling-checklist",
  ],
  "single-dose-serum-packaging": [
    "twist-open-cosmetic-capsule-dispensing-test",
    "cosmetic-packaging-compatibility-testing",
    "single-dose-cosmetic-oem-odm-contract-filling",
  ],
  "cosmetic-packaging-compatibility-testing": [
    "single-dose-serum-packaging",
    "twist-open-cosmetic-capsule-dispensing-test",
    "single-dose-cosmetic-oem-odm-contract-filling",
  ],
  "cosmetic-sample-packaging-buyers-guide": [
    "single-dose-skincare-sample-card-design",
    "secondary-packaging-single-dose-cosmetics",
    "fragrance-sample-packaging-spray-vial-single-dose",
  ],
};

export function getBlogArticle(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}

export function isBlogArticleAvailable(article: BlogArticle, locale: Locale) {
  return article.locales?.includes(locale) ?? true;
}

export const blogPaths = [blogPath, ...blogArticles.map(articlePath)];

export function articleDate(value: string, language: string) {
  return new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}
